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
      professorId: professor.id,
    },
  })
  console.log(`📚 Curso criado: ${curso.titulo}`)

  // 3.1 Criar Período de Matrícula (Turma 1)
  const dataHoje = new Date()
  const dataFim = new Date()
  dataFim.setMonth(dataFim.getMonth() + 2) // Matrículas abertas por 2 meses

  const turma = await prisma.periodoMatricula.create({
    data: {
      nome: 'Turma 1 - Edição de Lançamento',
      dataInicio: dataHoje,
      dataFim: dataFim,
      cursoId: curso.id,
    }
  })
  console.log(`🏫 Período de Matrícula criado: ${turma.nome}`)

  // 3.2 Matricular o Aluno-teste na Turma
  const matricula = await prisma.matricula.create({
    data: {
      usuarioId: aluno.id,
      cursoId: curso.id,
      periodoMatriculaId: turma.id,
    }
  })
  console.log(`🎓 Aluno matriculado no curso: ${curso.titulo}`)

  // 4. Criar uma Aula
  const aula = await prisma.aula.create({
    data: {
      titulo: 'Aula 01: O contexto histórico dos Evangelhos',
      ordem: 1,
      cursoId: curso.id,
      conteudoTexto: `
        <h2>Aula 1: Introdução Teológica e Histórica ao Novo Testamento</h2>
        <h3>Introdução: O que significa "Novo Testamento"?</h3>
        <p>A palavra "testamento" traduz o termo grego <em>diatheke</em>, que no contexto bíblico significa aliança ou pacto. Portanto, o Novo Testamento não é apenas uma coleção de livros antigos, mas o registro documental da Nova Aliança estabelecida por Deus com a humanidade, selada por meio da vida, morte e ressurreição de Jesus Cristo.</p>
        <p>Enquanto o Antigo Testamento aponta para a promessa, o Novo Testamento é o cumprimento dessa promessa. Como costumava dizer o teólogo Santo Agostinho:</p>
        <blockquote>"O Novo Testamento está latente no Antigo, e o Antigo está patente [revelado] no Novo."</blockquote>

        <h3>1. O Cenário Histórico: O Mundo do Novo Testamento</h3>
        <p>Para entender o Novo Testamento, precisamos compreender que ele não caiu do céu pronto; ele foi escrito dentro de uma realidade histórica muito específica. O mundo do primeiro século era moldado por três grandes influências:</p>
        <ul>
          <li><strong>A Influência Romana (Política):</strong> O Império Romano governava o mundo mediterrâneo. A famosa Pax Romana (Paz Romana) garantiu estradas seguras e estabilidade política, o que facilitou a rápida expansão do Evangelho.</li>
          <li><strong>A Influência Grega (Cultural):</strong> Embora Roma governasse as terras, a cultura grega dominava as mentes. O processo de helenização (difusão da cultura grega) fez com que o grego Koiné (o grego comum, popular) se tornasse a língua universal da época. Foi exatamente nessa língua que o Novo Testamento foi escrito, permitindo que a mensagem cruzasse fronteiras rapidamente.</li>
          <li><strong>A Influência Judaica (Religiosa):</strong> Jesus e todos os autores do Novo Testamento (com exceção de Lucas) eram judeus. O monoteísmo, a esperança messiânica e as Escrituras Sagradas (o Antigo Testamento) formam a base teológica de tudo o que lemos nos Evangelhos e nas Epístolas.</li>
        </ul>

        <h3>2. A Estrutura Básica do Cânon</h3>
        <p>O Novo Testamento é composto por 27 livros, escritos por cerca de 9 autores diferentes em um período de aproximadamente 50 anos (entre 45 d.C. e 95 d.C.). Nós dividimos esses livros em quatro grandes blocos literários:</p>
        <ul>
          <li><strong>A. Livros Históricos (Os Evangelhos e Atos)</strong>
            <p><strong>Os Evangelhos (Mateus, Marcos, Lucas e João):</strong> Não são biografias modernas de Jesus, mas "proclamações teológicas". Eles narram a vida de Jesus para provar quem Ele é. Mateus, Marcos e Lucas são chamados de Evangelhos Sinóticos porque compartilham de uma estrutura e visão muito parecidas (a palavra "sinótico" vem do grego e significa "ver juntos"). João corre por fora, trazendo uma abordagem mais reflexiva e teológica profunda.</p>
            <p><strong>Atos dos Apóstolos:</strong> Escrito por Lucas, é a continuação do seu Evangelho. Narra o nascimento da Igreja, a descida do Espírito Santo e a expansão do Cristianismo de Jerusalém até Roma.</p>
          </li>
          <li><strong>B. As Cartas ou Epístolas (Doutrina e Prática)</strong>
            <p><strong>Epístolas Paulinas (13 cartas):</strong> Escritas pelo Apóstolo Paulo para igrejas ou indivíduos (como Timóteo e Tito). Elas formam a espinha dorsal da teologia cristã, explicando o significado da cruz, a justificação pela fé e como viver em comunidade.</p>
            <p><strong>A Carta aos Hebreus:</strong> De autoria anônima, é um tratado teológico brilhante que mostra como Jesus é superior aos anjos, a Moisés e ao sistema de sacrifícios do Antigo Testamento.</p>
            <p><strong>Epístolas Gerais ou Católicas (7 cartas):</strong> Escritas por Tiago, Pedro, João e Judas. São chamadas de "gerais" porque, em sua maioria, não foram direcionadas a uma igreja local específica, mas à Igreja universal.</p>
          </li>
          <li><strong>C. Livro Profético/Apocalíptico</strong>
            <p><strong>Apocalipse:</strong> Escrito pelo Apóstolo João na ilha de Patmos. Usa uma linguagem altamente simbólica para consolar os cristãos perseguidos pelo Império Romano, garantindo que, no final, Deus vence o mal e estabelece o Seu Reino eterno.</p>
          </li>
        </ul>

        <h3>3. Os Grandes Temas Teológicos do Novo Testamento</h3>
        <p>Ao estudar o Novo Testamento, quatro grandes pilares teológicos sustentam toda a narrativa:</p>
        <ul>
          <li><strong>Cristologia (A Centralidade de Jesus):</strong> Jesus não é apenas um mestre moral ou um profeta; Ele é o Filho de Deus encarnado, o Messias prometido. Ele é o centro de gravidade de cada página do Novo Testamento.</li>
          <li><strong>Soteriologia (A Salvação pela Graça):</strong> A mensagem central é de que o ser humano não pode salvar a si mesmo por seus próprios méritos ou guardando leis. A salvação é um presente gratuito de Deus, recebido pela fé no sacrifício substitutivo de Jesus na cruz.</li>
          <li><strong>Eclesiologia (A Comunidade do Espírito):</strong> O Novo Testamento dá à luz a Eclésia (a Igreja). Ela não é um templo de pedra, mas o corpo vivo de Cristo na terra, composto por judeus e gentios (não-judeus), unidos pelo Espírito Santo.</li>
          <li><strong>Escatologia (A Esperança Futura):</strong> O Novo Testamento vive sob a tensão do "Já e Ainda Não". O Reino de Deus já foi inaugurado com a vinda de Jesus, mas ainda não se manifestou em sua plenitude total, o que acontecerá na Sua segunda vinda (a Parusia).</li>
        </ul>

        <h3>Conclusão e Aplicação</h3>
        <p>Estudar o Novo Testamento não é um mero exercício intelectual para acumular dados históricos. É aproximar-se do texto que moldou a história do ocidente e que continua a transformar corações. Compreender seu contexto e sua estrutura nos impede de ler o texto de forma isolada, ajudando-nos a extrair dele a verdadeira intenção dos autores bíblicos.</p>
      `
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