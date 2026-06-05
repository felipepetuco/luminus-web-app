import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../lib/auth';

const prisma = new PrismaClient();

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;

  try {
    const curso = await prisma.curso.findUnique({
      where: { id },
      include: {
        autor: {
          select: { nome: true }
        },
        aulas: {
          orderBy: { ordem: 'asc' },
          include: {
            materiais: true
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
    const { titulo, descricao, status } = body;

    const cursoAtualizado = await prisma.curso.update({
      where: { id },
      data: { titulo, descricao, status }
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
    // Para evitar erros de chave estrangeira, apagamos primeiro as dependências manualmente
    // Busca as aulas deste curso
    const aulas = await prisma.aula.findMany({ where: { cursoId: id } });
    const aulaIds = aulas.map(a => a.id);

    // 1. Deletar materiais das aulas e quizzes das aulas
    await prisma.material.deleteMany({ where: { aulaId: { in: aulaIds } } });
    
    // Opcional: Se os Quizzes estiverem vinculados, precisaria deletar questoes, progresso, etc.
    // Para nosso escopo inicial, vamos focar nos materiais.

    // 2. Deletar as aulas do curso
    await prisma.aula.deleteMany({ where: { cursoId: id } });

    // 3. Deletar o curso
    await prisma.curso.delete({ where: { id } });

    return NextResponse.json({ message: 'Curso excluído com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar curso:', error);
    return NextResponse.json({ error: 'Erro interno ao deletar curso' }, { status: 500 });
  }
}
