'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import FilterPanel from '@/components/FilterPanel';
import SearchBar from '@/components/SearchBar';
import Legend from '@/components/Legend';
import { FilterState, ProductionData } from '@/types';
import api from '@/services/api';

const MapComponent = dynamic(() => import('@/components/Map'), { ssr: false });

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    sector: 'all',
    region: 'all',
    department: 'all',
    productType: 'all',
  });

  const [productionData, setProductionData] = useState<ProductionData[]>([]);
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState<{
    coordinates: [number, number];
    zoom?: number;
  } | undefined>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const mockData: ProductionData[] = [
          {
            id: '1',
            sector: 'agriculture',
            department: 'Mfoundi',
            region: 'Centre',
            productType: 'Manioc',
            quantity: 15000,
            unit: 'tonnes',
            year: 2024,
          },
          {
            id: '2',
            sector: 'agriculture',
            department: 'Wouri',
            region: 'Littoral',
            productType: 'Plantain',
            quantity: 12000,
            unit: 'tonnes',
            year: 2024,
          },
          {
            id: '3',
            sector: 'elevage',
            department: 'Diamaré',
            region: 'Extrême-Nord',
            productType: 'Bovins',
            quantity: 25000,
            unit: 'têtes',
            year: 2024,
          },
          {
            id: '4',
            sector: 'peche',
            department: 'Wouri',
            region: 'Littoral',
            productType: 'Poissons',
            quantity: 8000,
            unit: 'tonnes',
            year: 2024,
          },
          {
            id: '5',
            sector: 'agriculture',
            department: 'Ménoua',
            region: 'Ouest',
            productType: 'Café',
            quantity: 6000,
            unit: 'tonnes',
            year: 2024,
          },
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
      zoom: 10,
    });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header />

      <div className="flex-1 relative">
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] w-full max-w-md px-4">
          <SearchBar onSelectLocation={handleSearchSelect} />
        </div>

        <FilterPanel
          filters={filters}
          onFilterChange={setFilters}
          isOpen={isFilterPanelOpen}
          onToggle={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
        />

        <div className="w-full h-full">
          {isLoading ? (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
                <p className="text-gray-600 text-lg">Chargement des données...</p>
              </div>
            </div>
          ) : (
            <MapComponent
              filters={filters}
              productionData={productionData}
              selectedLocation={selectedLocation}
            />
          )}
        </div>

        <Legend filters={filters} />
      </div>
    </div>
  );
}