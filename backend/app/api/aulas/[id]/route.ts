import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../lib/auth';

const prisma = new PrismaClient();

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
    // Deleta os materiais vinculados primeiro (Foreign Key Protection)
    await prisma.material.deleteMany({ where: { aulaId: id } });
    // Deleta a aula
    await prisma.aula.delete({ where: { id } });
    return NextResponse.json({ message: 'Aula removida' });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao deletar aula' }, { status: 500 });
  }
}
