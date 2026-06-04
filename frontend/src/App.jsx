import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CourseDetails from './pages/CourseDetails';
import AdminCursos from './pages/AdminCursos';
import CourseForm from './pages/CourseForm';

// Componente para proteger rotas privadas
const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Componente para não deixar usuário logado acessar login/register
const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Rotas Públicas */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } 
      />
      <Route 
        path="/register" 
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } 
      />

      {/* Rotas Privadas */}
      <Route 
        path="/dashboard" 
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/curso/:id" 
        element={
          <PrivateRoute>
            <CourseDetails />
          </PrivateRoute>
        } 
      />

      {/* Rotas Administrativas (Proteção extra de role será feita dentro dos componentes) */}
      <Route 
        path="/admin/cursos" 
        element={
          <PrivateRoute>
            <AdminCursos />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/admin/cursos/novo" 
        element={
          <PrivateRoute>
            <CourseForm />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/admin/cursos/:id/editar" 
        element={
          <PrivateRoute>
            <CourseForm />
          </PrivateRoute>
        } 
      />
      
      {/* 404 Not Found fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;