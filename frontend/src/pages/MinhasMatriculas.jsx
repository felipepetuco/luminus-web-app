import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, BookOpen, GraduationCap, Loader2, Calendar, CheckCircle, XCircle } from 'lucide-react';

export default function MinhasMatriculas() {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [matriculas, setMatriculas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMatriculas = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const response = await axios.get('http://localhost:3333/api/me/matriculas', { headers });
        setMatriculas(response.data);
      } catch (err) {
        console.error(err);
        setError('Não foi possível carregar o seu histórico de matrículas.');
      } finally {
        setLoading(false);
      }
    };

    fetchMatriculas();
  }, [token]);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'MATRICULADO':
        return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: '600' }}><BookOpen size={12} /> Em andamento</span>;
      case 'CONCLUIU':
        return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success-color)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: '600' }}><CheckCircle size={12} /> Concluído</span>;
      case 'DESISTIU':
        return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: '600' }}><XCircle size={12} /> Desistiu</span>;
      default:
        return null;
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }} className="animate-fade-in">
      
      <button 
        onClick={() => navigate('/dashboard')}
        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '1.5rem', padding: '0.5rem', transition: 'var(--transition-fast)' }}
        onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
        onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
      >
        <ArrowLeft size={18} /> Voltar para o Dashboard
      </button>

      <header className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '1rem', borderRadius: 'var(--radius-lg)' }}>
          <GraduationCap color="var(--accent-primary)" size={32} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '0.25rem' }}>Minhas Matrículas</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Histórico completo dos seus cursos e progressos</p>
        </div>
      </header>

      <main>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
            <Loader2 className="animate-spin" color="var(--accent-primary)" size={40} />
          </div>
        ) : error ? (
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <span className="text-error">{error}</span>
          </div>
        ) : matriculas.length === 0 ? (
          <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
            <BookOpen size={48} color="var(--text-secondary)" style={{ margin: '0 auto', marginBottom: '1rem', opacity: 0.5 }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Você ainda não se matriculou em nenhum curso</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Acesse o catálogo e descubra cursos incríveis para a sua jornada.</p>
            <button className="btn-primary" onClick={() => navigate('/dashboard')}>Ir para o Catálogo</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {matriculas.map(matricula => (
              <div key={matricula.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
                <div style={{ flex: '1 1 300px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{matricula.curso.titulo}</h3>
                    {getStatusBadge(matricula.status)}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {matricula.curso.descricao ? matricula.curso.descricao.replace(/<[^>]+>/g, '') : ''}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Calendar size={14} /> 
                      Início: {new Date(matricula.dataMatricula).toLocaleDateString()}
                    </span>
                    <span>•</span>
                    <span>{matricula.curso._count?.aulas} Módulos</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  {matricula.status === 'MATRICULADO' ? (
                    <button className="btn-primary" onClick={() => navigate(`/curso/${matricula.curso.id}`)}>
                      Continuar Curso
                    </button>
                  ) : (
                    <button 
                      onClick={() => navigate(`/curso/${matricula.curso.id}`)}
                      style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.5rem 1.5rem', borderRadius: 'var(--radius-md)', cursor: 'pointer', transition: '0.2s', fontWeight: '500' }}
                      onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--text-secondary)'; }}
                      onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; }}
                    >
                      Ver Detalhes
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
