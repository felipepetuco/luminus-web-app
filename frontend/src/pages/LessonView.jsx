import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, CheckCircle, Circle, PlayCircle, FileText, FileDown, Loader2, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import QuizViewer from '../components/QuizViewer';

export default function LessonView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  
  const [aula, setAula] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingProgress, setSavingProgress] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const fetchAula = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/aulas/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAula(response.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        setError(err.response.data.error || 'Acesso restrito à alunos matriculados.');
      } else {
        setError('Não foi possível carregar a aula.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchAula();
    }
  }, [id, token]);

  const toggleConcluida = async () => {
    try {
      setSavingProgress(true);
      if (aula.isConcluida) {
        await axios.delete(`/api/aulas/${id}/concluir`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAula({ ...aula, isConcluida: false });
      } else {
        await axios.post(`/api/aulas/${id}/concluir`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAula({ ...aula, isConcluida: true });
      }
    } catch (err) {
      console.error('Erro ao salvar progresso:', err);
      alert('Não foi possível salvar o progresso.');
    } finally {
      setSavingProgress(false);
    }
  };

  if (loading) {
    return (
      <div className="auth-layout">
        <Loader2 className="animate-spin" color="var(--accent-primary)" size={48} />
      </div>
    );
  }

  if (error || !aula) {
    return (
      <div className="auth-layout" style={{ flexDirection: 'column' }}>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2 className="text-error" style={{ marginBottom: '1rem' }}>Ops! {error}</h2>
          <button className="btn-primary" onClick={() => navigate(-1)}>Voltar</button>
        </div>
      </div>
    );
  }

  // Encontrar próxima e aula anterior
  const cursoAulas = aula.curso?.aulas || [];
  const currentIndex = cursoAulas.findIndex(a => a.id === id);
  const prevAula = currentIndex > 0 ? cursoAulas[currentIndex - 1] : null;
  const nextAula = currentIndex >= 0 && currentIndex < cursoAulas.length - 1 ? cursoAulas[currentIndex + 1] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg-primary)' }}>
      {/* Header */}
      <header style={{ padding: '1rem 2rem', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={() => navigate(`/curso/${aula.cursoId}`)}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{aula.curso?.titulo}</span>
            <h1 style={{ fontSize: '1.2rem', margin: 0 }}>{aula.titulo}</h1>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={toggleConcluida}
            disabled={savingProgress}
            className={aula.isConcluida ? 'btn-success' : 'btn-outline'}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: savingProgress ? 0.7 : 1 }}
          >
            {aula.isConcluida ? <CheckCircle size={18} /> : <Circle size={18} />}
            <span className="hide-on-mobile">{aula.isConcluida ? 'Concluída' : 'Marcar como concluída'}</span>
          </button>

          <button 
            className="lesson-sidebar-toggle-btn"
            onClick={() => setIsSidebarOpen(true)}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'none', alignItems: 'center' }}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        <main style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
          
          {aula.conteudoTexto && (
            <div style={{ maxWidth: '900px', margin: '0 auto 2rem' }} className="glass-panel">
              <div style={{ padding: '2rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><FileText color="var(--success-color)"/> Conteúdo da Aula</h3>
                <div className="rich-text-content" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: aula.conteudoTexto }} />
              </div>
            </div>
          )}

          {aula.materiais && aula.materiais.length > 0 ? (
            <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {aula.materiais.map((mat, idx) => (
                <div key={mat.id || idx} className="glass-panel" style={{ padding: '2rem' }}>
                  {mat.tipo === 'VIDEO' && (
                    <div>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><PlayCircle color="var(--accent-primary)"/> Vídeo</h3>
                      {mat.url ? (
                        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
                          <iframe 
                            src={(() => {
                              try {
                                const urlObj = new URL(mat.url);
                                if (urlObj.hostname.includes('youtube.com') && urlObj.searchParams.has('v')) {
                                  return `https://www.youtube.com/embed/${urlObj.searchParams.get('v')}`;
                                }
                                if (urlObj.hostname === 'youtu.be') {
                                  return `https://www.youtube.com/embed${urlObj.pathname}`;
                                }
                                return mat.url;
                              } catch (e) {
                                return mat.url;
                              }
                            })()}
                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                            allowFullScreen
                            title="Video Player"
                          />
                        </div>
                      ) : (
                        <p style={{ color: 'var(--text-secondary)' }}>URL do vídeo não fornecida.</p>
                      )}
                    </div>
                  )}

                  {mat.tipo === 'TEXTO' && (
                    <div>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><FileText color="var(--success-color)"/> Leitura</h3>
                      <div className="rich-text-content" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: mat.conteudoTexto }} />
                    </div>
                  )}

                  {mat.tipo === 'PDF' && (
                    <div>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><FileDown color="#ef4444"/> Material Complementar (PDF)</h3>
                      <a href={mat.url} target="_blank" rel="noreferrer" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FileDown size={18} />
                        Baixar PDF
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
              <p style={{ color: 'var(--text-secondary)' }}>Nenhum material cadastrado para esta aula.</p>
            </div>
          )}

          {aula.quiz && (
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
              <QuizViewer quiz={aula.quiz} onComplete={() => fetchAula()} />
            </div>
          )}

          {/* Navegação inferior */}
          <div style={{ maxWidth: '900px', margin: '3rem auto 0', display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
            {prevAula ? (
              <Link to={`/aula/${prevAula.id}`} className="btn-outline" style={{ width: 'auto', minWidth: '160px' }}>Aula Anterior</Link>
            ) : <div/>}
            
            {nextAula ? (
              <Link to={`/aula/${nextAula.id}`} className="btn-primary" style={{ width: 'auto', minWidth: '160px' }}>Próxima Aula</Link>
            ) : <div/>}
          </div>
        </main>
        
        {/* Overlay do Sidebar no Mobile */}
        <div 
          className={`lesson-sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} 
          onClick={() => setIsSidebarOpen(false)}
        />

        {/* Sidebar Conteúdo do Curso */}
        <aside className={`lesson-sidebar-container ${isSidebarOpen ? 'open' : ''}`}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Conteúdo do Curso</h3>
            <button 
              className="lesson-sidebar-toggle-btn"
              onClick={() => setIsSidebarOpen(false)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'none' }}
            >
              <X size={24} />
            </button>
          </div>
          <div style={{ padding: '1rem' }}>
            {cursoAulas.map((a) => (
              <Link 
                key={a.id} 
                to={`/aula/${a.id}`}
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  padding: '1rem', 
                  borderRadius: 'var(--radius-md)', 
                  textDecoration: 'none',
                  color: a.id === id ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: a.id === id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  marginBottom: '0.5rem',
                  borderLeft: a.id === id ? '3px solid var(--accent-primary)' : '3px solid transparent',
                  transition: 'var(--transition-fast)'
                }}
              >
                <span style={{ fontSize: '0.8rem', opacity: 0.7, marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  {a.progresso && a.progresso.length > 0 && <CheckCircle size={12} color="var(--success-color)" />}
                  Aula {a.ordem}
                </span>
                <span style={{ fontWeight: a.id === id ? '600' : '400' }}>{a.titulo}</span>
              </Link>
            ))}
          </div>
        </aside>

      </div>
    </div>
  );
}
