import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../lib/auth';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const auth = verifyTeacherRole(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const professores = await prisma.usuario.findMany({
      where: {
        OR: [
          { isProfessor: true },
          { role: 'PROFESSOR' },
          { role: 'LIDER' },
          { role: 'ADMINISTRADOR' }
        ]
      },
      select: {
        id: true,
        nome: true,
        email: true,
      },
      orderBy: { nome: 'asc' },
    });

    return NextResponse.json(professores);
  } catch (error) {
    console.error('Erro ao listar professores:', error);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}
