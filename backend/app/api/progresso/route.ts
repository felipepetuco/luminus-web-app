import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getUserFromRequest } from '../../../lib/auth';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  try {
    // Buscar aulas concluídas
    const progressoAulas = await prisma.progressoAula.findMany({
      where: { usuarioId: user.id },
      include: { aula: true }
    });

    // Buscar quizzes respondidos
    const progressoQuizzes = await prisma.progressoQuiz.findMany({
      where: { usuarioId: user.id },
      include: { quiz: true }
    });

    return NextResponse.json({
      aulasConcluidas: progressoAulas,
      quizzesRespondidos: progressoQuizzes
    }, { status: 200 });
  } catch (error) {
    console.error('Erro ao buscar progresso:', error);
    return NextResponse.json({ error: 'Erro interno ao buscar progresso' }, { status: 500 });
  }
}
