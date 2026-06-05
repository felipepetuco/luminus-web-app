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
    const quiz = await prisma.quiz.create({
      data: {
        aulaId,
        questoes: {
          create: questoes.map((q: any) => ({
            enunciado: q.enunciado,
            opcoesJson: q.opcoesJson,
            respostaCorreta: q.respostaCorreta
          }))
        }
      },
      include: {
        questoes: true
      }
    });

    return NextResponse.json(quiz, { status: 201 });
  } catch (error) {
    console.error('Erro ao criar quiz:', error);
    return NextResponse.json({ error: 'Erro interno ao criar quiz', details: error.message }, { status: 500 });
  }
}
