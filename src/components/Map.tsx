'use client';

import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FilterState, ProductionData } from '@/types';
import { CAMEROON_CENTER, DEFAULT_ZOOM } from '@/constants';
import { getSectorColor } from '@/utils';


interface MapProps {
  filters: FilterState;
  productionData: ProductionData[];
  onRegionClick?: (regionId: string) => void;
  selectedLocation?: { coordinates: [number, number]; zoom?: number };
}

const MapComponent: React.FC<MapProps> = ({ 
  filters, 
  productionData, 
  onRegionClick,
  selectedLocation 
}) => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Fix for default marker icons in Leaflet, ensuring it runs only once
    if (!(L.Icon.Default.prototype as any)._iconUrl) {
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      });
    }

    const map = L.map(mapContainerRef.current, {
      center: CAMEROON_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;
    markersRef.current = L.layerGroup().addTo(map);
    setIsLoaded(true);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update markers based on filters and data
  useEffect(() => {
    if (!mapRef.current || !markersRef.current || !isLoaded) return;

    markersRef.current.clearLayers();

    // Filter data based on current filters
    const filteredData = productionData.filter((item) => {
      if (filters.sector !== 'all' && item.sector !== filters.sector) return false;
      if (filters.region !== 'all' && item.region !== filters.region) return false;
      if (filters.department !== 'all' && item.department !== filters.department) return false;
      return true;
    });

    // Group data by location
    const locationMap = new Map<string, ProductionData[]>();
    filteredData.forEach((item) => {
      const key = `${item.region}-${item.department}`;
      if (!locationMap.has(key)) {
        locationMap.set(key, []);
      }
      locationMap.get(key)!.push(item);
    });

    // Create markers for each location
    locationMap.forEach((items: ProductionData[], key: string) => {
      const [region, department] = key.split('-');
      // Mock coordinates - à remplacer par de vraies coordonnées
      const lat = CAMEROON_CENTER[0] + (Math.random() - 0.5) * 4;
      const lng = CAMEROON_CENTER[1] + (Math.random() - 0.5) * 8;

      const totalProduction = items.reduce((sum: number, item: ProductionData) => sum + item.quantity, 0);
      const color = items.length > 0 ? getSectorColor(items[0].sector) : '#6b7280';

      const circleMarker = L.circleMarker([lat, lng], {
        radius: Math.min(Math.max(totalProduction / 1000, 5), 30),
        fillColor: color,
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.7,
      });

      // Create popup content
      const popupContent = `
        <div class="p-2">
          <h3 class="font-bold text-lg mb-2">${department}</h3>
          <p class="text-sm text-gray-600 mb-2">${region}</p>
          <div class="space-y-1">
            ${items.map((item: ProductionData) => `
              <div class="text-sm">
                <span class="font-medium">${item.productType}:</span>
                <span class="text-gray-700"> ${item.quantity.toLocaleString()} ${item.unit}</span>
              </div>
            `).join('')}
          </div>
          <div class="mt-2 pt-2 border-t">
            <p class="text-xs font-semibold">Total: ${totalProduction.toLocaleString()} tonnes</p>
          </div>
        </div>
      `;

      circleMarker.bindPopup(popupContent);
      
      circleMarker.on('click', () => {
        if (onRegionClick) {
          onRegionClick(region);
        }
      });

      markersRef.current!.addLayer(circleMarker);
    });
  }, [filters, productionData, isLoaded, onRegionClick]);

  // Handle selected location
  useEffect(() => {
    if (!mapRef.current || !selectedLocation) return;

    mapRef.current.flyTo(
      selectedLocation.coordinates, 
      selectedLocation.zoom || 10,
      { duration: 1.5 }
    );
  }, [selectedLocation]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="w-full h-full" />
      
      {/* Loading overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement de la carte...</p>
          </div>
        </div>
      )}

      {/* Map controls */}
      <div className="absolute top-4 right-4 z-[999] bg-white rounded-lg shadow-lg p-2 space-y-2">
        <button
          onClick={() => mapRef.current?.zoomIn()}
          className="block w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded transition-colors"
          title="Zoom avant"
        >
          +
        </button>
        <button
          onClick={() => mapRef.current?.zoomOut()}
          className="block w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded transition-colors"
          title="Zoom arrière"
        >
          −
        </button>
        <button
          onClick={() => mapRef.current?.setView(CAMEROON_CENTER, DEFAULT_ZOOM)}
          className="block w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded transition-colors text-xs"
          title="Recentrer"
        >
          ⌂
        </button>
      </div>
    </div>
  );
};

export default MapComponent;