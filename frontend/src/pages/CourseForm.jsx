import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Save, Loader2, Plus, Trash2, Video, FileText, FileDown, GripVertical, Edit2, Check, X, ClipboardList } from 'lucide-react';
import RichTextEditor from '../components/RichTextEditor';
import AdminQuizEditor from '../components/AdminQuizEditor';
import DOMPurify from 'dompurify';

export default function CourseForm() {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  
  const isEditing = !!id;
  
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [status, setStatus] = useState('RASCUNHO');
  const [aulas, setAulas] = useState([]);
  
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Estados para Drag and Drop
  const [draggedItemIndex, setDraggedItemIndex] = useState(null);

  // Estados para edição inline
  const [editingAulaId, setEditingAulaId] = useState(null);
  const [editAulaTitulo, setEditAulaTitulo] = useState('');

  // Estados para Modal de Texto (TipTap)
  const [textModalOpen, setTextModalOpen] = useState(false);
  const [activeAulaId, setActiveAulaId] = useState(null);
  const [novoTexto, setNovoTexto] = useState('');

  // Estados para Modal de Quiz
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [activeQuizAula, setActiveQuizAula] = useState(null);

  // Estados para Modal de Texto da Aula (novo conteudoTexto)
  const [aulaTextModalOpen, setAulaTextModalOpen] = useState(false);
  const [activeAulaForText, setActiveAulaForText] = useState(null);
  const [aulaTexto, setAulaTexto] = useState('');

  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchCurso = async () => {
    try {
      const response = await axios.get(`http://localhost:3333/api/cursos/${id}`);
      setTitulo(response.data.titulo);
      setDescricao(response.data.descricao);
      setStatus(response.data.status || 'RASCUNHO');
      setAulas(response.data.aulas || []);
    } catch (err) {
      setError('Erro ao carregar os dados do curso.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isEditing) {
      fetchCurso();
    }
  }, [id, isEditing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      if (isEditing) {
        await axios.put(`http://localhost:3333/api/cursos/${id}`, { titulo, descricao, status }, config);
        alert('Curso atualizado com sucesso!');
      } else {
        await axios.post('http://localhost:3333/api/cursos', { titulo, descricao, status }, config);
        navigate('/admin/cursos');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Ocorreu um erro ao salvar o curso.');
    } finally {
      setSaving(false);
    }
  };

  // --- Funções de Aulas ---
  const handleNovaAula = async () => {
    const nomeAula = window.prompt('Qual o título do novo Módulo/Aula?');
    if (!nomeAula) return;
    try {
      await axios.post(`http://localhost:3333/api/cursos/${id}/aulas`, { titulo: nomeAula }, config);
      fetchCurso(); // Recarrega para trazer a nova aula
    } catch (err) {
      alert('Erro ao criar aula');
    }
  };

  const handleDeleteAula = async (aulaId) => {
    if (!window.confirm('Excluir esta aula e todos os seus materiais?')) return;
    try {
      await axios.delete(`http://localhost:3333/api/aulas/${aulaId}`, config);
      fetchCurso(); // Após excluir, o backend reordena, então pegamos as novas ordens
    } catch (err) {
      alert('Erro ao excluir aula');
    }
  };

  const startEditAula = (aula) => {
    setEditingAulaId(aula.id);
    setEditAulaTitulo(aula.titulo);
  };

  const cancelEditAula = () => {
    setEditingAulaId(null);
    setEditAulaTitulo('');
  };

  const saveEditAula = async (aulaId) => {
    if (!editAulaTitulo.trim()) return;
    try {
      await axios.put(`http://localhost:3333/api/aulas/${aulaId}`, { titulo: editAulaTitulo }, config);
      setAulas(aulas.map(a => a.id === aulaId ? { ...a, titulo: editAulaTitulo } : a));
      setEditingAulaId(null);
    } catch (err) {
      alert('Erro ao editar aula');
    }
  };

  const openAulaTextModal = (aula) => {
    setActiveAulaForText(aula);
    setAulaTexto(aula.conteudoTexto || '');
    setAulaTextModalOpen(true);
  };

  const saveAulaTexto = async () => {
    if (!activeAulaForText) return;
    try {
      const sanitizedHTML = DOMPurify.sanitize(aulaTexto);
      await axios.put(`http://localhost:3333/api/aulas/${activeAulaForText.id}`, { 
        titulo: activeAulaForText.titulo,
        conteudoTexto: sanitizedHTML 
      }, config);
      setAulas(aulas.map(a => a.id === activeAulaForText.id ? { ...a, conteudoTexto: sanitizedHTML } : a));
      setAulaTextModalOpen(false);
      setActiveAulaForText(null);
    } catch (err) {
      alert('Erro ao salvar o conteúdo da aula');
    }
  };

  // --- Funções de Drag and Drop (HTML5) ---
  const handleDragStart = (e, index) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // Estética opcional: e.dataTransfer.setData('text/html', e.target.parentNode);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault(); // Necessário para o onDrop funcionar
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e, dropIndex) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === dropIndex) return;

    // Criar nova ordem localmente
    const novasAulas = [...aulas];
    const [itemArrastado] = novasAulas.splice(draggedItemIndex, 1);
    novasAulas.splice(dropIndex, 0, itemArrastado);

    // Ajustar a propriedade 'ordem' visualmente
    const aulasReordenadas = novasAulas.map((aula, idx) => ({
      ...aula,
      ordem: idx + 1
    }));
    
    setAulas(aulasReordenadas);
    setDraggedItemIndex(null);

    // Salvar no Backend
    try {
      const aulasIds = aulasReordenadas.map(a => a.id);
      await axios.put(`http://localhost:3333/api/cursos/${id}/aulas/reorder`, { aulasIds }, config);
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar a nova ordem no servidor.');
      fetchCurso(); // reverter caso dê erro
    }
  };

  // --- Funções de Materiais ---
  const handleNovoMaterial = async (aulaId) => {
    const tipo = window.prompt('Qual o tipo de material? (VIDEO, TEXTO, PDF)', 'VIDEO')?.toUpperCase();
    if (!['VIDEO', 'TEXTO', 'PDF'].includes(tipo)) {
      if(tipo) alert('Tipo inválido. Escolha VIDEO, TEXTO ou PDF.');
      return;
    }
    
    if (tipo === 'TEXTO') {
      setActiveAulaId(aulaId);
      setNovoTexto('');
      setTextModalOpen(true);
      return;
    }

    const url = window.prompt('Cole a URL do arquivo ou vídeo:');
    if (!url) return;

    try {
      await axios.post(`http://localhost:3333/api/aulas/${aulaId}/materiais`, { tipo, url }, config);
      fetchCurso();
    } catch (err) {
      alert('Erro ao adicionar material');
    }
  };

  const saveTextMaterial = async () => {
    if (!novoTexto.trim() || !activeAulaId) return;
    try {
      const sanitizedHTML = DOMPurify.sanitize(novoTexto);
      await axios.post(`http://localhost:3333/api/aulas/${activeAulaId}/materiais`, { 
        tipo: 'TEXTO', 
        conteudoTexto: sanitizedHTML 
      }, config);
      fetchCurso();
      setTextModalOpen(false);
    } catch (err) {
      alert('Erro ao adicionar material de texto');
    }
  };
  const handleDeleteMaterial = async (materialId) => {
    if (!window.confirm('Excluir este material?')) return;
    try {
      await axios.delete(`http://localhost:3333/api/materiais/${materialId}`, config);
      fetchCurso();
    } catch (err) {
      alert('Erro ao excluir material');
    }
  };

  const getIconPorTipo = (tipo) => {
    switch(tipo) {
      case 'VIDEO': return <Video size={16} color="var(--accent-primary)" />;
      case 'TEXTO': return <FileText size={16} color="var(--success-color)" />;
      case 'PDF': return <FileDown size={16} color="#ef4444" />;
      default: return <FileText size={16} />;
    }
  };

  if (!user?.isProfessor && user?.role !== 'LIDER' && user?.role !== 'PROFESSOR' && user?.role !== 'ADMINISTRADOR') {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Acesso Negado</div>;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }} className="animate-fade-in">
      
      <button 
        onClick={() => navigate('/admin/cursos')}
        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '1.5rem', padding: '0.5rem', transition: 'var(--transition-fast)' }}
        onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
        onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
      >
        <ArrowLeft size={18} /> Voltar
      </button>

      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>
          {isEditing ? 'Editar Curso' : 'Novo Curso'}
        </h1>
      </header>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
           <Loader2 className="animate-spin" color="var(--accent-primary)" size={40} />
        </div>
      ) : (
        <>
          <form className="glass-panel" style={{ padding: '2.5rem', marginBottom: '2rem' }} onSubmit={handleSubmit}>
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Informações Básicas</h3>
            
            <div className="input-group">
              <label className="input-label">Título do Curso</label>
              <input type="text" className="input-field" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
            </div>

            <div className="input-group">
              <label className="input-label">Descrição</label>
              <RichTextEditor 
                content={descricao} 
                onChange={(html) => setDescricao(html)} 
              />
            </div>

            <div className="input-group">
              <label className="input-label">Status do Curso</label>
              <select className="input-field" value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '200px' }}>
                <option value="RASCUNHO">Rascunho (Oculto)</option>
                <option value="ATIVO">Ativo (Público)</option>
              </select>
            </div>

            {error && <span className="text-error" style={{ marginBottom: '1.5rem', display: 'block' }}>{error}</span>}

            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? <Loader2 className="animate-spin" size={20} /> : <><Save size={18} /> {isEditing ? 'Salvar Alterações' : 'Criar Curso'}</>}
            </button>
          </form>

          {isEditing && (
            <div className="glass-panel" style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                <div>
                  <h3 style={{ margin: 0 }}>Gerenciar Módulos e Aulas</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Arraste os itens para reordená-los.</span>
                </div>
                <button type="button" onClick={handleNovaAula} className="btn-primary" style={{ padding: '0.4rem 1rem', width: 'auto', fontSize: '0.9rem' }}>
                  <Plus size={16} /> Adicionar Aula
                </button>
              </div>

              {aulas.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>Nenhuma aula cadastrada ainda.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {aulas.map((aula, index) => (
                    <div 
                      key={aula.id} 
                      draggable
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={(e) => handleDrop(e, index)}
                      style={{ 
                        background: 'var(--bg-secondary)', 
                        borderRadius: 'var(--radius-md)', 
                        padding: '1rem', 
                        border: '1px solid var(--border-color)',
                        opacity: draggedItemIndex === index ? 0.5 : 1,
                        cursor: 'grab'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        
                        {/* Lado Esquerdo: Grip + Título/Edição */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
                          <GripVertical size={18} color="var(--text-secondary)" style={{ cursor: 'grab' }} />
                          <h4 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
                            <span style={{ color: 'var(--accent-primary)', minWidth: '60px' }}>Aula {aula.ordem}:</span> 
                            
                            {editingAulaId === aula.id ? (
                              <div style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
                                <input 
                                  type="text" 
                                  value={editAulaTitulo}
                                  onChange={(e) => setEditAulaTitulo(e.target.value)}
                                  className="input-field"
                                  style={{ padding: '0.3rem', fontSize: '0.9rem', width: '100%' }}
                                  autoFocus
                                />
                                <button onClick={() => saveEditAula(aula.id)} style={{ background: 'transparent', border: 'none', color: 'var(--success-color)', cursor: 'pointer' }}><Check size={18} /></button>
                                <button onClick={cancelEditAula} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={18} /></button>
                              </div>
                            ) : (
                              <>
                                <span>{aula.titulo}</span>
                                <button onClick={() => startEditAula(aula)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '0 0.5rem' }}>
                                  <Edit2 size={14} />
                                </button>
                              </>
                            )}
                          </h4>
                        </div>

                        {/* Lado Direito: Deletar Aula */}
                        <button onClick={() => handleDeleteAula(aula.id)} style={{ background: 'transparent', border: 'none', color: 'var(--error-color)', cursor: 'pointer', padding: '0.5rem' }}>
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div style={{ marginLeft: '2rem', borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: '1rem' }}>
                        <h5 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Materiais Anexos:</h5>
                        
                        {aula.materiais && aula.materiais.length > 0 ? (
                          <ul style={{ listStyle: 'none', marginBottom: '1rem' }}>
                            {aula.materiais.map(mat => (
                              <li key={mat.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem', marginBottom: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '4px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                  {getIconPorTipo(mat.tipo)}
                                  <span>{mat.tipo}</span>
                                </div>
                                <button onClick={() => handleDeleteMaterial(mat.id)} style={{ background: 'transparent', border: 'none', color: 'var(--error-color)', cursor: 'pointer', opacity: 0.7 }}><Trash2 size={14} /></button>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.3)', marginBottom: '1rem' }}>Nenhum material anexado.</p>
                        )}

                        <button onClick={() => handleNovoMaterial(aula.id)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px dashed var(--border-color)', color: 'var(--text-secondary)', padding: '0.3rem 0.8rem', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer' }}>
                          + Anexar Vídeo/PDF/Texto
                        </button>
                        <button onClick={() => openAulaTextModal(aula)} style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid var(--success-color)', color: 'var(--success-color)', padding: '0.3rem 0.8rem', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer', marginLeft: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <FileText size={14} /> Editar Conteúdo da Aula
                        </button>
                        <button onClick={() => { setActiveQuizAula(aula); setQuizModalOpen(true); }} style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid var(--accent-primary)', color: 'var(--accent-primary)', padding: '0.3rem 0.8rem', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer', marginLeft: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <ClipboardList size={14} /> {aula.quiz ? 'Gerenciar Quiz' : 'Adicionar Quiz'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Modal TipTap para Novo Texto (Material Antigo) */}
      {textModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ padding: '2rem', width: '800px', maxWidth: '90%' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Adicionar Material de Texto</h3>
            <RichTextEditor content={novoTexto} onChange={setNovoTexto} />
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'flex-end' }}>
              <button className="btn-outline" onClick={() => setTextModalOpen(false)}>Cancelar</button>
              <button className="btn-primary" onClick={saveTextMaterial}>Salvar Texto</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal TipTap para Editar ConteudoTexto da Aula */}
      {aulaTextModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ padding: '2rem', width: '800px', maxWidth: '90%' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Editar Conteúdo: {activeAulaForText?.titulo}</h3>
            <RichTextEditor content={aulaTexto} onChange={setAulaTexto} />
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'flex-end' }}>
              <button className="btn-outline" onClick={() => setAulaTextModalOpen(false)}>Cancelar</button>
              <button className="btn-primary" onClick={saveAulaTexto}>Salvar Conteúdo</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Criação de Quiz */}
      {quizModalOpen && activeQuizAula && (
        <AdminQuizEditor 
          aula={activeQuizAula} 
          onClose={() => setQuizModalOpen(false)} 
          onSave={() => { setQuizModalOpen(false); fetchCurso(); }} 
        />
      )}
    </div>
  );
}
