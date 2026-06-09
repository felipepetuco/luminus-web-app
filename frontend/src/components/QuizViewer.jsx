import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, AlertCircle } from 'lucide-react';

export default function QuizViewer({ quiz, onComplete }) {
  const { token } = useAuth();
  const [respostas, setRespostas] = useState(() => {
    try {
      if (quiz.progressoQuiz?.[0]?.respostasJson) {
        return JSON.parse(quiz.progressoQuiz[0].respostasJson);
      }
    } catch (e) { }
    return {};
  });
  const [submitting, setSubmitting] = useState(false);
  const [resultado, setResultado] = useState(null);

  const [resetting, setResetting] = useState(false);

  // Se já tiver progresso, mostra o resultado antigo
  const progressoAnterior = quiz.progressoQuiz?.[0];
  const jaRespondido = !!progressoAnterior || !!resultado;
  const notaFinal = resultado?.nota ?? progressoAnterior?.nota;

  const handleSelect = (questaoId, opcao) => {
    if (jaRespondido) return;
    setRespostas(prev => ({ ...prev, [questaoId]: opcao }));
  };

  const handleReset = async () => {
    if (!window.confirm("Deseja realmente refazer o quiz? Sua nota anterior será apagada e você começará do zero.")) return;
    
    setResetting(true);
    try {
      await axios.post(`http://localhost:3333/api/quizzes/${quiz.id}/reset`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Limpar estados
      setResultado(null);
      setRespostas({});
      if (onComplete) onComplete(); // Atualizar a tela pai se necessário
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao tentar resetar o quiz.');
    } finally {
      setResetting(false);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(respostas).length !== quiz.questoes.length) {
      alert('Por favor, responda todas as questões.');
      return;
    }

    setSubmitting(true);
    let acertos = 0;

    // Calcular nota no frontend (em um sistema real, o backend faria isso por segurança)
    quiz.questoes.forEach(q => {
      if (respostas[q.id] === q.respostaCorreta) {
        acertos++;
      }
    });

    const nota = (acertos / quiz.questoes.length) * 100;

    try {
      await axios.post(`http://localhost:3333/api/quizzes/${quiz.id}/responder`, { nota, respostas }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResultado({ nota });
      if (onComplete) onComplete(nota);
    } catch (err) {
      alert('Erro ao submeter quiz.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem', borderTop: '4px solid var(--accent-primary)' }}>
      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.4rem' }}>📝 Avaliação de Conhecimento</h3>

      {jaRespondido && (
        <div style={{ marginBottom: '1.5rem', padding: '1rem', background: notaFinal >= 70 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', border: `1px solid ${notaFinal >= 70 ? 'var(--success-color)' : 'var(--error-color)'}`, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {notaFinal >= 70 ? <CheckCircle color="var(--success-color)" /> : <AlertCircle color="var(--error-color)" />}
            <div>
              <strong>Quiz Finalizado!</strong> Sua nota: {notaFinal.toFixed(1)} / 100
            </div>
          </div>
          <button 
            onClick={handleReset} 
            disabled={resetting}
            className="btn-outline" 
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
          >
            {resetting ? 'Resetando...' : 'Refazer Quiz'}
          </button>
        </div>
      )}

      {quiz.questoes.map((q, i) => {
        const isWrongQuestion = jaRespondido && respostas[q.id] && respostas[q.id] !== q.respostaCorreta;
        const isCorrectQuestion = jaRespondido && respostas[q.id] === q.respostaCorreta;
        
        return (
        <div key={q.id} style={{ marginBottom: '2rem' }}>
          <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{i + 1}. {q.enunciado}</p>
          
          {jaRespondido && (
            <div style={{ marginBottom: '1rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: isCorrectQuestion ? 'var(--success-color)' : isWrongQuestion ? 'var(--error-color)' : 'var(--text-secondary)' }}>
              {isCorrectQuestion ? <CheckCircle size={16} /> : isWrongQuestion ? <AlertCircle size={16} /> : null}
              {isCorrectQuestion ? 'Você acertou esta questão!' : isWrongQuestion ? 'Você errou esta questão.' : 'Não respondida'}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {q.opcoesJson.map((opcao, j) => {
              const isSelected = respostas[q.id] === opcao;
              const isCorrect = jaRespondido && opcao === q.respostaCorreta;
              const isWrong = jaRespondido && isSelected && opcao !== q.respostaCorreta;

              let bgColor = 'var(--bg-secondary)';
              let borderColor = 'var(--border-color)';

              if (isSelected) {
                bgColor = 'rgba(99, 102, 241, 0.1)';
                borderColor = 'var(--accent-primary)';
              }
              if (isCorrect) {
                bgColor = 'rgba(16, 185, 129, 0.2)';
                borderColor = 'var(--success-color)';
              }
              if (isWrong) {
                bgColor = 'rgba(239, 68, 68, 0.2)';
                borderColor = 'var(--error-color)';
              }

              return (
                <button
                  key={j}
                  onClick={() => handleSelect(q.id, opcao)}
                  disabled={jaRespondido}
                  style={{
                    padding: '1rem',
                    textAlign: 'left',
                    background: bgColor,
                    border: `1px solid ${borderColor}`,
                    borderRadius: 'var(--radius-md)',
                    cursor: jaRespondido ? 'default' : 'pointer',
                    color: 'var(--text-primary)',
                    transition: 'all 0.2s'
                  }}
                >
                  {opcao}
                </button>
              );
            })}
          </div>
        </div>
        );
      })}

      {!jaRespondido && (
        <button 
          className="btn-primary" 
          onClick={handleSubmit} 
          disabled={submitting}
          style={{ width: '100%', marginTop: '1rem' }}
        >
          {submitting ? 'Enviando...' : 'Finalizar e Enviar'}
        </button>
      )}
    </div>
  );
}
