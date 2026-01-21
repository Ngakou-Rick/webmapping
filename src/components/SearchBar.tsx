import React, { useState, useEffect } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import { debounce } from '@/utils';

interface SearchResult {
  id: string;
  name: string;
  type: 'region' | 'department' | 'commune';
  coordinates: [number, number];
}

interface SearchBarProps {
  onSelectLocation: (location: SearchResult) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSelectLocation }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const searchLocations = async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      // Simuler une recherche (à remplacer par un vrai appel API)
      const mockResults: SearchResult[] = [
        { id: '1', name: 'Yaoundé', type: 'commune', coordinates: [3.8667, 11.5167] },
        { id: '2', name: 'Douala', type: 'commune', coordinates: [4.0511, 9.7679] },
        { id: '3', name: 'Centre', type: 'region', coordinates: [4.5, 12.5] },
      ].filter((r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      setResults(mockResults);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const debouncedSearch = debounce(searchLocations, 300);

  useEffect(() => {
    debouncedSearch(query);
  }, [query]);

  const handleSelect = (result: SearchResult) => {
    onSelectLocation(result);
    setQuery(result.name);
    setIsOpen(false);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Rechercher une région, département ou commune..."
          className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-xl border border-gray-200 max-h-80 overflow-y-auto z-50">
          {results.map((result) => (
            <button
              key={result.id}
              onClick={() => handleSelect(result)}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center space-x-3 transition-colors"
            >
              <MapPin className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium text-gray-800">{result.name}</p>
                <p className="text-sm text-gray-500 capitalize">{result.type}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {isLoading && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-xl border border-gray-200 p-4 text-center text-gray-500">
          Recherche en cours...
        </div>
      )}
    </div>
  );
};

export default SearchBar;