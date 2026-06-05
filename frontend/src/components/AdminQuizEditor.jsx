import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Save, X } from 'lucide-react';

export default function AdminQuizEditor({ aula, onClose, onSave }) {
  const { token } = useAuth();
  const [questoes, setQuestoes] = useState([{ enunciado: '', opcoes: ['', ''], respostaCorreta: '' }]);
  const [saving, setSaving] = useState(false);

  // Se a aula já tem quiz, poderíamos carregá-lo aqui (na modelagem atual ele deleta e recria ou apenas permite criar se não tiver)
  const jaTemQuiz = !!aula.quiz;

  const handleAddQuestao = () => {
    setQuestoes([...questoes, { enunciado: '', opcoes: ['', ''], respostaCorreta: '' }]);
  };

  const handleRemoveQuestao = (index) => {
    setQuestoes(questoes.filter((_, i) => i !== index));
  };

  const handleAddOpcao = (qIndex) => {
    const novasQuestoes = [...questoes];
    novasQuestoes[qIndex].opcoes.push('');
    setQuestoes(novasQuestoes);
  };

  const handleChangeEnunciado = (text, qIndex) => {
    const novasQuestoes = [...questoes];
    novasQuestoes[qIndex].enunciado = text;
    setQuestoes(novasQuestoes);
  };

  const handleChangeOpcao = (text, qIndex, opIndex) => {
    const novasQuestoes = [...questoes];
    novasQuestoes[qIndex].opcoes[opIndex] = text;
    setQuestoes(novasQuestoes);
  };

  const handleSetRespostaCorreta = (text, qIndex) => {
    const novasQuestoes = [...questoes];
    novasQuestoes[qIndex].respostaCorreta = text;
    setQuestoes(novasQuestoes);
  };

  const handleSave = async () => {
    // Validações básicas
    for (const q of questoes) {
      if (!q.enunciado.trim()) return alert('Preencha o enunciado de todas as questões.');
      if (q.opcoes.some(op => !op.trim())) return alert('Preencha todas as opções das questões.');
      if (!q.respostaCorreta) return alert('Selecione a resposta correta para todas as questões.');
    }

    try {
      setSaving(true);
      
      const questoesFormatadas = questoes.map(q => ({
        enunciado: q.enunciado,
        opcoesJson: q.opcoes,
        respostaCorreta: q.respostaCorreta
      }));

      await axios.post('http://localhost:3333/api/quizzes', {
        aulaId: aula.id,
        questoes: questoesFormatadas
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Quiz criado com sucesso!');
      onSave();
    } catch (err) {
      alert('Erro ao salvar quiz.');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div className="glass-panel" style={{ padding: '2rem', width: '800px', maxWidth: '90%', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>Adicionar Quiz para: {aula.titulo}</h3>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={24} /></button>
        </div>

        {jaTemQuiz ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <p className="text-success">Esta aula já possui um quiz cadastrado.</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Edição de quizzes existentes não implementada na v1 para evitar inconsistências em notas já dadas.</p>
          </div>
        ) : (
          <>
            {questoes.map((q, qIndex) => (
              <div key={qIndex} style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <h4 style={{ margin: 0 }}>Questão {qIndex + 1}</h4>
                  {questoes.length > 1 && (
                    <button onClick={() => handleRemoveQuestao(qIndex)} style={{ background: 'transparent', border: 'none', color: 'var(--error-color)', cursor: 'pointer' }}><Trash2 size={16} /></button>
                  )}
                </div>

                <div className="input-group">
                  <label className="input-label">Enunciado</label>
                  <input type="text" className="input-field" value={q.enunciado} onChange={e => handleChangeEnunciado(e.target.value, qIndex)} placeholder="Ex: Quem foi o primeiro apóstolo?" />
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <label className="input-label">Opções de Resposta</label>
                  {q.opcoes.map((op, opIndex) => (
                    <div key={opIndex} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', alignItems: 'center' }}>
                      <input 
                        type="radio" 
                        name={`respostaCorreta_${qIndex}`} 
                        checked={q.respostaCorreta === op && op !== ''} 
                        onChange={() => handleSetRespostaCorreta(op, qIndex)}
                        title="Marcar como correta"
                        style={{ cursor: 'pointer' }}
                      />
                      <input 
                        type="text" 
                        className="input-field" 
                        value={op} 
                        onChange={e => handleChangeOpcao(e.target.value, qIndex, opIndex)} 
                        placeholder={`Opção ${opIndex + 1}`} 
                        style={{ flex: 1 }}
                      />
                    </div>
                  ))}
                  {q.opcoes.length < 5 && (
                    <button type="button" onClick={() => handleAddOpcao(qIndex)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-primary)', fontSize: '0.85rem', cursor: 'pointer', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      <Plus size={14} /> Adicionar Opção
                    </button>
                  )}
                </div>
              </div>
            ))}

            <button type="button" onClick={handleAddQuestao} className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 auto 2rem' }}>
              <Plus size={16} /> Adicionar Nova Questão
            </button>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <button className="btn-outline" onClick={onClose}>Cancelar</button>
              <button className="btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? 'Salvando...' : <><Save size={18} style={{ marginRight: '0.5rem' }} /> Salvar Quiz</>}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
