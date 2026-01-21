import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FilterState } from '@/types';
import { SECTORS } from '@/constants';
import { getSectorColor, getSectorIcon } from '@/utils';

interface LegendProps {
  filters: FilterState;
}

const Legend: React.FC<LegendProps> = ({ filters }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const activeSector = filters.sector !== 'all' 
    ? SECTORS.find(s => s.value === filters.sector)
    : null;

  return (
    <div className="fixed bottom-6 right-6 z-[999] bg-white rounded-lg shadow-2xl overflow-hidden max-w-sm">
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="w-full px-4 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white flex items-center justify-between hover:from-primary-700 hover:to-primary-800 transition-all"
      >
        <span className="font-semibold">Légende</span>
        {isCollapsed ? (
          <ChevronUp className="w-5 h-5" />
        ) : (
          <ChevronDown className="w-5 h-5" />
        )}
      </button>

      {!isCollapsed && (
        <div className="p-4">
          {filters.sector === 'all' ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-600 mb-3">
                Secteurs de production
              </p>
              {SECTORS.map((sector) => (
                <div key={sector.value} className="flex items-center space-x-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: sector.color }}
                  />
                  <span className="text-2xl">{sector.icon}</span>
                  <span className="text-sm font-medium text-gray-700">
                    {sector.label}
                  </span>
                </div>
              ))}
            </div>
          ) : activeSector ? (
            <div className="space-y-3">
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-3xl">{activeSector.icon}</span>
                <div>
                  <p className="font-semibold text-gray-800">
                    {activeSector.label}
                  </p>
                  <p className="text-xs text-gray-500">Intensité de production</p>
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { label: 'Très élevée', color: '#15803d' },
                  { label: 'Élevée', color: '#22c55e' },
                  { label: 'Moyenne', color: '#86efac' },
                  { label: 'Faible', color: '#dcfce7' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center space-x-3">
                    <div
                      className="w-6 h-4 rounded"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-gray-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Additional Info */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              Cliquez sur une zone pour voir les détails de production
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Legend;