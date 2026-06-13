import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CourseDetails from './pages/CourseDetails';
import LessonView from './pages/LessonView';
import MinhasMatriculas from './pages/MinhasMatriculas';
import AdminCursos from './pages/AdminCursos';
import CourseForm from './pages/CourseForm';
import AdminUsuarios from './pages/AdminUsuarios';
import AdminRelatorios from './pages/AdminRelatorios';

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

// Componente para proteger rotas administrativas (RBAC)
const AdminRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (!user.isProfessor && user.role !== 'PROFESSOR' && user.role !== 'LIDER' && user.role !== 'ADMINISTRADOR') {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

// Componente para proteger rotas exclusivas do Administrador
const SuperAdminRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (user.role !== 'ADMINISTRADOR') {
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
      <Route 
        path="/aula/:id" 
        element={
          <PrivateRoute>
            <LessonView />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/minhas-matriculas" 
        element={
          <PrivateRoute>
            <MinhasMatriculas />
          </PrivateRoute>
        } 
      />

      {/* Rotas Administrativas */}
      <Route 
        path="/admin/cursos" 
        element={
          <AdminRoute>
            <AdminCursos />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/cursos/novo" 
        element={
          <AdminRoute>
            <CourseForm />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/cursos/:id/editar" 
        element={
          <AdminRoute>
            <CourseForm />
          </AdminRoute>
        } 
      />
      
      <Route 
        path="/admin/usuarios" 
        element={
          <SuperAdminRoute>
            <AdminUsuarios />
          </SuperAdminRoute>
        } 
      />
      <Route 
        path="/admin/relatorios" 
        element={
          <AdminRoute>
            <AdminRelatorios />
          </AdminRoute>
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