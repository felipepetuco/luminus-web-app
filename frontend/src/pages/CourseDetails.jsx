import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, BookOpen, Video, FileText, FileDown, Loader2, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function CourseDetails() {
  const { token } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [curso, setCurso] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [matriculado, setMatriculado] = useState(false);
  const [matriculaLoading, setMatriculaLoading] = useState(false);

  useEffect(() => {
    const fetchCursoDetails = async () => {
      try {
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const response = await axios.get(`http://localhost:3333/api/cursos/${id}`, { headers });
        setCurso(response.data);

        if (token) {
          const matriculasRes = await axios.get(`http://localhost:3333/api/me/matriculas`, { headers });
          const m = matriculasRes.data.find(m => m.cursoId === id && m.status === 'MATRICULADO');
          setMatriculado(!!m);
        }
      } catch (err) {
        console.error(err);
        setError('Não foi possível carregar os detalhes do curso.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCursoDetails();
    }
  }, [id, token]);

  const handleMatricular = async (periodoId) => {
    setMatriculaLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.post(`http://localhost:3333/api/cursos/${id}/matricula`, { periodoId }, { headers });
      setMatriculado(true);
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao matricular');
    } finally {
      setMatriculaLoading(false);
    }
  };

  const handleDesistir = async () => {
    if (!window.confirm('Tem certeza que deseja desistir do curso? Todo o seu progresso será perdido.')) return;
    setMatriculaLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.delete(`http://localhost:3333/api/cursos/${id}/matricula`, { headers });
      setMatriculado(false);
      // Opcional: Atualizar a página para limpar o progresso em tela
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao desistir');
    } finally {
      setMatriculaLoading(false);
    }
  };

  const getIconPorTipo = (tipo) => {
    switch(tipo) {
      case 'VIDEO': return <Video size={18} color="var(--accent-primary)" />;
      case 'TEXTO': return <FileText size={18} color="var(--success-color)" />;
      case 'PDF': return <FileDown size={18} color="#ef4444" />;
      default: return <FileText size={18} />;
    }
  };

  if (loading) {
    return (
      <div className="auth-layout">
        <Loader2 className="animate-spin" color="var(--accent-primary)" size={48} />
      </div>
    );
  }

  if (error || !curso) {
    return (
      <div className="auth-layout" style={{ flexDirection: 'column' }}>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2 className="text-error" style={{ marginBottom: '1rem' }}>Ops! {error}</h2>
          <button className="btn-primary" onClick={() => navigate('/dashboard')}>Voltar para Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }} className="animate-fade-in">
      
      <button 
        onClick={() => navigate('/dashboard')}
        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '1.5rem', padding: '0.5rem', transition: 'var(--transition-fast)' }}
        onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
        onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
      >
        <ArrowLeft size={18} /> Voltar para o Catálogo
      </button>

      <header className="glass-panel" style={{ padding: '2.5rem', marginBottom: '2.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--accent-primary)' }}></div>
        <div className="course-details-header" style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
            <BookOpen color="var(--accent-primary)" size={40} />
          </div>
          <div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Curso</span>
            <h1 style={{ fontSize: '2.2rem', fontWeight: '700', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{curso.titulo}</h1>
            <div 
              className="rich-text-content" 
              style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '1rem' }}
              dangerouslySetInnerHTML={{ __html: curso.descricao }}
            />
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', marginBottom: '1.5rem' }}>
              <span>Criado por <strong>{curso.professor?.nome}</strong></span>
              <span>•</span>
              <span>{curso.aulas?.length} Módulos</span>
            </div>

            {token && (
              <div className="course-details-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                {!matriculado ? (() => {
                  const now = new Date();
                  const periodoAberto = curso.periodosMatricula?.find(p => {
                    if (p.ativo === false) return false;
                    const inicio = new Date(p.dataInicio);
                    const fim = new Date(p.dataFim);
                    fim.setHours(23, 59, 59, 999); // Final do dia
                    return now >= inicio && now <= fim;
                  });

                  return periodoAberto ? (
                    <button 
                      className="btn-primary" 
                      onClick={() => handleMatricular(periodoAberto.id)}
                      disabled={matriculaLoading}
                    >
                      {matriculaLoading ? 'Matriculando...' : 'Matricular-se Agora'}
                    </button>
                  ) : (
                    <button className="btn-primary" style={{ opacity: 0.5, cursor: 'not-allowed' }} disabled>
                      Matrículas Encerradas
                    </button>
                  );
                })() : (
                  <>
                    <button className="btn-primary" style={{ background: 'var(--success-color)' }} disabled>
                      <CheckCircle size={18} /> Matriculado
                    </button>
                    <button 
                      onClick={handleDesistir}
                      disabled={matriculaLoading}
                      style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '0.6rem 1rem', borderRadius: 'var(--radius-md)', cursor: 'pointer', transition: '0.2s' }}
                      onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}
                      onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; }}
                    >
                      Desistir do Curso
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <main>
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.4rem', fontWeight: '600' }}>Ementa do Curso</h3>
        
        {curso.aulas && curso.aulas.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {curso.aulas.map((aula) => (
              <div key={aula.id} className="glass-panel" style={{ padding: '1.5rem', borderLeft: '2px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {aula.progresso && aula.progresso.length > 0 && (
                      <CheckCircle size={20} color="var(--success-color)" title="Módulo Concluído" />
                    )}
                    <span style={{ color: 'var(--accent-primary)', marginRight: '0.5rem' }}>Módulo {aula.ordem}.</span>
                    {aula.titulo}
                  </h4>
                  {matriculado && (
                    <Link to={`/aula/${aula.id}`} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', cursor: 'pointer', transition: 'var(--transition-fast)', textDecoration: 'none' }}>
                      {aula.progresso && aula.progresso.length > 0 ? 'Revisar Módulo' : 'Iniciar Módulo'}
                    </Link>
                  )}
                  {!matriculado && (
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Acesso restrito</span>
                  )}
                </div>
                
                {aula.materiais && aula.materiais.length > 0 ? (
                  <ul style={{ listStyle: 'none', marginLeft: '1rem' }}>
                    {aula.materiais.map(mat => (
                      <li key={mat.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                        {getIconPorTipo(mat.tipo)}
                        {mat.tipo === 'VIDEO' ? 'Vídeo-aula' : mat.tipo === 'PDF' ? 'Material de Apoio (PDF)' : 'Leitura'}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem', fontStyle: 'italic', marginLeft: '1rem' }}>Conteúdo em breve...</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)' }}>As aulas deste curso ainda não foram publicadas.</p>
          </div>
        )}
      </main>

    </div>
  );
}
