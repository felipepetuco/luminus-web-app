import { PrismaClient, Role, TipoMaterial } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Iniciando o Seed do Banco de Dados...')

  // 0. Criar um Administrador do Sistema
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@luminus.com' },
    update: {},
    create: {
      nome: 'Admin do Sistema',
      email: 'admin@luminus.com',
      senha: 'hash_da_senha_aqui',
      role: Role.ADMINISTRADOR,
      isAluno: true,
      isProfessor: true,
    },
  })
  console.log(`🛡️ Administrador criado: ${admin.nome}`)

  // 1. Criar um Usuário Professor/Líder
  const professor = await prisma.usuario.upsert({
    where: { email: 'lideranca@igrejadasnacoes.com' },
    update: {},
    create: {
      nome: 'Pastor Felipe Petuco',
      email: 'lideranca@igrejadasnacoes.com',
      senha: 'hash_da_senha_aqui', // Em produção, utilize bcrypt para encriptar a senha
      role: Role.LIDER,
    },
  })
  console.log(`👤 Professor criado: ${professor.nome}`)

  // 2. Criar um Usuário Aluno (Membro da Comunidade)
  const aluno = await prisma.usuario.upsert({
    where: { email: 'aluno@comunidade.com' },
    update: {},
    create: {
      nome: 'João Membro',
      email: 'aluno@comunidade.com',
      senha: 'hash_da_senha_aqui',
      role: Role.MEMBRO,
    },
  })
  console.log(`👥 Aluno criado: ${aluno.nome}`)

  // 3. Criar um Curso Bíblico
  const curso = await prisma.curso.create({
    data: {
      titulo: 'Fundamentos do Novo Testamento',
      descricao: 'Um estudo introdutório sobre os Evangelhos e as cartas de Paulo, projetado para fortalecer a base bíblica da comunidade.',
      autorId: professor.id,
    },
  })
  console.log(`📚 Curso criado: ${curso.titulo}`)

  // 4. Criar uma Aula
  const aula = await prisma.aula.create({
    data: {
      titulo: 'Aula 01: O contexto histórico dos Evangelhos',
      ordem: 1,
      cursoId: curso.id,
    },
  })
  console.log(`📝 Aula criada: ${aula.titulo}`)

  // 5. Adicionar Materiais de Estudo (Vídeo e PDF)
  await prisma.material.createMany({
    data: [
      {
        tipo: TipoMaterial.VIDEO,
        url: 'https://www.youtube.com/watch?v=exemplo_video',
        aulaId: aula.id,
      },
      {
        tipo: TipoMaterial.PDF,
        url: 'https://s3.amazonaws.com/seubucket/material_apoio_aula01.pdf',
        aulaId: aula.id,
      },
    ],
  })
  console.log('📎 Materiais (Vídeo e PDF) anexados à aula.')

  // 6. Criar um Quiz para a Aula
  const quiz = await prisma.quiz.create({
    data: {
      aulaId: aula.id,
    },
  })

  // 7. Adicionar Questões ao Quiz
  await prisma.questao.create({
    data: {
      enunciado: 'Qual era a profissão de Mateus antes de ser chamado por Jesus?',
      opcoesJson: ['Pescador', 'Cobrador de Impostos', 'Carpinteiro', 'Médico'],
      respostaCorreta: 'Cobrador de Impostos', // Gabarito
      quizId: quiz.id,
    },
  })
  console.log('❓ Quiz e questões criadas com sucesso.')

  console.log('✅ Seed finalizado com sucesso!')
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar o Seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })