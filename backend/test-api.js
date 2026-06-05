const axios = require('axios');

async function test() {
  try {
    const loginRes = await axios.post('http://host.docker.internal:3333/api/auth/login', {
      email: 'lideranca@igrejadasnacoes.com',
      senha: 'hash_da_senha_aqui'
    });
    const token = loginRes.data.token;

    const cursosRes = await axios.get('http://host.docker.internal:3333/api/cursos', {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    // Pega a primeira aula de um curso para testar (que não tenha quiz)
    let aulaId = null;
    for (const curso of cursosRes.data) {
      if (curso.aulas && curso.aulas.length > 0) {
        // Encontra aula sem quiz ou usa a primeira
        aulaId = curso.aulas[curso.aulas.length - 1].id; 
      }
    }

    if (!aulaId) {
      console.log('Nenhuma aula encontrada para testar.');
      return;
    }

    console.log('Testando criação de quiz na aula:', aulaId);
    try {
      const res = await axios.post('http://host.docker.internal:3333/api/quizzes', {
        aulaId,
        questoes: [{
          enunciado: 'Teste',
          opcoesJson: ['A', 'B'],
          respostaCorreta: 'A'
        }]
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Sucesso:', res.data);
    } catch(err) {
      console.error('Erro na API:', err.response?.data || err.message);
    }

  } catch (err) {
    console.error('Erro geral:', err.message);
  }
}

test();
