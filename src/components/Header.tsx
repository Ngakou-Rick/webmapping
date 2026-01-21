import React from 'react';
import { MapPin, BarChart3, Info } from 'lucide-react';

interface HeaderProps {
  onInfoClick?: () => void;
  onStatsClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onInfoClick, onStatsClick }) => {
  return (
    <header className="bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
              <MapPin className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Cartographie des Bassins de Production
              </h1>
              <p className="text-primary-100 text-sm">
                Agriculture • Élevage • Pêche au Cameroun
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onStatsClick}
              className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors backdrop-blur-sm"
            >
              <BarChart3 className="w-5 h-5" />
              <span className="hidden md:inline">Statistiques</span>
            </button>
            <button
              onClick={onInfoClick}
              className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors backdrop-blur-sm"
            >
              <Info className="w-5 h-5" />
              <span className="hidden md:inline">À propos</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;