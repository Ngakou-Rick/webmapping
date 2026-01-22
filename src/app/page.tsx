'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import FilterPanel from '@/components/FilterPanel';
import SearchBar from '@/components/SearchBar';
import StatsPanel from '@/components/StatsPanel';
import InfoModal from '@/components/InfoModal';
import { FilterState, ProductionData } from '@/types';
import { AnimatePresence, motion } from 'framer-motion';

const MapComponent = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
        <p className="text-gray-500 font-medium">Initialisation de la carte...</p>
      </div>
    </div>
  )
});

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    sector: 'all',
    region: 'all',
    department: 'all',
    productType: 'all',
  });

  const [productionData, setProductionData] = useState<ProductionData[]>([]);
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(true);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<{
    coordinates: [number, number];
    zoom?: number;
  } | undefined>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        // Simuler un chargement de données enrichies
        // Dans une vraie app, ceci viendrait de l'API (src/services/api.ts)
        const mockData: ProductionData[] = [
          // Littoral
          { id: '1', sector: 'agriculture', department: 'Wouri', region: 'Littoral', productType: 'Cacao', quantity: 120000, unit: 'tonnes', year: 2024, lat: 4.05, lng: 9.70 },
          { id: '2', sector: 'peche', department: 'Wouri', region: 'Littoral', productType: 'Poisson', quantity: 68000, unit: 'tonnes', year: 2024, lat: 4.02, lng: 9.68 },
          // Centre
          { id: '3', sector: 'agriculture', department: 'Mfoundi', region: 'Centre', productType: 'Manioc', quantity: 95000, unit: 'tonnes', year: 2024, lat: 3.87, lng: 11.52 },
          { id: '4', sector: 'elevage', department: 'Lékié', region: 'Centre', productType: 'Volailles', quantity: 42000, unit: 'tonnes', year: 2024, lat: 4.15, lng: 11.45 },
          // Ouest
          { id: '5', sector: 'agriculture', department: 'Bamboutos', region: 'Ouest', productType: 'Maïs', quantity: 110000, unit: 'tonnes', year: 2024, lat: 5.60, lng: 10.25 },
          { id: '6', sector: 'agriculture', department: 'Ménoua', region: 'Ouest', productType: 'Café', quantity: 85000, unit: 'tonnes', year: 2024, lat: 5.45, lng: 10.05 },
          // Nord
          { id: '7', sector: 'agriculture', department: 'Bénoué', region: 'Nord', productType: 'Riz', quantity: 72000, unit: 'tonnes', year: 2024, lat: 9.30, lng: 13.40 },
          { id: '8', sector: 'elevage', department: 'Vina', region: 'Adamaoua', productType: 'Bovins', quantity: 150000, unit: 'têtes', year: 2024, lat: 7.32, lng: 13.58 },
          // Sud
          { id: '9', sector: 'peche', department: 'Océan', region: 'Sud', productType: 'Crevettes', quantity: 35000, unit: 'tonnes', year: 2024, lat: 2.95, lng: 9.90 },
          // Est
          { id: '10', sector: 'agriculture', department: 'Lom-et-Djérem', region: 'Est', productType: 'Cacao', quantity: 82000, unit: 'tonnes', year: 2024, lat: 4.58, lng: 13.68 },
          // Extrême-Nord
          { id: '11', sector: 'agriculture', department: 'Diamaré', region: 'Extrême-Nord', productType: 'Oignons', quantity: 125000, unit: 'tonnes', year: 2024, lat: 10.58, lng: 14.33 },
          // Nord-Ouest
          { id: '12', sector: 'agriculture', department: 'Mezam', region: 'Nord-Ouest', productType: 'Pommes de terre', quantity: 98000, unit: 'tonnes', year: 2024, lat: 5.96, lng: 10.15 },
          // Sud-Ouest
          { id: '13', sector: 'agriculture', department: 'Fako', region: 'Sud-Ouest', productType: 'Bananes', quantity: 210000, unit: 'tonnes', year: 2024, lat: 4.15, lng: 9.24 },
        ];
        setProductionData(mockData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const handleSearchSelect = (location: any) => {
    setSelectedLocation({
      coordinates: location.coordinates,
      zoom: 12,
    });

    // Find nearest production basin
    if (productionData.length > 0) {
      const nearest = productionData.reduce((prev, curr) => {
        const distPrev = Math.sqrt(
          Math.pow((prev.lat || 0) - location.coordinates[0], 2) +
          Math.pow((prev.lng || 0) - location.coordinates[1], 2)
        );
        const distCurr = Math.sqrt(
          Math.pow((curr.lat || 0) - location.coordinates[0], 2) +
          Math.pow((curr.lng || 0) - location.coordinates[1], 2)
        );
        return distCurr < distPrev ? curr : prev;
      });

      if (nearest) {
        setFilters(prev => ({
          ...prev,
          region: nearest.region,
          department: nearest.department
        }));
        // Open stats panel to show data for this basin
        setIsStatsOpen(true);
      }
    }
  };

  const handleRegionClick = (regionName: string) => {
    setFilters(prev => ({
      ...prev,
      region: regionName,
      department: 'all'
    }));
    setIsStatsOpen(true);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden font-sans">
      <Header
        onStatsClick={() => setIsStatsOpen(true)}
        onInfoClick={() => setIsInfoOpen(true)}
      />

      <main className="flex-1 relative flex overflow-hidden">
        {/* Search Bar Overlay */}
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-[1001] w-full max-w-xl px-4 pointer-events-none">
          <div className="pointer-events-auto">
            <SearchBar onSelectLocation={handleSearchSelect} />
          </div>
        </div>

        {/* Sidebar Filter Panel */}
        <FilterPanel
          filters={filters}
          onFilterChange={setFilters}
          isOpen={isFilterPanelOpen}
          onToggle={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
        />

        {/* Map Container */}
        <div className="flex-1 relative h-full">
          <MapComponent
            filters={filters}
            productionData={productionData}
            selectedLocation={selectedLocation}
            onRegionClick={handleRegionClick}
          />
        </div>

        {/* Modals */}
        <AnimatePresence>
          {isStatsOpen && (
            <StatsPanel
              isOpen={isStatsOpen}
              onClose={() => setIsStatsOpen(false)}
              data={productionData.filter(item => {
                if (filters.sector !== 'all' && item.sector !== filters.sector) return false;
                if (filters.region !== 'all' && item.region !== filters.region) return false;
                return true;
              })}
            />
          )}
        </AnimatePresence>

        {isInfoOpen && (
          <InfoModal
            isOpen={isInfoOpen}
            onClose={() => setIsInfoOpen(false)}
          />
        )}
      </main>
    </div>
  );
}
