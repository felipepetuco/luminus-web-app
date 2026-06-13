import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyAdminRole } from '../../../../../lib/auth';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const auth = verifyAdminRole(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '50', 10);
    const nome = searchParams.get('nome') || '';
    const email = searchParams.get('email') || '';
    const role = searchParams.get('role') || '';
    const curso = searchParams.get('curso') || '';

    const where: any = {
      usuario: {
        AND: [
          nome ? { nome: { contains: nome, mode: 'insensitive' } } : {},
          email ? { email: { contains: email, mode: 'insensitive' } } : {},
          role ? { role: role } : {}
        ]
      },
      curso: {
        AND: [
          curso ? { titulo: { contains: curso, mode: 'insensitive' } } : {}
        ]
      }
    };

    const totalRegistros = await prisma.matricula.count({ where });

    const matriculas = await prisma.matricula.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        usuario: {
          select: {
            nome: true,
            email: true,
            role: true
          }
        },
        curso: {
          select: {
            titulo: true,
            status: true
          }
        }
      },
      orderBy: {
        dataMatricula: 'desc'
      }
    });

    return NextResponse.json({
      data: matriculas,
      meta: {
        total: totalRegistros,
        page,
        limit,
        totalPages: Math.ceil(totalRegistros / limit)
      }
    });
  } catch (error) {
    console.error('Erro ao buscar relatório de matrículas:', error);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}
