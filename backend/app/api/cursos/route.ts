import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../lib/auth';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const cursos = await prisma.curso.findMany({
      include: {
        professor: {
          select: { nome: true }
        },
        periodosMatricula: true,
        _count: {
          select: { aulas: true }
        }
      },
      orderBy: { criadoEm: 'desc' }
    });
    
    return NextResponse.json(cursos);
  } catch (error) {
    console.error('Erro ao buscar cursos:', error);
    return NextResponse.json({ error: 'Erro interno ao buscar cursos' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  // Verifica se o usuário tem permissão
  const auth = verifyTeacherRole(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const { titulo, descricao, status } = body;

    if (!titulo || !descricao) {
      return NextResponse.json({ error: 'Título e descrição são obrigatórios' }, { status: 400 });
    }

    const novoCurso = await prisma.curso.create({
      data: {
        titulo,
        descricao,
        status: status || 'RASCUNHO',
        professorId: auth.user.id
      }
    });

    return NextResponse.json(novoCurso, { status: 201 });
  } catch (error) {
    console.error('Erro ao criar curso:', error);
    return NextResponse.json({ error: 'Erro interno ao criar curso' }, { status: 500 });
  }
}
