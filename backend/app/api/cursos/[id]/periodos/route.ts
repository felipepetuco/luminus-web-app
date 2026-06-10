import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../../lib/auth';

const prisma = new PrismaClient();

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id: cursoId } = params;

  try {
    const { nome, dataInicio, dataFim } = await request.json();

    if (!nome || !dataInicio || !dataFim) {
      return NextResponse.json({ error: 'Nome e datas são obrigatórios' }, { status: 400 });
    }

    const novoPeriodo = await prisma.periodoMatricula.create({
      data: {
        nome,
        dataInicio: new Date(dataInicio),
        dataFim: new Date(dataFim),
        cursoId
      }
    });

    return NextResponse.json(novoPeriodo, { status: 201 });
  } catch (error) {
    console.error('Erro ao criar período:', error);
    return NextResponse.json({ error: 'Erro interno ao criar período' }, { status: 500 });
  }
}
