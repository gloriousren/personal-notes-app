import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../utils/network-data';
import NotesList from '../components/NotesList';
import NoteSearch from '../components/NoteSearch';
import Loading from '../components/Loading';
import { useLanguage } from '../contexts/LanguageContext';

export default function ArchivePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [params] = useSearchParams();
  const keyword = (params.get('keyword') || '').toLowerCase();
  const { t } = useLanguage();

    async function load() {
      setLoading(true);
      setError('');

      try {
        const r = await getArchivedNotes();

        if (r.error) {
          setError(r.message || 'Gagal mengambil catatan arsip');
        } else {
          setNotes(Array.isArray(r.data) ? r.data : []);
        }
      } catch (error) {
        setError(error.message || 'Terjadi kesalahan saat mengambil catatan arsip');
      } finally {
        setLoading(false);
      }
    }

  useEffect(() => {
    load();
  }, []);

  async function remove(id) {
    if (!window.confirm(t('Hapus catatan ini?', 'Delete this note?'))) return;

    const r = await deleteNote(id);
    if (r.error) {
      alert(r.message);
    } else {
      load();
    }
  }

  
async function unarchive(id) {
  if (!window.confirm(t(
    'Keluarkan catatan dari arsip?',
    'Unarchive this note?'
  ))) {
    return;
  }

  const r = await unarchiveNote(id);

  if (r.error) {
    alert(r.message || 'Gagal mengeluarkan catatan dari arsip');
  } else {
    await load();
  }
}

  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(keyword)
  );

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>{t('Catatan Arsip', 'Archived Notes')}</h1>
          <p>{t('Daftar catatan yang telah diarsipkan.', 'A list of your archived notes.')}</p>
        </div>
      </div>

      <NoteSearch />

      {loading ? (
        <Loading />
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : (
        <NotesList
          notes={filtered}
          onDelete={remove}
          onArchive={unarchive}
          emptyMessage={
            keyword
              ? t('Catatan arsip tidak ditemukan', 'No matching archived notes')
              : t('Arsip masih kosong', 'Archive is empty')
          }
        />
      )}
    </section>
  );
}