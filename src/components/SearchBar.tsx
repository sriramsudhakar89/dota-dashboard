import { useState } from 'react';
import { Search } from 'lucide-react';

interface Props {
  onSearch: (id: string) => void;
  loading: boolean;
}

export function SearchBar({ onSearch, loading }: Props) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) onSearch(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div className="search-input-wrapper">
        <Search size={20} className="search-icon" />
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter Steam32 ID or OpenDota profile URL..."
          className="search-input"
          disabled={loading}
        />
      </div>
      <button type="submit" className="search-btn" disabled={loading || !input.trim()}>
        {loading ? 'Loading...' : 'Analyze'}
      </button>
    </form>
  );
}
