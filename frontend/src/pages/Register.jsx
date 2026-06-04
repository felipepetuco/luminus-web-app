import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Mail, Lock, User, Loader2 } from 'lucide-react';

export default function Register() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:3333/api/auth/register', {
        nome,
        email,
        senha,
      });

      // Se o backend retorna o usuário e token, já logamos automaticamente
      if (response.data.token && response.data.user) {
        setSuccess(true);
        login(response.data.user, response.data.token);
        
        // Redireciona para o dashboard após breve delay visual
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        // Fallback caso a API não retorne token no cadastro
        setSuccess(true);
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }

    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('Ocorreu um erro ao conectar com o servidor.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="glass-panel auth-card animate-fade-in">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <div style={{ background: 'var(--accent-primary)', padding: '1rem', borderRadius: 'var(--radius-full)', boxShadow: 'var(--shadow-glow)' }}>
              <UserPlus color="#fff" size={28} />
            </div>
          </div>
          <h2>Criar Nova Conta</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Junte-se à nossa plataforma de aprendizado.</p>
        </div>

        {success ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div className="text-success" style={{ fontSize: '1.2rem', fontWeight: '500', marginBottom: '1rem' }}>
              Cadastro realizado com sucesso!
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>Redirecionando você...</p>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
              <Loader2 className="animate-spin" color="var(--accent-primary)" size={32} />
            </div>
          </div>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="input-group">
              <label className="input-label">Nome Completo</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem', color: 'var(--text-secondary)' }}>
                  <User size={18} />
                </div>
                <input
                  type="text"
                  className="input-field"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="Seu nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">E-mail</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem', color: 'var(--text-secondary)' }}>
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  className="input-field"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="aluno@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Senha</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem', color: 'var(--text-secondary)' }}>
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  className="input-field"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="Mínimo 8 caracteres"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  minLength={8}
                  required
                />
              </div>
            </div>

            {error && <span className="text-error" style={{ marginBottom: '1rem', display: 'block', textAlign: 'center' }}>{error}</span>}

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Finalizar Cadastro'}
            </button>
          </form>
        )}

        {!success && (
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Já possui uma conta? <Link to="/login" className="link">Faça Login</Link>
          </p>
        )}
      </div>
    </div>
  );
}
