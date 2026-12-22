import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <section className='not-found'>
            <h1>404</h1>
            <h2>Halaman Tidak Ditemukan</h2>
            <p>Maaf, Halaman yang kamu cari tidak tersedia. </p>

            <Link to="/" className='button button-primary'>
            Kembali ke Halaman Utama
            </Link>
        </section>
    );
}

export default NotFoundPage;