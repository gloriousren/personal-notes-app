import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, emptyMessage }) {
    if (notes.length === 0) {
        return (
            <p className='empty-message'>
                {emptyMessage}
            </p>
        );
    }

    return (
        <div className='notes-list'>
            {notes.map((note) => (
                <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                />
            ))}
        </div>
    );
}

export default NotesList;