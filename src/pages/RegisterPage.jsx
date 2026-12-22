import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import useInput from '../hooks/useInput';
import { register } from '../utils/network-data';

export default function RegisterPage() {
    const name = useInput(''); const email = useInput(''); const password = useInput(''); const confirm = useInput('');
    const [error, setError] = useState(''); const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false);
    const { user } = useAuth(); const navigate = useNavigate();
    
    if (user) return <Navigate to="/" replace />;
    async function submit(e) {
        e.preventDefault(); setError(''); setMessage('');
        if (password.value.length < 8) return setError('Password minimal 8 karakter.');
        if (password.value !== confirm.value) return setError('Konfirmasi password tidak sama.');
        setBusy(true); const result = await register({ name: name.value.trim(), email: email.value.trim(), password: password.value }); setBusy(false);
        if (result.error) setError(result.message || 'Pendaftaran gagal. Coba email lain.');
        else { setMessage('Pendaftaran berhasil. Silakan login.'); setTimeout(() => navigate('/login'), 900); }
    }

    return <main className="auth-page">
        <form className="auth-card" onSubmit={submit}>
            <h1>Create account</h1>
            {error && <div className="error-message" role="alert">{error}</div>}{message && <div className="success-message">{message}</div>}
            
            <label>Nama
                <input value={name.value} onChange={name.onChange} autoComplete="name" required />
            </label>
            <label>Email
                <input type="email" value={email.value} onChange={email.onChange} autoComplete="email" required />
            </label>
            <label>Password
                <input type="password" value={password.value} onChange={password.onChange} autoComplete="new-password" minLength="8" required />
            </label>
            <label>Konfirmasi password
                <input type="password" value={confirm.value} onChange={confirm.onChange} autoComplete="new-password" required />
            </label>
            <button className="button button-primary auth-submit" disabled={busy}>{busy ? 'Memproses...' : 'Daftar'}</button>
            <p className="auth-switch">Sudah punya akun? <Link to="/login">Login</Link></p>
        </form>
    </main>;
}