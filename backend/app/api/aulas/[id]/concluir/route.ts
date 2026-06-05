import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getUserFromRequest } from '../../../../../lib/auth';

const prisma = new PrismaClient();

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserFromRequest(request);
    
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    const aulaId = params.id;

    // Verificar se a aula existe
    const aula = await prisma.aula.findUnique({
      where: { id: aulaId }
    });

    if (!aula) {
      return NextResponse.json({ error: 'Aula não encontrada' }, { status: 404 });
    }

    // Criar registro de progresso ignorando caso já exista (graças à restrição Unique)
    const progresso = await prisma.progressoAula.upsert({
      where: {
        usuarioId_aulaId: {
          usuarioId: user.id,
          aulaId: aulaId
        }
      },
      update: {}, // Não atualiza nada se já existir
      create: {
        usuarioId: user.id,
        aulaId: aulaId
      }
    });

    return NextResponse.json({ success: true, progresso }, { status: 200 });
  } catch (error) {
    console.error('Erro ao marcar aula como concluída:', error);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserFromRequest(request);
    
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    const aulaId = params.id;

    await prisma.progressoAula.deleteMany({
      where: {
        usuarioId: user.id,
        aulaId: aulaId
      }
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Erro ao desmarcar aula como concluída:', error);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}
