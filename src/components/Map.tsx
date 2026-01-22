'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import { FilterState, ProductionData } from '@/types';
import { CAMEROON_CENTER, DEFAULT_ZOOM, SECTORS } from '@/constants';
import { getSectorColor } from '@/utils';
import { Layers, Map as MapIcon, Database, Zap } from 'lucide-react';

interface MapProps {
  filters: FilterState;
  productionData: ProductionData[];
  onRegionClick?: (regionId: string) => void;
  selectedLocation?: { coordinates: [number, number]; zoom?: number };
}

type MapMode = 'points' | 'clusters' | 'heatmap';

const MapComponent: React.FC<MapProps> = ({ 
  filters, 
  productionData, 
  onRegionClick,
  selectedLocation 
}) => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mapMode, setMapMode] = useState<MapMode>('points');

  // Layer groups
  const layersRef = useRef<{
    points: L.LayerGroup;
    clusters: L.MarkerClusterGroup | null;
    heatmap: L.Layer | null;
    geoJson: L.GeoJSON | null;
  } | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Fix for default marker icons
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
      zoomControl: false, // Moved to custom position
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    mapRef.current = map;

    // Initialize layers
    layersRef.current = {
      points: L.layerGroup().addTo(map),
      clusters: null,
      heatmap: null,
      geoJson: null
    };

    // Load GeoJSON regions
    const loadGeoJson = async () => {
      try {
        const regionsData = await import('@/constants/regions.json');
        if (mapRef.current && layersRef.current) {
          const geoJsonLayer = L.geoJSON(regionsData.default as any, {
            style: {
              color: '#10b981',
              weight: 1,
              fillOpacity: 0.05,
              fillColor: '#10b981'
            },
            onEachFeature: (feature, layer) => {
              layer.on({
                mouseover: (e) => {
                  const l = e.target;
                  l.setStyle({
                    fillOpacity: 0.2,
                    weight: 2
                  });
                },
                mouseout: (e) => {
                  const l = e.target;
                  l.setStyle({
                    fillOpacity: 0.05,
                    weight: 1
                  });
                },
                click: (e) => {
                  if (onRegionClick && feature.properties?.name) {
                    onRegionClick(feature.properties.name);
                    L.DomEvent.stopPropagation(e);
                  }
                }
              });
            }
          }).addTo(map);
          layersRef.current.geoJson = geoJsonLayer;
        }
      } catch (error) {
        console.error('Error loading regions GeoJSON:', error);
      }
    };
    loadGeoJson();

    setIsLoaded(true);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Load plugins dynamically
  const [pluginsLoaded, setPluginsLoaded] = useState(false);
  useEffect(() => {
    const loadPlugins = async () => {
      if (typeof window === 'undefined') return;

      try {
        // Use require or dynamic import for client-side plugins
        require('leaflet.markercluster');
        require('leaflet.heat');
        setPluginsLoaded(true);
      } catch (error) {
        console.error('Error loading Leaflet plugins:', error);
      }
    };
    loadPlugins();
  }, []);

  const updateMap = useCallback(async () => {
    if (!mapRef.current || !layersRef.current || !isLoaded) return;

    const { points, clusters, heatmap } = layersRef.current;

    // Clear everything
    points.clearLayers();
    if (clusters && mapRef.current.hasLayer(clusters)) mapRef.current.removeLayer(clusters);
    if (heatmap && mapRef.current.hasLayer(heatmap)) mapRef.current.removeLayer(heatmap);

    // Filter data
    const filteredData = productionData.filter((item) => {
      if (filters.sector !== 'all' && item.sector !== filters.sector) return false;
      if (filters.region !== 'all' && item.region !== filters.region) return false;
      return true;
    });

    if (mapMode === 'points') {
      // Points Mode
      filteredData.forEach((item) => {
        // Random coords for mock data if needed, but productionData has none in types
        // Let's use region-based coords as fallback
        const lat = (item as any).lat || CAMEROON_CENTER[0] + (Math.random() - 0.5) * 4;
        const lng = (item as any).lng || CAMEROON_CENTER[1] + (Math.random() - 0.5) * 8;

        const color = getSectorColor(item.sector);
        const circle = L.circleMarker([lat, lng], {
          radius: Math.min(Math.max(item.quantity / 5000, 8), 25),
          fillColor: color,
          color: '#fff',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8,
        });

        circle.bindPopup(`
          <div class="p-3">
            <h3 class="font-bold text-gray-900 border-b pb-1 mb-2">${item.productType}</h3>
            <p class="text-xs text-gray-500 mb-1">📍 ${item.department}, ${item.region}</p>
            <p class="text-sm font-semibold text-primary-700">${item.quantity.toLocaleString()} ${item.unit}</p>
          </div>
        `);

        circle.on('click', () => {
          if (onRegionClick) onRegionClick(item.region);
        });

        points.addLayer(circle);
      });
    } else if (mapMode === 'clusters' && pluginsLoaded) {
      // Clusters Mode
      const markerClusterGroup = L.markerClusterGroup({
        showCoverageOnHover: false,
        spiderfyOnMaxZoom: true,
      });

      filteredData.forEach((item) => {
        const lat = (item as any).lat || CAMEROON_CENTER[0] + (Math.random() - 0.5) * 4;
        const lng = (item as any).lng || CAMEROON_CENTER[1] + (Math.random() - 0.5) * 8;

        const marker = L.marker([lat, lng]);
        marker.bindPopup(`<b>${item.productType}</b><br>${item.region}`);

        marker.on('click', () => {
          if (onRegionClick) onRegionClick(item.region);
        });

        markerClusterGroup.addLayer(marker);
      });

      layersRef.current.clusters = markerClusterGroup;
      mapRef.current.addLayer(markerClusterGroup);
    } else if (mapMode === 'heatmap' && pluginsLoaded) {
      // Heatmap Mode
      const heatData: [number, number, number][] = filteredData.map((item) => [
        (item as any).lat || CAMEROON_CENTER[0] + (Math.random() - 0.5) * 4,
        (item as any).lng || CAMEROON_CENTER[1] + (Math.random() - 0.5) * 8,
        item.quantity / 10000 // intensity
      ]);

      const heatLayer = L.heatLayer(heatData, {
        radius: 25,
        blur: 15,
        max: 1.0,
        gradient: { 0.4: 'blue', 0.65: 'lime', 1: 'red' }
      });

      layersRef.current.heatmap = heatLayer;
      mapRef.current.addLayer(heatLayer);
    }
  }, [filters, productionData, isLoaded, mapMode, pluginsLoaded]);

  useEffect(() => {
    updateMap();
  }, [updateMap]);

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
      
      {/* Map Mode Selector */}
      <div className="absolute top-4 right-4 z-[999] flex flex-col space-y-2">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-1.5 border border-white flex flex-col space-y-1">
          <button
            onClick={() => setMapMode('points')}
            className={`p-3 rounded-xl transition-all duration-200 flex items-center space-x-2 ${
              mapMode === 'points' ? 'bg-primary-600 text-white shadow-lg' : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Points de production"
          >
            <Database className="w-5 h-5" />
            {mapMode === 'points' && <span className="text-xs font-bold px-1">Points</span>}
          </button>
          <button
            onClick={() => setMapMode('clusters')}
            className={`p-3 rounded-xl transition-all duration-200 flex items-center space-x-2 ${
              mapMode === 'clusters' ? 'bg-primary-600 text-white shadow-lg' : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Clusters de production"
          >
            <Layers className="w-5 h-5" />
            {mapMode === 'clusters' && <span className="text-xs font-bold px-1">Clusters</span>}
          </button>
          <button
            onClick={() => setMapMode('heatmap')}
            className={`p-3 rounded-xl transition-all duration-200 flex items-center space-x-2 ${
              mapMode === 'heatmap' ? 'bg-primary-600 text-white shadow-lg' : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Carte de chaleur"
          >
            <Zap className="w-5 h-5" />
            {mapMode === 'heatmap' && <span className="text-xs font-bold px-1">Heatmap</span>}
          </button>
        </div>

        {/* Recenter Button */}
        <button
          onClick={() => mapRef.current?.setView(CAMEROON_CENTER, DEFAULT_ZOOM)}
          className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-white text-gray-600 hover:text-primary-600 transition-colors flex items-center justify-center"
          title="Recentrer"
        >
          <MapIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Legend overlay in Map (Minimal) */}
      <div className="absolute bottom-6 left-6 z-[999] bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-4 border border-white hidden md:block">
        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Légende Secteurs</h4>
        <div className="space-y-2">
          {SECTORS.map(s => (
            <div key={s.value} className="flex items-center space-x-3">
              <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: s.color }} />
              <span className="text-sm font-medium text-gray-700">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapComponent;
