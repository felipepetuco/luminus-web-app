import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_luminus';

export function verifyTeacherRole(request: Request) {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.error('verifyTeacherRole: Token não fornecido');
    return { error: 'Token não fornecido', status: 401 };
  }
  
  const token = authHeader.split(' ')[1];
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    // Verifica se é professor, lider ou administrador
    if (!decoded.isProfessor && decoded.role !== 'PROFESSOR' && decoded.role !== 'LIDER' && decoded.role !== 'ADMINISTRADOR') {
      console.error('verifyTeacherRole: Acesso negado, role =', decoded.role, 'isProfessor =', decoded.isProfessor);
      return { error: 'Acesso negado. Apenas professores ou administradores podem gerenciar cursos.', status: 403 };
    }
    
    return { user: decoded, status: 200 };
  } catch (error) {
    console.error('verifyTeacherRole: Token inválido ou expirado', error);
    return { error: 'Token inválido ou expirado', status: 401 };
  }
}

export function verifyAdminRole(request: Request) {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { error: 'Token não fornecido', status: 401 };
  }
  
  const token = authHeader.split(' ')[1];
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    if (decoded.role !== 'ADMINISTRADOR') {
      return { error: 'Acesso negado. Apenas administradores.', status: 403 };
    }
    
    return { user: decoded, status: 200 };
  } catch (error) {
    return { error: 'Token inválido ou expirado', status: 401 };
  }
}

export async function getUserFromRequest(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    return decoded;
  } catch (error) {
    return null;
  }
}

