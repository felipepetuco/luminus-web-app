import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../lib/auth';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    const data = await request.json();
    const { aulaId, questoes } = data;

    if (!aulaId || !questoes || !Array.isArray(questoes)) {
      return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 });
    }

    // Criar o Quiz e as Questões em uma única transação
    const quiz = await prisma.$transaction(async (tx) => {
      const novoQuiz = await tx.quiz.create({
        data: {
          aulaId,
          questoes: {
            create: questoes.map((q: any) => ({
              enunciado: q.enunciado,
              opcoesJson: q.opcoesJson,
              respostaCorreta: q.respostaCorreta,
              ativo: q.ativo !== undefined ? q.ativo : true
            }))
          }
        },
        include: { questoes: true }
      });

      // Gravar auditoria para cada questão criada
      const auditoriaLogs = novoQuiz.questoes.map(q => ({
        questaoId: q.id,
        acao: 'INSERT',
        detalhes: JSON.stringify({ enunciado: q.enunciado, opcoes: q.opcoesJson, ativo: q.ativo }),
        usuarioId: auth.user.id
      }));

      await tx.auditoriaQuestao.createMany({
        data: auditoriaLogs
      });

      return novoQuiz;
    });

    return NextResponse.json(quiz, { status: 201 });
  } catch (error) {
    console.error('Erro ao criar quiz:', error);
    return NextResponse.json({ error: 'Erro interno ao criar quiz', details: error.message }, { status: 500 });
  }
}
