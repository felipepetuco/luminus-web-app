import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, ArrowLeft, Search, Filter } from 'lucide-react';

export default function AdminRelatorios() {
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const [matriculas, setMatriculas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Filter states
  const [filterNome, setFilterNome] = useState('');
  const [filterEmail, setFilterEmail] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterCurso, setFilterCurso] = useState('');

  // Temporary filter states for the form
  const [tempNome, setTempNome] = useState('');
  const [tempEmail, setTempEmail] = useState('');
  const [tempRole, setTempRole] = useState('');
  const [tempCurso, setTempCurso] = useState('');

  useEffect(() => {
    // Only Lider or Administrador should access
    if (user && user.role !== 'LIDER' && user.role !== 'ADMINISTRADOR') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const fetchRelatorio = async () => {
    try {
      setLoading(true);
      setError('');
      
      const params = new URLSearchParams({
        page,
        limit: 50,
      });

      if (filterNome) params.append('nome', filterNome);
      if (filterEmail) params.append('email', filterEmail);
      if (filterRole) params.append('role', filterRole);
      if (filterCurso) params.append('curso', filterCurso);

      const response = await axios.get(`/api/admin/relatorios/matriculas?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMatriculas(response.data.data);
      setTotalPages(response.data.meta.totalPages);
      setTotalItems(response.data.meta.total);
    } catch (err) {
      console.error(err);
      setError('Erro ao carregar o relatório de matrículas.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchRelatorio();
    }
  }, [page, filterNome, filterEmail, filterRole, filterCurso, token]);

  const handleApplyFilters = (e) => {
    e.preventDefault();
    setFilterNome(tempNome);
    setFilterEmail(tempEmail);
    setFilterRole(tempRole);
    setFilterCurso(tempCurso);
    setPage(1); // Reset to first page on new filter
  };

  const handleClearFilters = () => {
    setTempNome('');
    setTempEmail('');
    setTempRole('');
    setTempCurso('');
    setFilterNome('');
    setFilterEmail('');
    setFilterRole('');
    setFilterCurso('');
    setPage(1);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }} className="animate-fade-in">
      <button 
        onClick={() => navigate('/dashboard')}
        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '1.5rem' }}
      >
        <ArrowLeft size={18} /> Voltar ao Dashboard
      </button>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>Relatório de Matrículas</h1>
        <span style={{ background: 'var(--bg-secondary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {totalItems} registros encontrados
        </span>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
          <Filter size={18} color="var(--accent-primary)" /> Filtros de Pesquisa
        </h3>
        
        <form onSubmit={handleApplyFilters} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end' }}>
          
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Nome do Usuário</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Ex: João..." 
              value={tempNome}
              onChange={e => setTempNome(e.target.value)}
            />
          </div>

          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">E-mail</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Ex: joao@email.com" 
              value={tempEmail}
              onChange={e => setTempEmail(e.target.value)}
            />
          </div>

          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Curso</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Ex: Mateus..." 
              value={tempCurso}
              onChange={e => setTempCurso(e.target.value)}
            />
          </div>

          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Perfil</label>
            <select 
              className="input-field"
              value={tempRole}
              onChange={e => setTempRole(e.target.value)}
            >
              <option value="">Todos os perfis</option>
              <option value="MEMBRO">Membro</option>
              <option value="PROFESSOR">Professor</option>
              <option value="LIDER">Líder</option>
              <option value="ADMINISTRADOR">Administrador</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn-primary" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
              <Search size={16} /> Buscar
            </button>
            <button type="button" onClick={handleClearFilters} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', padding: '0.6rem 1rem', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}>
              Limpar
            </button>
          </div>
        </form>
      </div>

      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '4rem', display: 'flex', justifyContent: 'center' }}>
            <Loader2 className="animate-spin" size={32} color="var(--accent-primary)" />
          </div>
        ) : error ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#ef4444' }}>{error}</div>
        ) : matriculas.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Nenhum registro encontrado.</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Usuário</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Perfil</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Curso</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Status do Curso</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Status</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Data Matrícula</th>
                </tr>
              </thead>
              <tbody>
                {matriculas.map((mat) => {
                  let statusLabel = '';
                  let statusColor = '';
                  
                  switch(mat.status) {
                    case 'MATRICULADO': 
                      statusLabel = 'Em andamento'; 
                      statusColor = '#3b82f6'; // Azul
                      break;
                    case 'CONCLUIU': 
                      statusLabel = 'Concluído'; 
                      statusColor = '#10b981'; // Verde
                      break;
                    case 'DESISTIU': 
                      statusLabel = 'Desistiu'; 
                      statusColor = '#ef4444'; // Vermelho
                      break;
                    default:
                      statusLabel = mat.status;
                      statusColor = '#9ca3af';
                  }

                  return (
                    <tr key={mat.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{mat.usuario.nome}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{mat.usuario.email}</div>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem', borderRadius: '12px', background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                          {mat.usuario.role}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', color: 'var(--text-primary)' }}>
                        {mat.curso.titulo}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem', borderRadius: '12px', background: mat.curso.status === 'ATIVO' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: mat.curso.status === 'ATIVO' ? '#10b981' : '#ef4444' }}>
                          {mat.curso.status === 'ATIVO' ? 'Ativo' : 'Oculto'}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{ fontSize: '0.85rem', padding: '0.3rem 0.6rem', borderRadius: '4px', background: `${statusColor}20`, color: statusColor, fontWeight: '600' }}>
                          {statusLabel}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {new Date(mat.dataMatricula).toLocaleDateString('pt-BR')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {!loading && totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
          <button 
            disabled={page === 1} 
            onClick={() => setPage(p => p - 1)}
            style={{ background: 'var(--bg-secondary)', border: 'none', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', color: page === 1 ? 'var(--text-secondary)' : 'var(--text-primary)', cursor: page === 1 ? 'not-allowed' : 'pointer' }}
          >
            Anterior
          </button>
          
          <span style={{ color: 'var(--text-secondary)' }}>
            Página <strong style={{ color: 'var(--text-primary)' }}>{page}</strong> de {totalPages}
          </span>
          
          <button 
            disabled={page === totalPages} 
            onClick={() => setPage(p => p + 1)}
            style={{ background: 'var(--bg-secondary)', border: 'none', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', color: page === totalPages ? 'var(--text-secondary)' : 'var(--text-primary)', cursor: page === totalPages ? 'not-allowed' : 'pointer' }}
          >
            Próxima
          </button>
        </div>
      )}

    </div>
  );
}
