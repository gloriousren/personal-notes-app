import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import parser from 'html-react-parser';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import { showFormattedDate } from '../utils/index';
import Loading from '../components/Loading';
import { useLanguage } from '../contexts/LanguageContext';

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { t } = useLanguage();

  
async function load() {
  setLoading(true);
  setError('');

  try {
    const r = await getNote(id);

    if (r.error) {
      setError(r.message || 'Gagal mengambil detail catatan');
      setNote(null);
    } else {
      const noteData = r.data?.note ?? r.data;

      setNote(noteData);
    }
  } catch (error) {
    setError(error.message || 'Terjadi kesalahan saat mengambil detail catatan');
    setNote(null);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    load();
  }, [id]);

  async function remove() {
    if (!window.confirm(t('Hapus catatan ini?', 'Delete this note?'))) return;

    const r = await deleteNote(id);
    if (r.error) {
      alert(r.message);
    } else {
      navigate('/');
    }
  }

  
  async function toggleArchive() {
    if (!note) return;

    const r = note.archived
      ? await unarchiveNote(id)
      : await archiveNote(id);

    if (r.error) {
      alert(r.message || 'Gagal mengubah status arsip catatan');
    } else {
      await load();
    }
  }

  if (loading) return <Loading />;

  if (error || !note) {
    return (
      <section className="not-found">
        <h1>{t('Catatan tidak ditemukan', 'Note not found')}</h1>
        <p>{error || t('Catatan ini tidak tersedia.', 'This note is unavailable.')}</p>
        <Link to="/" className="button button-primary">
          {t('Kembali', 'Go back')}
        </Link>
      </section>
    );
  }

  return (
    <article className="detail-page">
      <div className="detail-header">
        <div>
          <h1>{note.title}</h1>
          <p className="detail-date">
            {t('Dibuat pada', 'Created on')} {showFormattedDate(note.createdAt)}
          </p>
        </div>
      </div>

      <div className="detail-body">{parser(note.body)}</div>

      <div className="detail-actions">
        <button className="button button--back" onClick={() => navigate(-1)}>
          ← {t('Kembali', 'Back')}
        </button>

        <div className="right-actions">
          <button className="button button--delete" onClick={remove}>
            {t('Hapus', 'Delete')}
          </button>
          <button className="button button--archive" onClick={toggleArchive}>
            {note.archived ? t('Keluarkan dari Arsip', 'Unarchive') : t('Arsipkan', 'Archive')}
          </button>
        </div>
      </div>
    </article>
  );
}