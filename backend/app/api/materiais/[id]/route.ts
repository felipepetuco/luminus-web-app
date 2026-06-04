import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../lib/auth';

const prisma = new PrismaClient();

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = params;

  try {
    await prisma.material.delete({ where: { id } });
    return NextResponse.json({ message: 'Material removido' });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao deletar material' }, { status: 500 });
  }
}
