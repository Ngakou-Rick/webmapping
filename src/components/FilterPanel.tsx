import React from 'react';
import { Filter, X, RotateCcw } from 'lucide-react';
import { FilterState, ProductionSector } from '@/types';
import { SECTORS, CAMEROON_REGIONS } from '@/constants';
import { getSectorIcon } from '@/utils';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFilterChange,
  isOpen,
  onToggle,
}) => {
  const handleSectorChange = (sector: string) => {
    onFilterChange({ ...filters, sector: sector as ProductionSector | 'all', productType: 'all' });
  };

  const handleRegionChange = (region: string) => {
    onFilterChange({ ...filters, region, department: 'all' });
  };

  const handleReset = () => {
    onFilterChange({
      sector: 'all',
      region: 'all',
      department: 'all',
      productType: 'all',
    });
  };

  return (
    <>
      {/* Toggle Button */}
      <Button
        variant="secondary"
        size="icon"
        onClick={onToggle}
        className={`fixed top-20 left-4 z-[1000] shadow-xl rounded-full transition-all duration-300 ${
          isOpen ? 'translate-x-72' : 'translate-x-0'
        }`}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Filter className="w-5 h-5" />}
      </Button>

      {/* Filter Panel */}
      <aside
        className={`fixed top-20 left-0 z-[999] h-[calc(100vh-5rem)] bg-white/95 backdrop-blur-md shadow-2xl transition-all duration-300 ease-in-out border-r border-gray-100 ${
          isOpen ? 'w-80 opacity-100' : 'w-0 opacity-0 pointer-events-none'
        } overflow-hidden`}
      >
        <div className="w-80 h-full flex flex-col">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-primary-600" />
                <h2 className="text-xl font-bold text-gray-900">Filtres</h2>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="text-primary-600 hover:text-primary-700 hover:bg-primary-50 space-x-1"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Secteur */}
            <section>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 block">
                Secteur d'activité
              </label>
              <div className="grid grid-cols-1 gap-2">
                <Button
                  variant={filters.sector === 'all' ? 'default' : 'outline'}
                  onClick={() => handleSectorChange('all')}
                  className="justify-start h-12"
                >
                  <span className="mr-3">🌍</span>
                  Tous les secteurs
                </Button>
                {SECTORS.map((sector) => (
                  <Button
                    key={sector.value}
                    variant={filters.sector === sector.value ? 'default' : 'outline'}
                    onClick={() => handleSectorChange(sector.value)}
                    className="justify-start h-12"
                  >
                    <span className="mr-3 text-lg">{sector.icon}</span>
                    {sector.label}
                  </Button>
                ))}
              </div>
            </section>

            {/* Région */}
            <section>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 block">
                Région Administrative
              </label>
              <Select value={filters.region} onValueChange={handleRegionChange}>
                <SelectTrigger className="w-full h-12 bg-white">
                  <SelectValue placeholder="Choisir une région" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les régions</SelectItem>
                  {CAMEROON_REGIONS.map((region) => (
                    <SelectItem key={region} value={region}>
                      {region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </section>

            {/* Stats Summary Card */}
            <Card className="bg-primary-50 border-primary-100 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-primary-800">
                  Résumé des filtres
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-primary-700/70">Secteur:</span>
                    <span className="font-bold text-primary-800">
                      {filters.sector === 'all' ? 'Général' : SECTORS.find(s => s.value === filters.sector)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-primary-700/70">Région:</span>
                    <span className="font-bold text-primary-800">
                      {filters.region === 'all' ? 'Cameroun' : filters.region}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </aside>
    </>
  );
};

export default FilterPanel;
