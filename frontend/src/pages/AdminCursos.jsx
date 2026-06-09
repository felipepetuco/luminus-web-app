import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Plus, Edit2, Trash2, Loader2, AlertTriangle } from 'lucide-react';

export default function AdminCursos() {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCursos = async () => {
    try {
      const response = await axios.get('http://localhost:3333/api/cursos');
      setCursos(response.data);
    } catch (err) {
      setError('Não foi possível carregar os cursos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCursos();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este curso e todas as suas aulas? Esta ação não pode ser desfeita.')) return;
    
    try {
      await axios.delete(`http://localhost:3333/api/cursos/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Atualiza a lista após deletar
      fetchCursos();
    } catch (err) {
      alert('Erro ao excluir curso: ' + (err.response?.data?.error || err.message));
    }
  };

  if (!user?.isProfessor && user?.role !== 'LIDER' && user?.role !== 'PROFESSOR' && user?.role !== 'ADMINISTRADOR') {
    return (
      <div className="auth-layout" style={{ flexDirection: 'column' }}>
        <AlertTriangle color="var(--error-color)" size={48} style={{ marginBottom: '1rem' }} />
        <h2>Acesso Negado</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Você não tem permissão para acessar esta área.</p>
        <button className="btn-primary" style={{ marginTop: '2rem' }} onClick={() => navigate('/dashboard')}>Voltar</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }} className="animate-fade-in">
      
      <button 
        onClick={() => navigate('/dashboard')}
        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '1.5rem', padding: '0.5rem', transition: 'var(--transition-fast)' }}
        onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
        onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
      >
        <ArrowLeft size={18} /> Voltar para Dashboard
      </button>

      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>Gerenciamento de Cursos</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Área exclusiva para professores e liderança.</p>
        </div>
        
        <button 
          onClick={() => navigate('/admin/cursos/novo')}
          className="btn-primary" 
          style={{ width: 'auto' }}
        >
          <Plus size={18} />
          Novo Curso
        </button>
      </header>

      <main className="glass-panel" style={{ padding: '2rem' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
            <Loader2 className="animate-spin" color="var(--accent-primary)" size={32} />
          </div>
        ) : error ? (
          <p className="text-error">{error}</p>
        ) : cursos.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0' }}>Nenhum curso cadastrado no sistema.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '1rem', fontWeight: '500' }}>Título</th>
                  <th style={{ padding: '1rem', fontWeight: '500' }}>Autor</th>
                  <th style={{ padding: '1rem', fontWeight: '500' }}>Aulas</th>
                  <th style={{ padding: '1rem', fontWeight: '500', textAlign: 'right' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {cursos.map(curso => (
                  <tr key={curso.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'var(--transition-fast)' }}>
                    <td style={{ padding: '1rem', fontWeight: '500' }}>{curso.titulo}</td>
                    <td style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{curso.autor?.nome}</td>
                    <td style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{curso._count?.aulas}</td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <button 
                        onClick={() => navigate(`/admin/cursos/${curso.id}/editar`)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '0.5rem', marginRight: '0.5rem' }}
                        title="Editar"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(curso.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--error-color)', cursor: 'pointer', padding: '0.5rem' }}
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
