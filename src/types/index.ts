export type ProductionSector = 'agriculture' | 'elevage' | 'peche';

export interface Region {
  id: string;
  name: string;
  coordinates: [number, number];
  departments: string[];
}

export interface Department {
  id: string;
  name: string;
  regionId: string;
  coordinates: [number, number];
  communes?: string[];
}

export interface ProductionData {
  id: string;
  sector: ProductionSector;
  department: string;
  region: string;
  productType: string;
  quantity: number;
  unit: string;
  year: number;
  value?: number;
  lat?: number;
  lng?: number;
}

export interface BassinProduction {
  id: string;
  name: string;
  sector: ProductionSector;
  regions: string[];
  departments: string[];
  coordinates: [number, number][];
  mainProducts: string[];
  totalProduction: number;
  description?: string;
}

export interface FilterState {
  sector: ProductionSector | 'all';
  region: string | 'all';
  department: string | 'all';
  productType: string | 'all';
}

export interface MapLayer {
  id: string;
  name: string;
  type: 'polygon' | 'marker' | 'heatmap';
  visible: boolean;
  data: any;
}