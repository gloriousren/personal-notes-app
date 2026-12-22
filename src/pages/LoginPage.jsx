import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import useInput from '../hooks/useInput';

export default function LoginPage() {
    const email = useInput(''); const password = useInput('');
    const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
    const { user, signIn } = useAuth(); const navigate = useNavigate(); const location = useLocation();

    if (user) return <Navigate to="/" replace />;
    async function submit(e) {
        e.preventDefault(); setError('');
        if (!email.value.trim() || !password.value) return setError('Email dan password wajib diisi.');
        setBusy(true); const result = await signIn({ email: email.value.trim(), password: password.value }); setBusy(false);

        if (result.error) setError(result.message || 'Login gagal. Periksa email dan password.');
        else navigate(location.state?.from || '/', { replace: true });
    }

    return <main className="auth-page">
        <form className="auth-card" onSubmit={submit}>
            <h1>Welcome back</h1>
            {error && <div className="error-message" role="alert">{error}</div>}
            <label>Email
                <input type="email" autoComplete="email" value={email.value} onChange={email.onChange} required />
            </label>
            <label>Password
                <input type="password" autoComplete="current-password" value={password.value} onChange={password.onChange} required />
            </label>
            <button className="button button-primary auth-submit" disabled={busy}>{busy ? 'Memproses...' : 'Login'}</button>
            <p className="auth-switch">Belum punya akun? <Link to="/register">Daftar di sini</Link></p>
            </form>
    </main>;
}
        