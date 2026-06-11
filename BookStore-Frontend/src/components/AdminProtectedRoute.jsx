import { Navigate } from 'react-router-dom';

const AdminProtectedRoute = ({ children }) => {
  const isAdmin = localStorage.getItem('adminToken');
  
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }
  
  return children;
};

export default AdminProtectedRoute;
