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
  const [professorId, setProfessorId] = useState(user?.id || '');
  const [aulas, setAulas] = useState([]);
  const [periodos, setPeriodos] = useState([]);
  const [professores, setProfessores] = useState([]);
  
  const [loading, setLoading] = useState(true);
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

  // Estados para Modal de Material
  const [materialModalOpen, setMaterialModalOpen] = useState(false);
  const [materialTipo, setMaterialTipo] = useState('VIDEO');
  const [materialUrl, setMaterialUrl] = useState('');
  const [materialFile, setMaterialFile] = useState(null);
  const [materialAulaId, setMaterialAulaId] = useState(null);
  const [uploadingMaterial, setUploadingMaterial] = useState(false);

  // Estados para Modal de Período
  const [periodoModalOpen, setPeriodoModalOpen] = useState(false);
  const [novoPeriodoNome, setNovoPeriodoNome] = useState('');
  const [novoPeriodoInicio, setNovoPeriodoInicio] = useState('');
  const [novoPeriodoFim, setNovoPeriodoFim] = useState('');

  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchCursoEProfessores = async () => {
    try {
      const profRes = await axios.get('/api/usuarios/professores', config);
      setProfessores(profRes.data);

      if (isEditing) {
        const response = await axios.get(`/api/cursos/${id}`);
        setTitulo(response.data.titulo);
        setDescricao(response.data.descricao);
        setStatus(response.data.status || 'RASCUNHO');
        setProfessorId(response.data.professorId || user?.id);
        setAulas(response.data.aulas || []);
        setPeriodos(response.data.periodosMatricula || []);
      }
    } catch (err) {
      setError('Erro ao carregar os dados.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCursoEProfessores();
  }, [id, isEditing]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (textModalOpen) setTextModalOpen(false);
        if (aulaTextModalOpen) setAulaTextModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [textModalOpen, aulaTextModalOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      if (isEditing) {
        await axios.put(`/api/cursos/${id}`, { titulo, descricao, status, professorId }, config);
        alert('Curso atualizado com sucesso!');
      } else {
        await axios.post('/api/cursos', { titulo, descricao, status, professorId }, config);
        navigate('/admin/cursos');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Ocorreu um erro ao salvar o curso.');
    } finally {
      setSaving(false);
    }
  };

  // --- Funções de Períodos de Matrícula ---
  const handleNovoPeriodo = () => {
    setNovoPeriodoNome('');
    setNovoPeriodoInicio('');
    setNovoPeriodoFim('');
    setPeriodoModalOpen(true);
  };

  const submitNovoPeriodo = async () => {
    if (!novoPeriodoNome || !novoPeriodoInicio || !novoPeriodoFim) {
      alert('Preencha todos os campos.');
      return;
    }
    try {
      await axios.post(`/api/cursos/${id}/periodos`, { 
        nome: novoPeriodoNome, 
        dataInicio: novoPeriodoInicio, 
        dataFim: novoPeriodoFim 
      }, config);
      fetchCursoEProfessores();
      setPeriodoModalOpen(false);
    } catch (err) {
      alert('Erro ao criar período.');
    }
  };

  const handleDeletePeriodo = async (periodoId) => {
    if (!window.confirm('Excluir este período? Não será possível se houver alunos matriculados.')) return;
    try {
      await axios.delete(`/api/cursos/${id}/periodos/${periodoId}`, config);
      fetchCursoEProfessores();
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao excluir período.');
    }
  };

  const handleTogglePeriodoAtivo = async (periodo) => {
    try {
      await axios.put(`/api/cursos/${id}/periodos/${periodo.id}`, { ativo: !periodo.ativo }, config);
      fetchCursoEProfessores();
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao atualizar período.');
    }
  };

  // --- Funções de Aulas ---
  const handleNovaAula = async () => {
    const nomeAula = window.prompt('Qual o título do novo Módulo/Aula?');
    if (!nomeAula) return;
    try {
      await axios.post(`/api/cursos/${id}/aulas`, { titulo: nomeAula }, config);
      fetchCursoEProfessores(); // Recarrega para trazer a nova aula
    } catch (err) {
      alert('Erro ao criar aula');
    }
  };

  const handleDeleteAula = async (aulaId) => {
    if (!window.confirm('Excluir esta aula e todos os seus materiais?')) return;
    try {
      await axios.delete(`/api/aulas/${aulaId}`, config);
      fetchCursoEProfessores(); // Após excluir, o backend reordena, então pegamos as novas ordens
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
      await axios.put(`/api/aulas/${aulaId}`, { titulo: editAulaTitulo }, config);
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
      await axios.put(`/api/aulas/${activeAulaForText.id}`, { 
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
      await axios.put(`/api/cursos/${id}/aulas/reorder`, { aulasIds }, config);
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar a nova ordem no servidor.');
      fetchCursoEProfessores(); // reverter caso dê erro
    }
  };

  // --- Funções de Materiais ---
  const handleNovoMaterial = (aulaId) => {
    setMaterialAulaId(aulaId);
    setMaterialTipo('VIDEO');
    setMaterialUrl('');
    setMaterialFile(null);
    setMaterialModalOpen(true);
  };

  const submitMaterial = async () => {
    if (!materialAulaId) return;
    
    if (materialTipo === 'TEXTO') {
      setMaterialModalOpen(false);
      setActiveAulaId(materialAulaId);
      setNovoTexto('');
      setTextModalOpen(true);
      return;
    }

    try {
      setUploadingMaterial(true);
      if (materialTipo === 'PDF') {
        if (!materialFile) {
          alert('Selecione um arquivo PDF.');
          setUploadingMaterial(false);
          return;
        }
        const formData = new FormData();
        formData.append('tipo', 'PDF');
        formData.append('file', materialFile);
        
        await axios.post(`/api/aulas/${materialAulaId}/materiais`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`
          }
        });
      } else {
        if (!materialUrl) {
          alert('Insira a URL do vídeo.');
          setUploadingMaterial(false);
          return;
        }
        await axios.post(`/api/aulas/${materialAulaId}/materiais`, { tipo: 'VIDEO', url: materialUrl }, config);
      }
      
      fetchCursoEProfessores();
      setMaterialModalOpen(false);
    } catch (err) {
      alert('Erro ao adicionar material: ' + (err.response?.data?.error || err.message));
    } finally {
      setUploadingMaterial(false);
    }
  };

  const saveTextMaterial = async () => {
    if (!novoTexto.trim() || !activeAulaId) return;
    try {
      const sanitizedHTML = DOMPurify.sanitize(novoTexto);
      await axios.post(`/api/aulas/${activeAulaId}/materiais`, { 
        tipo: 'TEXTO', 
        conteudoTexto: sanitizedHTML 
      }, config);
      fetchCursoEProfessores();
      setTextModalOpen(false);
    } catch (err) {
      alert('Erro ao adicionar material de texto');
    }
  };
  const handleDeleteMaterial = async (materialId) => {
    if (!window.confirm('Excluir este material?')) return;
    try {
      await axios.delete(`/api/materiais/${materialId}`, config);
      fetchCursoEProfessores();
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
    <>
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

            <div className="input-group">
              <label className="input-label">Professor Responsável</label>
              <select className="input-field" value={professorId} onChange={(e) => setProfessorId(e.target.value)}>
                {professores.map(p => (
                  <option key={p.id} value={p.id}>{p.nome}</option>
                ))}
              </select>
            </div>

            {error && <span className="text-error" style={{ marginBottom: '1.5rem', display: 'block' }}>{error}</span>}

            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? <Loader2 className="animate-spin" size={20} /> : <><Save size={18} /> {isEditing ? 'Salvar Alterações' : 'Criar Curso'}</>}
            </button>
          </form>

          {isEditing && (
            <>
              <div className="glass-panel" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                  <div>
                    <h3 style={{ margin: 0 }}>Gerenciar Turmas (Períodos de Matrícula)</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Defina quando os alunos poderão se matricular.</span>
                  </div>
                  <button type="button" onClick={handleNovoPeriodo} className="btn-primary" style={{ padding: '0.4rem 1rem', width: 'auto', fontSize: '0.9rem' }}>
                    <Plus size={16} /> Adicionar Turma
                  </button>
                </div>

                {periodos.length === 0 ? (
                  <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>Nenhum período de matrícula cadastrado.</p>
                ) : (
                  <ul style={{ listStyle: 'none' }}>
                    {periodos.map(p => (
                      <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--bg-secondary)', marginBottom: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        <div>
                          <strong>{p.nome}</strong> {p.ativo === false && <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.4rem', background: '#ef4444', color: 'white', borderRadius: '4px', marginLeft: '0.5rem' }}>Inativa</span>}
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            Início: {new Date(p.dataInicio).toLocaleDateString()} | Fim: {new Date(p.dataFim).toLocaleDateString()}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <button type="button" onClick={() => handleTogglePeriodoAtivo(p)} style={{ background: 'transparent', border: '1px solid ' + (p.ativo === false ? 'var(--success-color)' : 'var(--text-secondary)'), color: p.ativo === false ? 'var(--success-color)' : 'var(--text-secondary)', cursor: 'pointer', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                            {p.ativo === false ? 'Reativar' : 'Inativar'}
                          </button>
                          <button type="button" onClick={() => handleDeletePeriodo(p.id)} style={{ background: 'transparent', border: 'none', color: 'var(--error-color)', cursor: 'pointer' }}>
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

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

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                          <button onClick={() => handleNovoMaterial(aula.id)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px dashed var(--border-color)', color: 'var(--text-secondary)', padding: '0.5rem 0.8rem', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer', flex: '1 1 auto', textAlign: 'center' }}>
                            + Anexar Vídeo/PDF/Texto
                          </button>
                          <button onClick={() => openAulaTextModal(aula)} style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid var(--success-color)', color: 'var(--success-color)', padding: '0.5rem 0.8rem', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', flex: '1 1 auto' }}>
                            <FileText size={14} /> Editar Conteúdo
                          </button>
                          <button onClick={() => { setActiveQuizAula(aula); setQuizModalOpen(true); }} style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid var(--accent-primary)', color: 'var(--accent-primary)', padding: '0.5rem 0.8rem', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', flex: '1 1 auto' }}>
                            <ClipboardList size={14} /> {aula.quiz ? 'Gerenciar Quiz' : 'Adicionar Quiz'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            </>
          )}
        </>
      )}
      </div>

      {/* Modal TipTap para Novo Texto (Material Antigo) */}
      {textModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel modal-container" style={{ padding: '2rem', width: '800px', maxWidth: '90%' }}>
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
          <div className="glass-panel modal-container" style={{ padding: '2rem', width: '800px', maxWidth: '90%' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Editar Conteúdo: {activeAulaForText?.titulo}</h3>
            <RichTextEditor content={aulaTexto} onChange={setAulaTexto} />
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'flex-end' }}>
              <button className="btn-outline" onClick={() => setAulaTextModalOpen(false)}>Cancelar</button>
              <button className="btn-primary" onClick={saveAulaTexto}>Salvar Conteúdo</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Material */}
      {materialModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel modal-container" style={{ padding: '2rem', width: '500px', maxWidth: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0 }}>Adicionar Material</h3>
              <button onClick={() => setMaterialModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div className="input-group">
              <label className="input-label">Tipo de Material</label>
              <select className="input-field" value={materialTipo} onChange={(e) => setMaterialTipo(e.target.value)}>
                <option value="VIDEO">Vídeo (URL)</option>
                <option value="TEXTO">Texto Rico (Editor)</option>
                <option value="PDF">Anexo (Arquivo PDF)</option>
              </select>
            </div>

            {materialTipo === 'VIDEO' && (
              <div className="input-group">
                <label className="input-label">URL do Vídeo</label>
                <input 
                  type="url" 
                  className="input-field" 
                  placeholder="https://youtu.be/..." 
                  value={materialUrl} 
                  onChange={(e) => setMaterialUrl(e.target.value)} 
                />
              </div>
            )}

            {materialTipo === 'PDF' && (
              <div className="input-group">
                <label className="input-label">Arquivo PDF</label>
                <input 
                  type="file" 
                  accept=".pdf"
                  className="input-field" 
                  onChange={(e) => setMaterialFile(e.target.files[0])} 
                  style={{ padding: '0.5rem' }}
                />
              </div>
            )}

            {materialTipo === 'TEXTO' && (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                O editor de texto será aberto na próxima etapa.
              </p>
            )}

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button className="btn-outline" onClick={() => setMaterialModalOpen(false)} disabled={uploadingMaterial}>Cancelar</button>
              <button className="btn-primary" onClick={submitMaterial} disabled={uploadingMaterial}>
                {uploadingMaterial ? <Loader2 className="animate-spin" size={18} /> : (materialTipo === 'TEXTO' ? 'Avançar' : 'Salvar')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Criação de Quiz */}
      {quizModalOpen && activeQuizAula && (
        <AdminQuizEditor 
          aula={activeQuizAula} 
          onClose={() => setQuizModalOpen(false)} 
          onSave={() => { setQuizModalOpen(false); fetchCursoEProfessores(); }} 
        />
      )}

      {/* Modal de Período de Matrícula */}
      {periodoModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel modal-container" style={{ padding: '2rem', width: '400px', maxWidth: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0 }}>Novo Período de Matrícula</h3>
              <button onClick={() => setPeriodoModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div className="input-group">
              <label className="input-label">Nome da Turma</label>
              <input type="text" className="input-field" placeholder="Ex: Turma 1 - 2024" value={novoPeriodoNome} onChange={(e) => setNovoPeriodoNome(e.target.value)} />
            </div>

            <div className="input-group">
              <label className="input-label">Data de Início</label>
              <input type="date" className="input-field" value={novoPeriodoInicio} onChange={(e) => setNovoPeriodoInicio(e.target.value)} />
            </div>

            <div className="input-group">
              <label className="input-label">Data de Término</label>
              <input type="date" className="input-field" value={novoPeriodoFim} onChange={(e) => setNovoPeriodoFim(e.target.value)} />
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn-outline" onClick={() => setPeriodoModalOpen(false)}>Cancelar</button>
              <button className="btn-primary" onClick={submitNovoPeriodo}>Salvar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
