import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getUserFromRequest } from '../../../../../lib/auth';

const prisma = new PrismaClient();

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const { id: cursoId } = params;

  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    const { periodoId } = await request.json();

    if (!periodoId) {
      return NextResponse.json({ error: 'ID do período é obrigatório' }, { status: 400 });
    }

    // Verifica se o curso existe
    const curso = await prisma.curso.findUnique({
      where: { id: cursoId },
    });

    if (!curso) {
      return NextResponse.json({ error: 'Curso não encontrado' }, { status: 404 });
    }

    // Verifica se o período existe e pertence ao curso
    const periodo = await prisma.periodoMatricula.findUnique({
      where: { id: periodoId },
    });

    if (!periodo || periodo.cursoId !== cursoId) {
      return NextResponse.json({ error: 'Período de matrícula inválido' }, { status: 400 });
    }

    // Verifica se já está matriculado
    const matriculaExistente = await prisma.matricula.findUnique({
      where: {
        usuarioId_cursoId: {
          usuarioId: user.id,
          cursoId: cursoId,
        },
      },
    });

    if (matriculaExistente) {
      if (matriculaExistente.status === 'MATRICULADO') {
        return NextResponse.json({ error: 'Você já está matriculado neste curso' }, { status: 400 });
      }
      
      // Se estava desistente ou concluído, pode atualizar para matriculado ou criar nova lógica
      // Mas para simplificar vamos apenas atualizar a existente para MATRICULADO e limpar a data de desistência
      const matriculaRenovada = await prisma.matricula.update({
        where: { id: matriculaExistente.id },
        data: {
          status: 'MATRICULADO',
          periodoMatriculaId: periodoId,
          dataDesistencia: null,
          dataMatricula: new Date(),
        },
      });
      return NextResponse.json(matriculaRenovada, { status: 200 });
    }

    // Cria nova matrícula
    const novaMatricula = await prisma.matricula.create({
      data: {
        usuarioId: user.id,
        cursoId: cursoId,
        periodoMatriculaId: periodoId,
        status: 'MATRICULADO',
      },
    });

    return NextResponse.json(novaMatricula, { status: 201 });
  } catch (error) {
    console.error('Erro ao matricular:', error);
    return NextResponse.json({ error: 'Erro interno ao realizar matrícula' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const { id: cursoId } = params;

  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    const matricula = await prisma.matricula.findUnique({
      where: {
        usuarioId_cursoId: {
          usuarioId: user.id,
          cursoId: cursoId,
        },
      },
    });

    if (!matricula || matricula.status !== 'MATRICULADO') {
      return NextResponse.json({ error: 'Matrícula não encontrada ou inativa' }, { status: 404 });
    }

    // 1. Atualizar o status da matrícula
    // 2. Apagar em cascata o progresso (progresso de aula, progresso de quiz)
    await prisma.$transaction(async (tx) => {
      await tx.matricula.update({
        where: { id: matricula.id },
        data: {
          status: 'DESISTIU',
          dataDesistencia: new Date(),
        },
      });

      // Busca as aulas do curso
      const aulas = await tx.aula.findMany({
        where: { cursoId },
        select: { id: true }
      });
      const aulasIds = aulas.map(a => a.id);

      if (aulasIds.length > 0) {
        // Deleta ProgressoAula
        await tx.progressoAula.deleteMany({
          where: {
            usuarioId: user.id,
            aulaId: { in: aulasIds }
          }
        });

        // Busca quizzes das aulas
        const quizzes = await tx.quiz.findMany({
          where: { aulaId: { in: aulasIds } },
          select: { id: true }
        });
        const quizzesIds = quizzes.map(q => q.id);

        if (quizzesIds.length > 0) {
          // Deleta ProgressoQuiz
          await tx.progressoQuiz.deleteMany({
            where: {
              usuarioId: user.id,
              quizId: { in: quizzesIds }
            }
          });
        }
      }
    });

    return NextResponse.json({ message: 'Desistência registrada com sucesso e progresso removido' }, { status: 200 });
  } catch (error) {
    console.error('Erro ao desistir:', error);
    return NextResponse.json({ error: 'Erro interno ao processar desistência' }, { status: 500 });
  }
}
