'use client';

import React from 'react';
import { X, TrendingUp, Package, MapPin } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { SECTORS } from '@/constants';
import { formatNumber } from '@/utils';

interface StatsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ isOpen, onClose }) => {
  // Mock data - à remplacer par de vraies données de l'API
  const productionByRegion = [
    { name: 'Centre', value: 45000 },
    { name: 'Littoral', value: 38000 },
    { name: 'Ouest', value: 32000 },
    { name: 'Nord', value: 28000 },
    { name: 'Extrême-Nord', value: 25000 },
  ];

  const productionBySector = [
    { name: 'Agriculture', value: 120000, color: '#22c55e' },
    { name: 'Élevage', value: 85000, color: '#f59e0b' },
    { name: 'Pêche', value: 45000, color: '#3b82f6' },
  ];

  const stats = [
    { label: 'Production totale', value: '250K', unit: 'tonnes', icon: Package },
    { label: 'Régions productrices', value: '10', unit: 'régions', icon: MapPin },
    { label: 'Croissance annuelle', value: '+12%', unit: '2024', icon: TrendingUp },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1100] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold">Statistiques de Production</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-6 border border-primary-200"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-primary-700">
                        {stat.value}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{stat.unit}</p>
                    </div>
                    <div className="bg-primary-200 p-3 rounded-lg">
                      <Icon className="w-6 h-6 text-primary-700" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bar Chart */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Production par Région (tonnes)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={productionByRegion}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip
                    formatter={(value: any) => formatNumber(value) + ' tonnes'}
                  />
                  <Bar dataKey="value" fill="#22c55e" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Répartition par Secteur
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={productionBySector}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} (${(percent * 100).toFixed(0)}%)`
                    }
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {productionBySector.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: any) => formatNumber(value) + ' tonnes'} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sector Details */}
          <div className="mt-6 bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Détails par Secteur
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SECTORS.map((sector) => (
                <div
                  key={sector.value}
                  className="bg-white rounded-lg p-4 border-l-4"
                  style={{ borderLeftColor: sector.color }}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-3xl">{sector.icon}</span>
                    <h4 className="font-semibold text-gray-800">{sector.label}</h4>
                  </div>
                  <p className="text-2xl font-bold" style={{ color: sector.color }}>
                    {formatNumber(productionBySector.find(p => p.name === sector.label)?.value || 0)}
                  </p>
                  <p className="text-sm text-gray-500">tonnes produites</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;