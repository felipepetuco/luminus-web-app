import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../lib/auth';

const prisma = new PrismaClient();

// DELETE /api/quizzes/[id]
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = params;

  try {
    const quiz = await prisma.quiz.findUnique({ where: { id } });
    if (!quiz) {
      return NextResponse.json({ error: 'Quiz não encontrado' }, { status: 404 });
    }

    // Verificar se já existe algum aluno que respondeu o quiz
    const progressos = await prisma.progressoQuiz.count({ where: { quizId: id } });
    if (progressos > 0) {
      return NextResponse.json({ 
        error: 'Este quiz já possui respostas de alunos e não pode ser excluído. Para ocultar questões, inative-as na edição.' 
      }, { status: 400 });
    }

    // Se ninguém respondeu, podemos apagar as questões e a auditoria ligada a elas, e depois o quiz
    await prisma.$transaction(async (tx) => {
      // Remover auditorias vinculadas às questões deste quiz (necessário para FK)
      const questoes = await tx.questao.findMany({ where: { quizId: id } });
      const questoesIds = questoes.map(q => q.id);
      
      await tx.auditoriaQuestao.deleteMany({ where: { questaoId: { in: questoesIds } } });
      await tx.questao.deleteMany({ where: { quizId: id } });
      await tx.quiz.delete({ where: { id } });
    });

    return NextResponse.json({ message: 'Quiz deletado com sucesso' }, { status: 200 });
  } catch (error: any) {
    console.error('Erro ao deletar quiz:', error);
    return NextResponse.json({ error: 'Erro interno ao deletar quiz', details: error.message }, { status: 500 });
  }
}

// PUT /api/quizzes/[id]
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = params;

  try {
    const data = await request.json();
    const { questoes } = data;

    if (!questoes || !Array.isArray(questoes)) {
      return NextResponse.json({ error: 'Dados inválidos. O array de questões é obrigatório.' }, { status: 400 });
    }

    const quizExistente = await prisma.quiz.findUnique({ where: { id }, include: { questoes: true } });
    if (!quizExistente) {
      return NextResponse.json({ error: 'Quiz não encontrado' }, { status: 404 });
    }

    const progressos = await prisma.progressoQuiz.count({ where: { quizId: id } });
    const jaRespondido = progressos > 0;

    await prisma.$transaction(async (tx) => {
      const idsRecebidos = questoes.filter((q: any) => q.id).map((q: any) => q.id);
      const questoesAtuais = quizExistente.questoes;
      
      // 1. Lidar com deleções (questões que estavam no banco mas não vieram no PUT)
      for (const qAtual of questoesAtuais) {
        if (!idsRecebidos.includes(qAtual.id)) {
          if (jaRespondido) {
            throw new Error(`A questão "${qAtual.enunciado}" não pode ser excluída pois o quiz já foi respondido. Por favor, marque-a como inativa.`);
          }
          // Pode excluir e auditar a exclusão
          await tx.auditoriaQuestao.create({
            data: {
              questaoId: qAtual.id,
              acao: 'DELETE',
              detalhes: JSON.stringify(qAtual),
              usuarioId: auth.user.id
            }
          });
          await tx.questao.delete({ where: { id: qAtual.id } });
        }
      }

      // 2. Lidar com inserts e updates
      for (const q of questoes) {
        if (q.id) {
          // UPDATE
          const qAtual = questoesAtuais.find(qa => qa.id === q.id);
          if (qAtual) {
            const mudou = qAtual.enunciado !== q.enunciado || 
                          JSON.stringify(qAtual.opcoesJson) !== JSON.stringify(q.opcoesJson) ||
                          qAtual.respostaCorreta !== q.respostaCorreta ||
                          qAtual.ativo !== q.ativo;
            
            if (mudou) {
              await tx.questao.update({
                where: { id: q.id },
                data: {
                  enunciado: q.enunciado,
                  opcoesJson: q.opcoesJson,
                  respostaCorreta: q.respostaCorreta,
                  ativo: q.ativo
                }
              });

              await tx.auditoriaQuestao.create({
                data: {
                  questaoId: q.id,
                  acao: 'UPDATE',
                  detalhes: JSON.stringify({ 
                    antigo: { enunciado: qAtual.enunciado, opcoes: qAtual.opcoesJson, ativo: qAtual.ativo },
                    novo: { enunciado: q.enunciado, opcoes: q.opcoesJson, ativo: q.ativo }
                  }),
                  usuarioId: auth.user.id
                }
              });
            }
          }
        } else {
          // INSERT
          const novaQuestao = await tx.questao.create({
            data: {
              quizId: id,
              enunciado: q.enunciado,
              opcoesJson: q.opcoesJson,
              respostaCorreta: q.respostaCorreta,
              ativo: q.ativo !== undefined ? q.ativo : true
            }
          });

          await tx.auditoriaQuestao.create({
            data: {
              questaoId: novaQuestao.id,
              acao: 'INSERT',
              detalhes: JSON.stringify({ enunciado: q.enunciado, opcoes: q.opcoesJson, ativo: q.ativo }),
              usuarioId: auth.user.id
            }
          });
        }
      }
    });

    const quizAtualizado = await prisma.quiz.findUnique({
      where: { id },
      include: { questoes: true }
    });

    return NextResponse.json(quizAtualizado, { status: 200 });
  } catch (error: any) {
    console.error('Erro ao atualizar quiz:', error);
    // Se for o nosso erro customizado, manda 400
    if (error.message && error.message.includes('não pode ser excluída')) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'Erro interno ao atualizar quiz', details: error.message }, { status: 500 });
  }
}
