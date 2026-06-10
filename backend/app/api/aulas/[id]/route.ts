import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole, getUserFromRequest } from '../../../../lib/auth';

const prisma = new PrismaClient();

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromRequest(request);
    
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    // Primeiro busca o curso da aula para verificar a matrícula
    const aulaBasic = await prisma.aula.findUnique({
      where: { id: params.id },
      select: { cursoId: true }
    });

    if (!aulaBasic) {
      return NextResponse.json({ error: 'Aula não encontrada' }, { status: 404 });
    }

    // Verifica se é administrador ou professor
    const isPrivileged = user.role === 'ADMINISTRADOR' || user.role === 'LIDER' || user.role === 'PROFESSOR';

    if (!isPrivileged) {
      const matricula = await prisma.matricula.findUnique({
        where: {
          usuarioId_cursoId: {
            usuarioId: user.id,
            cursoId: aulaBasic.cursoId
          }
        }
      });

      if (!matricula || matricula.status !== 'MATRICULADO') {
        return NextResponse.json({ error: 'Acesso negado. É necessário estar matriculado no curso.' }, { status: 403 });
      }
    }

    const aula = await prisma.aula.findUnique({
      where: { id: params.id },
      include: {
        materiais: true,
        curso: {
          include: {
            aulas: {
              orderBy: { ordem: 'asc' },
              select: { 
                id: true, 
                titulo: true, 
                ordem: true,
                progresso: {
                  where: { usuarioId: user.id }
                }
              }
            }
          }
        },
        quiz: {
          include: {
            questoes: true,
            progressoQuiz: {
              where: { usuarioId: user.id }
            }
          }
        },
        progresso: {
          where: { usuarioId: user.id }
        }
      }
    });

    if (!aula) {
      return NextResponse.json({ error: 'Aula não encontrada' }, { status: 404 });
    }

    // Adiciona flag conveniente para o frontend
    const isConcluida = aula.progresso && aula.progresso.length > 0;
    
    return NextResponse.json({ ...aula, isConcluida });
  } catch (error) {
    console.error('Erro ao buscar aula:', error);
    return NextResponse.json({ error: 'Erro interno ao buscar aula' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = params;
  const { titulo, ordem, conteudoTexto } = await request.json();

  try {
    const atualizada = await prisma.aula.update({
      where: { id },
      data: { titulo, ordem, conteudoTexto }
    });
    return NextResponse.json(atualizada);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar aula' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = params;

  try {
    const aula = await prisma.aula.findUnique({ where: { id }, include: { quiz: true } });
    if (!aula) {
      return NextResponse.json({ error: 'Aula não encontrada' }, { status: 404 });
    }
    const cursoId = aula.cursoId;

    await prisma.$transaction(async (tx) => {
      // 1. Deletar materiais e progresso de aula
      await tx.material.deleteMany({ where: { aulaId: id } });
      await tx.progressoAula.deleteMany({ where: { aulaId: id } });

      // 2. Deletar estrutura do Quiz (se existir)
      if (aula.quiz) {
        const questoes = await tx.questao.findMany({ where: { quizId: aula.quiz.id } });
        const questoesIds = questoes.map(q => q.id);

        await tx.progressoQuiz.deleteMany({ where: { quizId: aula.quiz.id } });
        await tx.auditoriaQuestao.deleteMany({ where: { questaoId: { in: questoesIds } } });
        await tx.questao.deleteMany({ where: { quizId: aula.quiz.id } });
        await tx.quiz.delete({ where: { id: aula.quiz.id } });
      }

      // 3. Deletar a aula
      await tx.aula.delete({ where: { id } });
    });

    // Reordena as aulas restantes para não ter buracos
    const aulasRestantes = await prisma.aula.findMany({
      where: { cursoId },
      orderBy: { ordem: 'asc' }
    });

    for (let i = 0; i < aulasRestantes.length; i++) {
      if (aulasRestantes[i].ordem !== i + 1) {
        await prisma.aula.update({
          where: { id: aulasRestantes[i].id },
          data: { ordem: i + 1 }
        });
      }
    }

    return NextResponse.json({ message: 'Aula removida e sequência ajustada' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Erro ao deletar aula' }, { status: 500 });
  }
}
