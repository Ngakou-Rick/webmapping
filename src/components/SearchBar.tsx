import React, { useState, useEffect, useCallback } from 'react';
import { Search, MapPin, X, Loader2 } from 'lucide-react';
import { debounce } from '@/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchResult {
  id: string;
  name: string;
  type: string;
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
    if (searchQuery.length < 3) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      // Utilisation de l'API Nominatim (OpenStreetMap) pour un vrai géocodage au Cameroun
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery + ', Cameroon'
        )}&limit=5`
      );
      const data = await response.json();

      const mappedResults: SearchResult[] = data.map((item: any) => ({
        id: item.place_id.toString(),
        name: item.display_name.split(',')[0],
        type: item.type || 'Lieu',
        coordinates: [parseFloat(item.lat), parseFloat(item.lon)] as [number, number],
      }));

      setResults(mappedResults);
    } catch (error) {
      console.error('Search error:', error);
      // Fallback sur des données locales en cas d'erreur API
      const mockResults: SearchResult[] = [
        { id: '1', name: 'Yaoundé', type: 'Capitale', coordinates: [3.8667, 11.5167] as [number, number] },
        { id: '2', name: 'Douala', type: 'Ville', coordinates: [4.0511, 9.7679] as [number, number] },
        { id: '3', name: 'Bafoussam', type: 'Ville', coordinates: [5.4667, 10.0667] as [number, number] },
      ].filter((r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setResults(mockResults);
    } finally {
      setIsLoading(false);
    }
  };

  const debouncedSearch = useCallback(
    debounce((q: string) => searchLocations(q), 500),
    []
  );

  useEffect(() => {
    if (query) {
      debouncedSearch(query);
    } else {
      setResults([]);
    }
  }, [query, debouncedSearch]);

  const handleSelect = (result: SearchResult) => {
    onSelectLocation(result);
    setQuery(result.name);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full group">
      <div className="relative flex items-center">
        <div className="absolute left-4 text-gray-400 group-focus-within:text-primary-500 transition-colors">
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Search className="w-5 h-5" />
          )}
        </div>
        <Input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Rechercher une ville, un département..."
          className="pl-12 pr-12 h-14 bg-white/90 backdrop-blur-md border-2 border-white shadow-xl rounded-2xl focus-visible:ring-primary-500 focus-visible:border-transparent transition-all text-lg"
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setQuery('');
              setResults([]);
            }}
            className="absolute right-2 text-gray-400 hover:text-gray-600 rounded-xl"
          >
            <X className="w-5 h-5" />
          </Button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-3 w-full bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 max-h-80 overflow-y-auto z-[1001] animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2">
            {results.map((result) => (
              <button
                key={result.id}
                onClick={() => handleSelect(result)}
                className="w-full px-4 py-3 text-left hover:bg-primary-50 rounded-xl flex items-center space-x-3 transition-all group/item"
              >
                <div className="bg-primary-100 p-2 rounded-lg group-hover/item:bg-primary-200 transition-colors">
                  <MapPin className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 group-hover/item:text-primary-700 transition-colors">
                    {result.name}
                  </p>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                    {result.type}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
