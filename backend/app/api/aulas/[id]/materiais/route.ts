import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyTeacherRole } from '../../../../../lib/auth';

const prisma = new PrismaClient();

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const auth = verifyTeacherRole(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = params; // aulaId
  const contentType = request.headers.get('content-type') || '';

  try {
    let tipo = '';
    let url = null;
    let conteudoTexto = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      tipo = formData.get('tipo') as string;
      const file = formData.get('file') as File;

      if (!file) {
        return NextResponse.json({ error: 'Arquivo PDF não fornecido' }, { status: 400 });
      }

      // Ensure directory exists
      const fs = require('fs');
      const path = require('path');
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'pdfs');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      // Save file
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const uniqueName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const filePath = path.join(uploadDir, uniqueName);
      fs.writeFileSync(filePath, buffer);

      url = `/uploads/pdfs/${uniqueName}`;
    } else {
      const body = await request.json();
      tipo = body.tipo;
      url = body.url || null;
      conteudoTexto = body.conteudoTexto || null;
    }

    if (!tipo) return NextResponse.json({ error: 'Tipo de material é obrigatório' }, { status: 400 });

    const material = await prisma.material.create({
      data: { tipo, url, conteudoTexto, aulaId: id }
    });
    
    return NextResponse.json(material, { status: 201 });
  } catch (error) {
    console.error('Erro ao criar material:', error);
    return NextResponse.json({ error: 'Erro ao criar material' }, { status: 500 });
  }
}
