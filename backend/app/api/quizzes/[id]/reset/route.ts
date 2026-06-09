import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getUserFromRequest } from '../../../../../lib/auth';

const prisma = new PrismaClient();

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  const { id: quizId } = params;

  try {
    // Verificar se o usuário possui progresso nesse quiz
    const progressoAtual = await prisma.progressoQuiz.findFirst({
      where: {
        usuarioId: user.id,
        quizId: quizId
      }
    });

    if (!progressoAtual) {
      return NextResponse.json({ error: 'Nenhum progresso encontrado para este quiz.' }, { status: 400 });
    }

    // Executar a exclusão e o registro do histórico dentro de uma transação
    await prisma.$transaction(async (tx) => {
      // 1. Gravar histórico do reset
      await tx.historicoResetQuiz.create({
        data: {
          usuarioId: user.id,
          quizId: quizId,
          notaAnterior: progressoAtual.nota
        }
      });

      // 2. Apagar o progresso antigo para "abrir" o quiz novamente
      await tx.progressoQuiz.deleteMany({
        where: {
          usuarioId: user.id,
          quizId: quizId
        }
      });
    });

    return NextResponse.json({ message: 'Quiz resetado com sucesso. Você pode tentar novamente!' }, { status: 200 });
  } catch (error) {
    console.error('Erro ao resetar quiz:', error);
    return NextResponse.json({ error: 'Erro interno ao resetar quiz' }, { status: 500 });
  }
}
