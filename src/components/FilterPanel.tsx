import React from 'react';
import { Filter, X } from 'lucide-react';
import { FilterState, ProductionSector } from '@/types';
import { SECTORS, CAMEROON_REGIONS } from '@/constants';
import { getSectorIcon } from '@/utils';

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
  const handleSectorChange = (sector: ProductionSector | 'all') => {
    onFilterChange({ ...filters, sector, productType: 'all' });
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
      <button
        onClick={onToggle}
        className="fixed top-24 left-4 z-[1000] bg-white shadow-lg rounded-lg p-3 hover:bg-gray-50 transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Filter className="w-6 h-6" />}
      </button>

      {/* Filter Panel */}
      <div
        className={`fixed top-24 left-4 z-[999] bg-white rounded-lg shadow-2xl transition-all duration-300 ${
          isOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'
        } w-80 max-h-[calc(100vh-7rem)] overflow-y-auto`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Filtres</h2>
            <button
              onClick={handleReset}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Réinitialiser
            </button>
          </div>

          {/* Secteur */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Secteur de production
            </label>
            <div className="space-y-2">
              <button
                onClick={() => handleSectorChange('all')}
                className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                  filters.sector === 'all'
                    ? 'bg-primary-50 border-2 border-primary-500 text-primary-700'
                    : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                }`}
              >
                <span className="font-medium">Tous les secteurs</span>
              </button>
              {SECTORS.map((sector) => (
                <button
                  key={sector.value}
                  onClick={() => handleSectorChange(sector.value)}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all flex items-center space-x-3 ${
                    filters.sector === sector.value
                      ? 'bg-primary-50 border-2 border-primary-500 text-primary-700'
                      : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                  }`}
                >
                  <span className="text-2xl">{sector.icon}</span>
                  <span className="font-medium">{sector.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Région */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Région
            </label>
            <select
              value={filters.region}
              onChange={(e) => handleRegionChange(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            >
              <option value="all">Toutes les régions</option>
              {CAMEROON_REGIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>

          {/* Active Filters Summary */}
          {(filters.sector !== 'all' || filters.region !== 'all') && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800 font-medium mb-2">
                Filtres actifs :
              </p>
              <div className="flex flex-wrap gap-2">
                {filters.sector !== 'all' && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                    {getSectorIcon(filters.sector as ProductionSector)}{' '}
                    {SECTORS.find((s) => s.value === filters.sector)?.label}
                  </span>
                )}
                {filters.region !== 'all' && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                    📍 {filters.region}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default FilterPanel;