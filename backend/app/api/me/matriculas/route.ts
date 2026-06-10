import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getUserFromRequest } from '../../../../lib/auth';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    const matriculas = await prisma.matricula.findMany({
      where: { usuarioId: user.id },
      include: {
        curso: {
          select: {
            id: true,
            titulo: true,
            descricao: true,
            professor: {
              select: { nome: true }
            },
            _count: {
              select: { aulas: true }
            }
          }
        },
        periodoMatricula: {
          select: {
            nome: true,
            dataInicio: true,
            dataFim: true
          }
        }
      },
      orderBy: { dataMatricula: 'desc' }
    });

    return NextResponse.json(matriculas, { status: 200 });
  } catch (error) {
    console.error('Erro ao buscar matrículas:', error);
    return NextResponse.json({ error: 'Erro interno ao buscar matrículas' }, { status: 500 });
  }
}
