import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Loading from './Loading';

export default function ProtectedRoute() {
    const { user, checking } = useAuth();
    if (checking) return <Loading message="Memeriksa sesi..." />;
    return user ? <Outlet /> : <Navigate to="/login" replace />;
}
