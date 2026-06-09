import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_luminus';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nome, email, senha } = body;

    if (!nome || !email || !senha) {
      return NextResponse.json(
        { error: 'Nome, email e senha são obrigatórios' },
        { status: 400 }
      );
    }

    if (senha.length < 8) {
      return NextResponse.json(
        { error: 'A senha deve conter no mínimo 8 caracteres' },
        { status: 400 }
      );
    }

    // Verificar se o email já existe
    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email },
    });

    if (usuarioExistente) {
      return NextResponse.json(
        { error: 'Este e-mail já está em uso' },
        { status: 409 }
      );
    }

    // Criptografar a senha
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);

    // Criar o usuário (Por padrão, novos registros recebem a role MEMBRO)
    const novoUsuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha: senhaHash,
        role: 'MEMBRO',
      },
    });

    // Opcional: já gerar o token JWT para logar automaticamente após o cadastro
    const token = jwt.sign(
      {
        id: novoUsuario.id,
        email: novoUsuario.email,
        role: novoUsuario.role,
        isAluno: novoUsuario.isAluno,
        isProfessor: novoUsuario.isProfessor,
      },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    return NextResponse.json({
      message: 'Usuário criado com sucesso',
      user: {
        id: novoUsuario.id,
        nome: novoUsuario.nome,
        email: novoUsuario.email,
        role: novoUsuario.role,
        isAluno: novoUsuario.isAluno,
        isProfessor: novoUsuario.isProfessor,
      },
      token,
    }, { status: 201 });
  } catch (error) {
    console.error('Erro no cadastro:', error);
    return NextResponse.json(
      { error: 'Erro interno no servidor ao tentar registrar o usuário' },
      { status: 500 }
    );
  }
}
