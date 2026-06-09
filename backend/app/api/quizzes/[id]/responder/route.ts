import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getUserFromRequest } from '../../../../../lib/auth';

const prisma = new PrismaClient();

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  try {
    const { id: quizId } = params;
    const { nota, respostas } = await request.json();

    if (nota === undefined || nota < 0 || nota > 100) {
      return NextResponse.json({ error: 'Nota inválida' }, { status: 400 });
    }

    const progressoQuiz = await prisma.progressoQuiz.create({
      data: {
        nota,
        respostasJson: respostas ? JSON.stringify(respostas) : null,
        usuarioId: user.id,
        quizId,
      }
    });

    return NextResponse.json(progressoQuiz, { status: 201 });
  } catch (error) {
    console.error('Erro ao registrar resposta do quiz:', error);
    return NextResponse.json({ error: 'Erro interno ao processar quiz' }, { status: 500 });
  }
}
