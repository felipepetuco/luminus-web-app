import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Save, X, ToggleLeft, ToggleRight } from 'lucide-react';

export default function AdminQuizEditor({ aula, onClose, onSave }) {
  const { token } = useAuth();
  
  const jaTemQuiz = !!aula.quiz;
  
  const [questoes, setQuestoes] = useState([{ id: null, enunciado: '', opcoes: ['', ''], respostaCorreta: '', ativo: true }]);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (jaTemQuiz && aula.quiz.questoes && aula.quiz.questoes.length > 0) {
      const questoesFormatadas = aula.quiz.questoes.map(q => ({
        id: q.id, // ID preservado para o UPDATE
        enunciado: q.enunciado,
        opcoes: q.opcoesJson || [],
        respostaCorreta: q.respostaCorreta,
        ativo: q.ativo !== undefined ? q.ativo : true
      }));
      setQuestoes(questoesFormatadas);
    }
  }, [jaTemQuiz, aula]);

  const handleAddQuestao = () => {
    setQuestoes([...questoes, { id: null, enunciado: '', opcoes: ['', ''], respostaCorreta: '', ativo: true }]);
  };

  const handleRemoveQuestao = (index) => {
    setQuestoes(questoes.filter((_, i) => i !== index));
  };

  const handleToggleAtivo = (index) => {
    const novasQuestoes = [...questoes];
    novasQuestoes[index].ativo = !novasQuestoes[index].ativo;
    setQuestoes(novasQuestoes);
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
    for (const q of questoes) {
      if (!q.enunciado.trim()) return alert('Preencha o enunciado de todas as questões.');
      if (q.opcoes.some(op => !op.trim())) return alert('Preencha todas as opções das questões.');
      if (!q.respostaCorreta) return alert('Selecione a resposta correta para todas as questões.');
    }

    try {
      setSaving(true);
      
      const questoesFormatadas = questoes.map(q => ({
        id: q.id, // Envia o ID para saber se é UPDATE ou INSERT
        enunciado: q.enunciado,
        opcoesJson: q.opcoes,
        respostaCorreta: q.respostaCorreta,
        ativo: q.ativo
      }));

      if (jaTemQuiz) {
        await axios.put(`http://localhost:3333/api/quizzes/${aula.quiz.id}`, {
          questoes: questoesFormatadas
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Quiz atualizado com sucesso!');
      } else {
        await axios.post('http://localhost:3333/api/quizzes', {
          aulaId: aula.id,
          questoes: questoesFormatadas
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Quiz criado com sucesso!');
      }

      onSave();
    } catch (err) {
      alert(`Erro ao salvar quiz: ${err.response?.data?.error || err.message}`);
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteQuiz = async () => {
    if (!jaTemQuiz) return;
    if (!window.confirm('Tem certeza que deseja excluir este Quiz e todas as suas questões? Esta ação não pode ser desfeita.')) return;

    try {
      setDeleting(true);
      await axios.delete(`http://localhost:3333/api/quizzes/${aula.quiz.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Quiz excluído com sucesso!');
      onSave();
    } catch (err) {
      alert(`Erro ao excluir quiz: ${err.response?.data?.error || err.message}`);
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div className="glass-panel modal-container" style={{ padding: '2rem', width: '800px', maxWidth: '90%', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>{jaTemQuiz ? 'Editar Quiz para:' : 'Adicionar Quiz para:'} {aula.titulo}</h3>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={24} /></button>
        </div>

        <>
          {questoes.map((q, qIndex) => (
            <div key={qIndex} style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', position: 'relative', opacity: q.ativo ? 1 : 0.6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h4 style={{ margin: 0 }}>Questão {qIndex + 1} {!q.ativo && <span style={{ fontSize: '0.8rem', color: 'var(--error-color)', marginLeft: '0.5rem' }}>(Inativa)</span>}</h4>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  
                  {/* Botão de Ativar/Inativar */}
                  <button onClick={() => handleToggleAtivo(qIndex)} style={{ background: 'transparent', border: 'none', color: q.ativo ? 'var(--success-color)' : 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.9rem' }} title={q.ativo ? "Inativar questão" : "Ativar questão"}>
                    {q.ativo ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                    {q.ativo ? 'Ativa' : 'Inativa'}
                  </button>

                  {/* Botão de Remover Questão da Lista (só visível se tiver mais de 1) */}
                  {questoes.length > 1 && (
                    <button onClick={() => handleRemoveQuestao(qIndex)} style={{ background: 'transparent', border: 'none', color: 'var(--error-color)', cursor: 'pointer' }} title="Remover da lista (Excluir)"><Trash2 size={16} /></button>
                  )}
                </div>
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

          <div className="course-details-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <div style={{ flex: '1 1 auto' }}>
              {jaTemQuiz && (
                <button className="btn-outline" onClick={handleDeleteQuiz} disabled={deleting} style={{ color: 'var(--error-color)', borderColor: 'var(--error-color)', width: '100%', justifyContent: 'center' }}>
                  {deleting ? 'Excluindo...' : <><Trash2 size={18} style={{ marginRight: '0.5rem', display: 'inline' }} /> Excluir Quiz</>}
                </button>
              )}
            </div>
            <div className="course-details-actions" style={{ display: 'flex', gap: '1rem', flex: '2 1 auto' }}>
              <button className="btn-outline" onClick={onClose} style={{ flex: 1, justifyContent: 'center' }}>Cancelar</button>
              <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ flex: 1, justifyContent: 'center' }}>
                {saving ? 'Salvando...' : <><Save size={18} style={{ marginRight: '0.5rem', display: 'inline' }} /> Salvar Quiz</>}
              </button>
            </div>
          </div>
        </>
      </div>
    </div>
  );
}
