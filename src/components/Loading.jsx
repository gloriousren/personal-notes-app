export default function Loading({ message = 'Memuat...' }) { return <div className="loading" role="status"><span className="loading-spinner" />{message}</div>; }
