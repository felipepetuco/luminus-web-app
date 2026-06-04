import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../../lib/auth';

const prisma = new PrismaClient();

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = params; // cursoId
  const { titulo } = await request.json();

  if (!titulo) return NextResponse.json({ error: 'Título da aula é obrigatório' }, { status: 400 });

  try {
    // Pegar a última ordem para colocar no final
    const ultimaAula = await prisma.aula.findFirst({
      where: { cursoId: id },
      orderBy: { ordem: 'desc' }
    });
    const ordem = ultimaAula ? ultimaAula.ordem + 1 : 1;

    const novaAula = await prisma.aula.create({
      data: { titulo, ordem, cursoId: id }
    });
    return NextResponse.json(novaAula, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao criar aula' }, { status: 500 });
  }
}
