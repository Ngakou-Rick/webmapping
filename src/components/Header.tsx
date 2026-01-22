import React from 'react';
import { MapPin, BarChart3, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onInfoClick?: () => void;
  onStatsClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onInfoClick, onStatsClick }) => {
  return (
    <header className="bg-gradient-to-r from-primary-700 to-primary-800 text-white shadow-lg border-b border-primary-600">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20 shadow-inner">
              <MapPin className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">
                Cameroon <span className="text-green-300">AgroMap</span>
              </h1>
              <p className="text-primary-100 text-xs md:text-sm font-medium opacity-90">
                Cartographie des Bassins de Production • 5GI 2025-2026
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              onClick={onStatsClick}
              className="hidden md:flex items-center space-x-2 text-white hover:bg-white/10 hover:text-white border border-transparent hover:border-white/20 transition-all duration-300"
            >
              <BarChart3 className="w-5 h-5" />
              <span>Statistiques</span>
            </Button>
            <Button
              variant="ghost"
              onClick={onInfoClick}
              className="flex items-center space-x-2 text-white hover:bg-white/10 hover:text-white border border-transparent hover:border-white/20 transition-all duration-300"
            >
              <Info className="w-5 h-5" />
              <span className="hidden md:inline">À propos</span>
            </Button>

            {/* Mobile Stats Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onStatsClick}
              className="md:hidden text-white hover:bg-white/10"
            >
              <BarChart3 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
