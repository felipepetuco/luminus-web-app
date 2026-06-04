import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Save, Loader2, Plus, Trash2, Video, FileText, FileDown } from 'lucide-react';

export default function CourseForm() {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  
  const isEditing = !!id;
  
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [aulas, setAulas] = useState([]);
  
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchCurso = async () => {
    try {
      const response = await axios.get(`http://localhost:3333/api/cursos/${id}`);
      setTitulo(response.data.titulo);
      setDescricao(response.data.descricao);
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
        await axios.put(`http://localhost:3333/api/cursos/${id}`, { titulo, descricao }, config);
        alert('Curso atualizado com sucesso!');
      } else {
        await axios.post('http://localhost:3333/api/cursos', { titulo, descricao }, config);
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
      fetchCurso();
    } catch (err) {
      alert('Erro ao excluir aula');
    }
  };

  // --- Funções de Materiais ---
  const handleNovoMaterial = async (aulaId) => {
    const tipo = window.prompt('Qual o tipo de material? (VIDEO, TEXTO, PDF)', 'VIDEO')?.toUpperCase();
    if (!['VIDEO', 'TEXTO', 'PDF'].includes(tipo)) {
      alert('Tipo inválido. Escolha VIDEO, TEXTO ou PDF.');
      return;
    }
    const url = window.prompt('Cole a URL do arquivo ou vídeo:');
    if (!url && tipo !== 'TEXTO') return;

    try {
      await axios.post(`http://localhost:3333/api/aulas/${aulaId}/materiais`, { tipo, url }, config);
      fetchCurso();
    } catch (err) {
      alert('Erro ao adicionar material');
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

  if (user?.role !== 'LIDER' && user?.role !== 'PROFESSOR') {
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
              <textarea className="input-field" value={descricao} onChange={(e) => setDescricao(e.target.value)} rows={4} required />
            </div>

            {error && <span className="text-error" style={{ marginBottom: '1.5rem', display: 'block' }}>{error}</span>}

            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? <Loader2 className="animate-spin" size={20} /> : <><Save size={18} /> {isEditing ? 'Salvar Alterações' : 'Criar Curso'}</>}
            </button>
          </form>

          {isEditing && (
            <div className="glass-panel" style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                <h3 style={{ margin: 0 }}>Gerenciar Módulos e Aulas</h3>
                <button type="button" onClick={handleNovaAula} className="btn-primary" style={{ padding: '0.4rem 1rem', width: 'auto', fontSize: '0.9rem' }}>
                  <Plus size={16} /> Adicionar Aula
                </button>
              </div>

              {aulas.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>Nenhuma aula cadastrada ainda.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {aulas.map(aula => (
                    <div key={aula.id} style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', padding: '1rem', border: '1px solid var(--border-color)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h4 style={{ margin: 0 }}>Aula {aula.ordem}: <span style={{ color: 'var(--accent-primary)' }}>{aula.titulo}</span></h4>
                        <button onClick={() => handleDeleteAula(aula.id)} style={{ background: 'transparent', border: 'none', color: 'var(--error-color)', cursor: 'pointer' }}><Trash2 size={16} /></button>
                      </div>

                      <div style={{ marginLeft: '1rem', borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: '1rem' }}>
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
                          + Anexar Vídeo/PDF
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
    </div>
  );
}
