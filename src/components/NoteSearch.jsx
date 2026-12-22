import { useSearchParams } from 'react-router-dom';

function NoteSearch() {
    const [searchParams, setSearchParams] = useSearchParams();
    const keyword = searchParams.get('keyword') || '';
    const onSearchHandler = (event) => { const value = event.target.value;
    if (value.trim()) {
        setSearchParams({
            keyword: value,
        });
    } else {
        setSearchParams({});
    }
};

return (
    <input
        type="text"
        className="search-input"
        placeholder="Search notes by title..."
        value={keyword}
        onChange={onSearchHandler}
    />
);
}

export default NoteSearch;