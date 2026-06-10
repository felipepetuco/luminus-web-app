import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../../../lib/auth';

const prisma = new PrismaClient();

export async function DELETE(request: NextRequest, { params }: { params: { id: string, periodoId: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { periodoId } = params;

  try {
    // Verifica se existem matrículas neste período
    const matriculasCount = await prisma.matricula.count({
      where: { periodoMatriculaId: periodoId }
    });

    if (matriculasCount > 0) {
      return NextResponse.json({ error: 'Não é possível excluir um período que já possui alunos matriculados.' }, { status: 400 });
    }

    await prisma.periodoMatricula.delete({
      where: { id: periodoId }
    });

    return NextResponse.json({ message: 'Período excluído com sucesso' }, { status: 200 });
  } catch (error) {
    console.error('Erro ao excluir período:', error);
    return NextResponse.json({ error: 'Erro interno ao excluir período' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string, periodoId: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { periodoId } = params;

  try {
    const { ativo } = await request.json();

    const periodoAtualizado = await prisma.periodoMatricula.update({
      where: { id: periodoId },
      data: {
        ativo
      }
    });

    return NextResponse.json(periodoAtualizado, { status: 200 });
  } catch (error) {
    console.error('Erro ao atualizar período:', error);
    return NextResponse.json({ error: 'Erro interno ao atualizar período' }, { status: 500 });
  }
}
