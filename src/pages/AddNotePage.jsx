import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/network-data';
import { useLanguage } from '../contexts/LanguageContext';

export default function AddNotePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { t } = useLanguage();

  async function submit(e) {
    e.preventDefault();
    setError('');

    if (!title.trim() || !body.trim()) {
      return setError(
        t(
          'Judul dan isi catatan wajib diisi.',
          'Title and note content are required.'
        )
      );
    }

    setBusy(true);
    const r = await addNote({ title: title.trim(), body: body.trim() });
    setBusy(false);

    if (r.error) {
      setError(r.message);
    } else {
      navigate('/');
    }
  }

  return (
    <section className="add-note-page">
      <div className="page-header">
        <div>
          <h1>{t('Tambah Catatan', 'Add Note')}</h1>
          <p>{t('Buat catatan baru.', 'Create a new note.')}</p>
        </div>
      </div>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <form className="note-form" onSubmit={submit}>
        <div className="form-group">
          <label htmlFor="title">{t('Judul', 'Title')}</label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength="50"
            placeholder={t('Judul catatan...', 'Note title...')}
            required
          />
          <small>{title.length}/50 characters</small>
        </div>

        <div className="form-group">
          <label htmlFor="body">{t('Isi Catatan', 'Note Content')}</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows="9"
            placeholder={
              t(
                'Tulis isi catatan di sini...',
                'Write your note here...'
              )
            }
            required
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="button button-secondary"
            onClick={() => navigate(-1)}
          >
            {t('Batal', 'Cancel')}
          </button>
          <button
            type="submit"
            className="button button-primary"
            disabled={busy}
          >
            {busy ? t('Menyimpan...', 'Saving...') : t('Simpan Catatan', 'Save Note')}
          </button>
        </div>
      </form>
    </section>
  );
}

// import { useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { addNote, getAllNotes } from '../utils/local-data';

// function AddNotePage({ onRefresh }) {
//     const navigate = useNavigate();
//     const bodyRef = useRef(null);
//     const [title, setTitle] = useState('');
//     const [body, setBody] = useState('');
//     const [successMessage, setSuccessMessage] = useState('');
//     const onTitleChangeHandler = (event) => {setTitle(event.target.value)};
//     const onBodyInputHandler = (event) => {setBody(event.currentTarget.innerHTML)};
//     const onSubmitHandler = (event) => {
//         event.preventDefault();

//         const bodyText = bodyRef.current?.innerText.trim() || '';
//         const body = bodyRef.current?.innerHTML || '';

//         if (!title.trim()) {
//             alert('Note title cannot be empty!');
//             return;
//         }

//         if (!bodyText) {
//             alert('Note content cannot be empty!');
//             return;
//         }

//         addNote({
//             title: title.trim(),
//             body,
//         });

//         setSuccessMessage('Note saved successfully!');

//         setTitle('');
//         if (bodyRef.current) {
//             bodyRef.current.innerHTML = '';
//         }
//         if (onRefresh) onRefresh();

//         setTimeout(() => {
//             setSuccessMessage('');
//             }, 3000);
//         };    

//     //     onRefresh();

//     //     const Notes = getAllNotes();
//     //     const newNote = notes[notes.length - 1];
//     //     navigate(`/notes/${newNote.id}`);
//     // };

//     return (
//         <section className='add-note-page'>
//             <div className='page-header'>
//                 <div>
//                     <h1>Add Note</h1>
//                     <p>Create a new note.</p>
//                 </div>
//             </div>

//             {successMessage && (
//                 <div className="success-message">
//                     ✓ {successMessage}
//                 </div>
//                 )}

//             <form className='note-form' onSubmit={onSubmitHandler}>
//                 <div className='form-group'>
//                     <label htmlFor='title'>
//                         Title
//                     </label>

//                     <input
//                     id="title"
//                     type='text'
//                     value={title}
//                     onChange={onTitleChangeHandler}
//                     maxLength="50"
//                     placeholder='Note Title...'
//                     />
//                     <small>
//                         {title.length}/50 characters
//                     </small>
//                 </div>

//                 <div className='form-group'>
//                     <label htmlFor='body'>
//                         Note Content
//                     </label>

//                     <div
//                     id="body"
//                     ref={bodyRef}
//                     className='editable-body'
//                     contentEditable
//                     suppressContentEditableWarning
//                     data-placeholder="Write your note content here..."
//                     onInput={onBodyInputHandler}
//                     />
//                 </div>

//                 <div className='form-actions'>
//                     <button 
//                     type='button'
//                     className='button button-secondary'
//                     onClick={() => navigate(-1)}
//                     >
//                         Cancel
//                     </button>

//                     <button
//                     type='submit'
//                     className='button button-primary'
//                     >
//                         Save Note
//                     </button>
//                 </div>
//             </form>
//         </section>
//     );
// }

// export default AddNotePage;