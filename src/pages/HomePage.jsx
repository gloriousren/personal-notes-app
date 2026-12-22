import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getActiveNotes, deleteNote, archiveNote } from '../utils/network-data';
import NotesList from '../components/NotesList';
import NoteSearch from '../components/NoteSearch';
import Loading from '../components/Loading';
import { useLanguage } from '../contexts/LanguageContext';

export default function HomePage() {
    const [notes,setNotes]=useState([]); 
    const [loading,setLoading]=useState(true); 
    const [error,setError]=useState('');
    const [params]=useSearchParams(); 
    const keyword=(params.get('keyword')||'').toLowerCase(); 
    const {t}=useLanguage();
    
        async function load() {
            setLoading(true);
            setError('');

            try {
                const r = await getActiveNotes();

                console.log('Hasil getActiveNotes:', r);

                if (r.error) {
                    setError(r.message || 'Gagal mengambil catatan');
                } else {
                    setNotes(Array.isArray(r.data) ? r.data : []);
                }
            } catch (error) {
                console.error('Error mengambil catatan:', error);
                setError(error.message || 'Gagal mengambil catatan');
            } finally {
                setLoading(false);
            }
        }  
        
        useEffect(() => {
            load();
        }, []);

        async function remove(id){
            if(!window.confirm(t(
                'Hapus catatan ini?','Delete this note?')
            ))
            return
            const r=await deleteNote(id)
            if(r.error)alert(r.message)
                else load()
            }
            
        async function archive(id){
            if(!window.confirm(t(
                'Arsipkan catatan ini?','Archive this note?')
            ))
            
            return
            const r=await archiveNote(id)
            if(r.error)alert(r.message)
                else load()
            }
            
            const filtered=notes.filter(n=>n.title.toLowerCase().includes(keyword));
            return <section>
                <div className="page-header"><div>
                    <h1>{t('Semua Catatan','All Notes')}</h1>
                    <p>
                        {t('Kelola dan lihat catatanmu.','Manage and view your current notes.')}
                    </p>
                    </div>
                    
                    <Link to="/notes/new" className="button button-primary">
                    + {t('Tambah Catatan','Add Note')}
                    </Link>
                </div>
                
                <NoteSearch />{loading?<Loading />:error?
                <p className="error-message">{error}</p>
                :<NotesList 
                notes={filtered} 
                onDelete={remove} 
                onArchive={archive} 
                emptyMessage={keyword?t('Catatan tidak ditemukan','No matching notes')
                    :t('Belum ada catatan. Tambahkan catatan pertamamu!','No notes yet. Add your first note!')} 
                    />}
                </section>;
}


// import { Link, useSearchParams } from 'react-router-dom';
// import { getActiveNotes, deleteNote, archiveNote } from '../utils/local-data';
// import NotesList from '../components/NotesList';
// import NoteSearch from '../components/NoteSearch';

// function HomePage({ onRefresh }) {
//     const [searchParams] = useSearchParams();
//     const keyword = searchParams.get('keyword') || '';

//     const notes = getActiveNotes();
//     const filteredNotes = notes.filter((note) => note.title.toLowerCase().includes(keyword.toLowerCase()));
//     const onDeleteHandler = (id) => {
//         const confirmation = window.confirm('Are you sure you want to delete this note?');
//         if (!confirmation) {
//             return;
//         }
//         deleteNote(id);
//         onRefresh();
//     };
//     const onArchiveHandler = (id) => {
//         const confirmation = window.confirm('Are you sure you want to archive this note?');
//         if (!confirmation) {
//             return;
//         }
//         archiveNote(id);
//         onRefresh();
//     };

//     return (
//         <section>
//             <div className='page-header'>
//                 <div>
//                     <h1>All Notes</h1>
//                     <p>Manage and view your current notes.</p>
//                 </div>

//                 <Link to="/notes/new" className='button button-primary'>
//                 + Add Note
//                 </Link>
//             </div>

//             <NoteSearch />

//             <NotesList
//             notes={filteredNotes}
//             onDelete={onDeleteHandler}
//             onArchive={onArchiveHandler}
//             emptyMessage={keyword 
//                 ? 'Catatan dengan judul tersebut tidak ditemukan'
//                 : 'Tidak ada catatan'
//             }
//             />
//         </section>
//     );
// }

// export default HomePage;