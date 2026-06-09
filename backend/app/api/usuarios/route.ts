import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { verifyAdminRole } from '../../../lib/auth';

const prisma = new PrismaClient();

// Lista todos os usuários (apenas Administrador)
export async function GET(request: Request) {
  try {
    const auth = verifyAdminRole(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const usuarios = await prisma.usuario.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        role: true,
        isAluno: true,
        isProfessor: true,
      },
      orderBy: { nome: 'asc' },
    });

    return NextResponse.json(usuarios);
  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}

// Cria um novo usuário (apenas Administrador)
export async function POST(request: Request) {
  try {
    const auth = verifyAdminRole(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const body = await request.json();
    const { nome, email, senha, role, isAluno, isProfessor } = body;

    if (!nome || !email || !senha) {
      return NextResponse.json({ error: 'Nome, email e senha são obrigatórios' }, { status: 400 });
    }

    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email },
    });

    if (usuarioExistente) {
      return NextResponse.json({ error: 'Este e-mail já está em uso' }, { status: 409 });
    }

    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);

    const novoUsuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha: senhaHash,
        role: role || 'MEMBRO',
        isAluno: isAluno ?? true,
        isProfessor: isProfessor ?? false,
      },
      select: {
        id: true,
        nome: true,
        email: true,
        role: true,
        isAluno: true,
        isProfessor: true,
      },
    });

    return NextResponse.json(novoUsuario, { status: 201 });
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}
