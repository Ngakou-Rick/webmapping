import { ProductionSector } from '@/types';

export const CAMEROON_CENTER: [number, number] = [7.3697, 12.3547];
export const DEFAULT_ZOOM = 7;

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const SECTORS: { value: ProductionSector; label: string; color: string; icon: string }[] = [
  { value: 'agriculture', label: 'Agriculture', color: '#22c55e', icon: '🌾' },
  { value: 'elevage', label: 'Élevage', color: '#f59e0b', icon: '🐄' },
  { value: 'peche', label: 'Pêche', color: '#3b82f6', icon: '🐟' },
];

export const CAMEROON_REGIONS = [
  'Adamaoua', 'Centre', 'Est', 'Extrême-Nord', 'Littoral',
  'Nord', 'Nord-Ouest', 'Ouest', 'Sud', 'Sud-Ouest'
];

export const AGRICULTURE_PRODUCTS = [
  'Cacao', 'Café', 'Coton', 'Maïs', 'Manioc', 'Plantain',
  'Riz', 'Arachide', 'Sorgho', 'Mil', 'Haricot', 'Igname'
];

export const ELEVAGE_TYPES = [
  'Bovins', 'Ovins', 'Caprins', 'Porcins', 'Volailles', 'Lapins'
];

export const PECHE_ZONES = [
  'Pêche maritime', 'Pêche continentale', 'Aquaculture'
];

export const MAP_STYLES = {
  default: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  terrain: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
};