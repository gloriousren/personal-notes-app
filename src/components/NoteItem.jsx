import { Link } from 'react-router-dom';
import parser from 'html-react-parser';
import { showFormattedDate } from '../utils/index';
import { useLanguage } from '../contexts/LanguageContext';

function NoteItem({ note, onDelete, onArchive }) {
    const {t}=useLanguage();
    return <article className="note-item">
        <Link to={`/notes/${note.id}`} 
        className="note-item__link">
            <h3 className="note-item__title">
                {note.title}
            </h3>
            <p className="note-item__date">
                {showFormattedDate(note.createdAt)}
            </p>
            
            <div className="note-item__body">
                {parser(note.body)}
            </div>
            </Link>
            <div className="note-item__actions">
                <button className="button button--delete" onClick={()=>onDelete(note.id)}
                    >{t('Hapus','Delete')}
                </button>
                
                <button className="button button--archive" onClick={()=>onArchive(note.id)}
                    >{note.archived?t('Keluarkan','Unarchive'):t('Arsipkan','Archive')}
                </button>
            </div>
        </article>;
}

export default NoteItem;



// import { Link } from 'react-router-dom';
// import parser from 'html-react-parser';
// import { showFormattedDate } from '../utils/local-data';

// function NoteItem({note, onDelete, onArchive}) {
//     return (
//         <article className='note-item'>
//             <Link to={`/notes/${note.id}`} className='note-item__link'>
//             <h3 className='note-item__title'>
//                 {note.title}
//             </h3>

//             <p className='note-item__date'>
//                 {showFormattedDate(note.createdAt)}
//             </p>

//             <div className='note-item__body'>
//                 {parser(note.body)}
//             </div>
//             </Link>

//             <div className='note-item__actions'>
//                 <button className='button button--delete'
//                 onClick={() => onDelete(note.id)}
//                 > Delete 
//                 </button>

//                 <button className='button button--archive'
//                 onClick={() => onArchive(note.id)}
//                 > 
//                 {note.archived ? 'Unarchive' : 'Archive'}
//                 </button>
//             </div>
//         </article>
//     );
// }

// export default NoteItem;