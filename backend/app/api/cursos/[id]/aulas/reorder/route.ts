import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../../../lib/auth';

const prisma = new PrismaClient();

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    const { aulasIds } = await request.json(); // Array de IDs de aulas na nova ordem
    
    if (!aulasIds || !Array.isArray(aulasIds)) {
      return NextResponse.json({ error: 'Lista de IDs inválida' }, { status: 400 });
    }

    // Usamos transaction para garantir a integridade da reordenação
    const transaction = aulasIds.map((aulaId, index) => {
      return prisma.aula.update({
        where: { id: aulaId },
        data: { ordem: index + 1 }
      });
    });

    await prisma.$transaction(transaction);

    return NextResponse.json({ message: 'Aulas reordenadas com sucesso' });
  } catch (error) {
    console.error('Erro ao reordenar aulas:', error);
    return NextResponse.json({ error: 'Erro interno ao reordenar aulas' }, { status: 500 });
  }
}
