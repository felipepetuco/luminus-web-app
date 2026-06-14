import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../lib/auth';

const prisma = new PrismaClient();

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = params;

  try {
    const material = await prisma.material.findUnique({ where: { id } });
    if (!material) {
      return NextResponse.json({ error: 'Material não encontrado' }, { status: 404 });
    }

    if (material.tipo === 'PDF' && material.url && material.url.startsWith('/uploads/pdfs/')) {
      const fs = require('fs');
      const path = require('path');
      const fileName = material.url.split('/').pop();
      if (fileName) {
        const filePath = path.join(process.cwd(), 'public', 'uploads', 'pdfs', fileName);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    }

    await prisma.material.delete({ where: { id } });
    return NextResponse.json({ message: 'Material removido' });
  } catch (error) {
    console.error('Erro ao deletar material:', error);
    return NextResponse.json({ error: 'Erro ao deletar material' }, { status: 500 });
  }
}
