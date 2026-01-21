import axios from 'axios';
import { API_BASE_URL } from '@/constants';
import { ProductionData, BassinProduction, Region, Department } from '@/types';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  // Régions
  getRegions: async (): Promise<Region[]> => {
    const response = await apiClient.get('/regions');
    return response.data;
  },

  getRegionById: async (id: string): Promise<Region> => {
    const response = await apiClient.get(`/regions/${id}`);
    return response.data;
  },

  // Départements
  getDepartments: async (regionId?: string): Promise<Department[]> => {
    const url = regionId ? `/departments?region=${regionId}` : '/departments';
    const response = await apiClient.get(url);
    return response.data;
  },

  getDepartmentById: async (id: string): Promise<Department> => {
    const response = await apiClient.get(`/departments/${id}`);
    return response.data;
  },

  // Production
  getProduction: async (filters?: {
    sector?: string;
    region?: string;
    department?: string;
  }): Promise<ProductionData[]> => {
    const response = await apiClient.get('/production', { params: filters });
    return response.data;
  },

  getProductionById: async (id: string): Promise<ProductionData> => {
    const response = await apiClient.get(`/production/${id}`);
    return response.data;
  },

  // Bassins
  getBassins: async (sector?: string): Promise<BassinProduction[]> => {
    const url = sector ? `/bassins?sector=${sector}` : '/bassins';
    const response = await apiClient.get(url);
    return response.data;
  },

  getBassinById: async (id: string): Promise<BassinProduction> => {
    const response = await apiClient.get(`/bassins/${id}`);
    return response.data;
  },

  // Statistiques
  getStats: async (filters?: {
    sector?: string;
    region?: string;
  }): Promise<any> => {
    const response = await apiClient.get('/stats', { params: filters });
    return response.data;
  },

  // GeoJSON
  getGeoJSON: async (type: 'regions' | 'departments', id?: string): Promise<any> => {
    const url = id ? `/geojson/${type}/${id}` : `/geojson/${type}`;
    const response = await apiClient.get(url);
    return response.data;
  },
};

export default api;