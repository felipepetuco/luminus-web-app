import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole, getUserFromRequest } from '../../../../lib/auth';

const prisma = new PrismaClient();

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  try {
    const user = await getUserFromRequest(request);

    const curso = await prisma.curso.findUnique({
      where: { id },
      include: {
        professor: {
          select: { nome: true }
        },
        periodosMatricula: true,
        aulas: {
          orderBy: { ordem: 'asc' },
          include: {
            materiais: true,
            quiz: {
              include: { questoes: true }
            },
            ...(user ? {
              progresso: {
                where: { usuarioId: user.id }
              }
            } : {})
          }
        }
      }
    });

    if (!curso) {
      return NextResponse.json({ error: 'Curso não encontrado' }, { status: 404 });
    }

    return NextResponse.json(curso);
  } catch (error) {
    console.error('Erro ao buscar detalhes do curso:', error);
    return NextResponse.json({ error: 'Erro interno ao buscar detalhes do curso' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = params;

  try {
    const body = await request.json();
    const { titulo, descricao, status, professorId } = body;

    const dataToUpdate: any = { titulo, descricao, status };
    if (professorId) {
      dataToUpdate.professorId = professorId;
    }

    const cursoAtualizado = await prisma.curso.update({
      where: { id },
      data: dataToUpdate
    });

    return NextResponse.json(cursoAtualizado);
  } catch (error) {
    console.error('Erro ao atualizar curso:', error);
    return NextResponse.json({ error: 'Erro interno ao atualizar curso' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = params;

  try {
    await prisma.$transaction(async (tx) => {
      const aulas = await tx.aula.findMany({ where: { cursoId: id }, select: { id: true } });
      const aulaIds = aulas.map(a => a.id);

      if (aulaIds.length > 0) {
        const quizzes = await tx.quiz.findMany({ where: { aulaId: { in: aulaIds } }, select: { id: true } });
        const quizIds = quizzes.map(q => q.id);

        if (quizIds.length > 0) {
          const questoes = await tx.questao.findMany({ where: { quizId: { in: quizIds } }, select: { id: true } });
          const questoesIds = questoes.map(q => q.id);

          await tx.progressoQuiz.deleteMany({ where: { quizId: { in: quizIds } } });
          if (questoesIds.length > 0) {
            await tx.auditoriaQuestao.deleteMany({ where: { questaoId: { in: questoesIds } } });
          }
          await tx.questao.deleteMany({ where: { quizId: { in: quizIds } } });
        }

        await tx.progressoAula.deleteMany({ where: { aulaId: { in: aulaIds } } });
        await tx.material.deleteMany({ where: { aulaId: { in: aulaIds } } });
        
        if (quizIds.length > 0) {
          await tx.quiz.deleteMany({ where: { aulaId: { in: aulaIds } } });
        }

        await tx.aula.deleteMany({ where: { cursoId: id } });
      }

      await tx.curso.delete({ where: { id } });
    });

    return NextResponse.json({ message: 'Curso excluído com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar curso:', error);
    return NextResponse.json({ error: 'Erro interno ao deletar curso' }, { status: 500 });
  }
}
