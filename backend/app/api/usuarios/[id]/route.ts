import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { verifyAdminRole } from '../../../../lib/auth';

const prisma = new PrismaClient();

// Atualiza um usuário (apenas Administrador)
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const auth = verifyAdminRole(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { id } = params;
    const body = await request.json();
    const { nome, email, senha, role, isAluno, isProfessor } = body;

    const dataToUpdate: any = {
      nome,
      email,
      role,
      isAluno,
      isProfessor,
    };

    if (senha) {
      const salt = await bcrypt.genSalt(10);
      dataToUpdate.senha = await bcrypt.hash(senha, salt);
    }

    const usuarioAtualizado = await prisma.usuario.update({
      where: { id },
      data: dataToUpdate,
      select: {
        id: true,
        nome: true,
        email: true,
        role: true,
        isAluno: true,
        isProfessor: true,
      },
    });

    return NextResponse.json(usuarioAtualizado);
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}

// Deleta um usuário (apenas Administrador)
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const auth = verifyAdminRole(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { id } = params;

    // Primeiro, é ideal apagar ou lidar com progresso e cursos que ele criou
    // Isso pode requerer cascade ou apagar manualmente.
    // Usaremos cascade indiretamente, se configurado, ou apenas deletamos.
    // O prisma não faz cascade automático se não configurado com onDelete: Cascade.
    
    // Vamos apenas deletar o usuário por enquanto. Se houver erro de foreign key,
    // devemos tratá-lo apagando relações antes ou orientando o frontend.
    await prisma.progressoAula.deleteMany({ where: { usuarioId: id } });
    await prisma.progressoQuiz.deleteMany({ where: { usuarioId: id } });
    
    // Como os cursosCriados têm autorId, não podemos apagar um usuário se ele tem cursos
    // A menos que passemos os cursos para outro autor ou os deletemos.
    // Para simplificar, não deletaremos cursos aqui, se houver, o prisma dará erro.

    await prisma.usuario.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Usuário deletado com sucesso' });
  } catch (error: any) {
    console.error('Erro ao deletar usuário:', error);
    if (error.code === 'P2003') { // Foreign key constraint failed
      return NextResponse.json({ error: 'Não é possível deletar o usuário pois ele possui cursos criados.' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}
