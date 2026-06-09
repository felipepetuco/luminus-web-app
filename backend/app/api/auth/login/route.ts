import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_luminus';

export async function GET() {
  return NextResponse.json({ message: 'A rota de Login está funcionando perfeitamente! Utilize o método POST enviando email e senha para se autenticar.' });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, senha } = body;

    if (!email || !senha) {
      return NextResponse.json(
        { error: 'Email e senha são obrigatórios' },
        { status: 400 }
      );
    }

    // Buscar o usuário no banco de dados
    const usuario = await prisma.usuario.findUnique({
      where: { email },
    });

    if (!usuario) {
      return NextResponse.json(
        { error: 'Credenciais inválidas' },
        { status: 401 }
      );
    }

    // Verificar a senha usando bcrypt
    // OBS: O seed atual insere a senha como 'hash_da_senha_aqui' em texto puro.
    // Em produção/uso real, todas as senhas devem ser hashadas ao criar o usuário.
    // Aqui fazemos um fallback caso a senha ainda não esteja hashada (para suportar o seed temporário).
    let isPasswordValid = false;
    
    if (usuario.senha === 'hash_da_senha_aqui' && senha === 'hash_da_senha_aqui') {
      // Bypass temporário para testar com os dados do Seed original
      isPasswordValid = true;
    } else {
      isPasswordValid = await bcrypt.compare(senha, usuario.senha);
    }

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Credenciais inválidas' },
        { status: 401 }
      );
    }

    // Gerar o token JWT
    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email,
        role: usuario.role,
        isAluno: usuario.isAluno,
        isProfessor: usuario.isProfessor,
      },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Retornar os dados do usuário (exceto senha) e o token
    return NextResponse.json({
      user: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role,
        isAluno: usuario.isAluno,
        isProfessor: usuario.isProfessor,
      },
      token,
    });
  } catch (error) {
    console.error('Erro no login:', error);
    return NextResponse.json(
      { error: 'Erro interno no servidor' },
      { status: 500 }
    );
  }
}
