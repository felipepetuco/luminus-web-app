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

    const aula = await prisma.aula.findUnique({
      where: { id: params.id },
      include: {
        materiais: true,
        curso: {
          include: {
            aulas: {
              orderBy: { ordem: 'asc' },
              select: { id: true, titulo: true, ordem: true }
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
  const { titulo, ordem } = await request.json();

  try {
    const atualizada = await prisma.aula.update({
      where: { id },
      data: { titulo, ordem }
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
    const aula = await prisma.aula.findUnique({ where: { id } });
    if (!aula) {
      return NextResponse.json({ error: 'Aula não encontrada' }, { status: 404 });
    }
    const cursoId = aula.cursoId;

    // Deleta os materiais vinculados primeiro (Foreign Key Protection)
    await prisma.material.deleteMany({ where: { aulaId: id } });
    
    // Deleta progresso associado
    await prisma.progressoAula.deleteMany({ where: { aulaId: id } });

    // Deleta a aula
    await prisma.aula.delete({ where: { id } });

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
