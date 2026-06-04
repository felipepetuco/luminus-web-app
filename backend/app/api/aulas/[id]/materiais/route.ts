import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../../lib/auth';

const prisma = new PrismaClient();

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = params; // aulaId
  const { tipo, url, conteudoTexto } = await request.json();

  if (!tipo) return NextResponse.json({ error: 'Tipo de material é obrigatório' }, { status: 400 });

  try {
    const material = await prisma.material.create({
      data: { tipo, url, conteudoTexto, aulaId: id }
    });
    return NextResponse.json(material, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao criar material' }, { status: 500 });
  }
}
