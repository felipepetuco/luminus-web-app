import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { LogOut, BookOpen, ShieldCheck, Loader2, PlayCircle } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const response = await axios.get('/api/cursos');
        const cursosAtivos = response.data.filter(c => c.status === 'ATIVO');
        setCursos(cursosAtivos);
      } catch (err) {
        console.error(err);
        setError('Não foi possível carregar os cursos disponíveis.');
      } finally {
        setLoading(false);
      }
    };

    fetchCursos();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }} className="animate-fade-in">
      
      <header className="glass-panel dashboard-header" style={{ padding: '1.5rem 2rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'var(--accent-primary)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
            <BookOpen color="#fff" size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Plataforma Luminus</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>EAD da Igreja das Nações</p>
          </div>
        </div>
        
        <div className="header-actions" style={{ display: 'flex', gap: '1rem' }}>
          {(user?.isProfessor || user?.role === 'PROFESSOR' || user?.role === 'LIDER' || user?.role === 'ADMINISTRADOR') && (
            <button 
              onClick={() => navigate('/admin/cursos')}
              style={{ background: 'var(--accent-primary)', border: 'none', color: '#fff', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'var(--transition-fast)' }}
              onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-hover)' }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'var(--accent-primary)' }}
            >
              Área do Professor
            </button>
          )}
          {user?.role === 'ADMINISTRADOR' && (
            <button 
              onClick={() => navigate('/admin/usuarios')}
              style={{ background: 'var(--accent-primary)', border: 'none', color: '#fff', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'var(--transition-fast)' }}
              onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-hover)' }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'var(--accent-primary)' }}
            >
              Usuários
            </button>
          )}
          {(user?.role === 'ADMINISTRADOR' || user?.role === 'LIDER') && (
            <button 
              onClick={() => navigate('/admin/relatorios')}
              style={{ background: 'var(--accent-primary)', border: 'none', color: '#fff', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'var(--transition-fast)' }}
              onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-hover)' }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'var(--accent-primary)' }}
            >
              Relatórios
            </button>
          )}
          <button 
            onClick={() => navigate('/minhas-matriculas')}
            style={{ background: 'transparent', border: '1px solid var(--accent-primary)', color: 'var(--accent-primary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'var(--transition-fast)' }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)' }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent' }}
          >
            Minhas Matrículas
          </button>
          <button 
            onClick={handleLogout}
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'var(--transition-fast)' }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)' }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
          >
            <LogOut size={16} />
            Sair
          </button>
        </div>
      </header>

      <main>
        <section className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '1.5rem', background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: 'var(--radius-full)' }}>
            <ShieldCheck color="var(--success-color)" size={48} />
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            Olá, <span style={{ color: 'var(--accent-primary)' }}>{user?.nome || 'Aluno'}</span>!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Seja bem-vindo de volta! Seu perfil atual é: <strong>{user?.role}</strong>.
            Abaixo você encontra os cursos disponíveis para dar continuidade ao seu aprendizado.
          </p>
        </section>

        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '600', paddingLeft: '0.5rem', borderLeft: '4px solid var(--accent-primary)' }}>
          Catálogo de Cursos
        </h3>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
            <Loader2 className="animate-spin" color="var(--accent-primary)" size={40} />
          </div>
        ) : error ? (
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <span className="text-error">{error}</span>
          </div>
        ) : cursos.length === 0 ? (
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)' }}>Nenhum curso cadastrado ainda.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {cursos.map(curso => (
              <Link to={`/curso/${curso.id}`} key={curso.id} style={{ textDecoration: 'none' }}>
                <div 
                  className="glass-panel" 
                  style={{ 
                    padding: '1.5rem', 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    transition: 'var(--transition-normal)',
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-glow)';
                    e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                      <PlayCircle color="var(--accent-primary)" size={24} />
                    </div>
                    <div>
                      <h4 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>{curso.titulo}</h4>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Por {curso.autor?.nome}</p>
                    </div>
                  </div>
                  
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.5', flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {curso.descricao ? curso.descricao.replace(/<[^>]+>/g, '') : ''}
                  </p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
                      {curso._count?.aulas} {curso._count?.aulas === 1 ? 'Aula' : 'Aulas'}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: '600' }}>Acessar Curso &rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
