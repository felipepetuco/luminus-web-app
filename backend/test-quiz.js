const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function test() {
  try {
    const aula = await prisma.aula.findFirst();
    console.log('Aula ID:', aula.id);
    
    const quiz = await prisma.quiz.create({
      data: {
        aulaId: aula.id,
        questoes: {
          create: [
            {
              enunciado: "Teste?",
              opcoesJson: ["A", "B"],
              respostaCorreta: "A"
            }
          ]
        }
      }
    });
    console.log('Success:', quiz);
  } catch(e) {
    console.error('Error:', e);
  } finally {
    await prisma.$disconnect();
  }
}

test();
