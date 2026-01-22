'use client';

import React, { useMemo } from 'react';
import { X, TrendingUp, Package, MapPin, PieChart as PieIcon, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { SECTORS } from '@/constants';
import { formatNumber } from '@/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

interface StatsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  data?: any[]; // Allow passing filtered data
}

const StatsPanel: React.FC<StatsPanelProps> = ({ isOpen, onClose, data = [] }) => {
  // Use mock data if no data provided, or aggregate provided data
  const statsData = useMemo(() => {
    if (!data || data.length === 0) return {
      total: 250000,
      byRegion: [
        { name: 'Centre', value: 45000 },
        { name: 'Littoral', value: 38000 },
        { name: 'Ouest', value: 32000 },
        { name: 'Nord', value: 28000 },
        { name: 'Extrême-Nord', value: 25000 },
      ],
      bySector: [
        { name: 'Agriculture', value: 120000, color: '#22c55e' },
        { name: 'Élevage', value: 85000, color: '#f59e0b' },
        { name: 'Pêche', value: 45000, color: '#3b82f6' },
      ]
    };

    const total = data.reduce((acc, curr) => acc + curr.quantity, 0);

    const regionsMap = new Map();
    data.forEach(item => {
      regionsMap.set(item.region, (regionsMap.get(item.region) || 0) + item.quantity);
    });
    const byRegion = Array.from(regionsMap, ([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

    const sectorsMap = new Map();
    data.forEach(item => {
      sectorsMap.set(item.sector, (sectorsMap.get(item.sector) || 0) + item.quantity);
    });
    const bySector = SECTORS.map(s => ({
      name: s.label,
      value: sectorsMap.get(s.value) || 0,
      color: s.color
    })).filter(s => s.value > 0);

    return { total, byRegion, bySector };
  }, [data]);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-md z-[2000] flex items-center justify-end md:p-4"
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-white h-full w-full md:max-w-4xl md:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-700 to-primary-900 text-white px-8 py-6 flex items-center justify-between shadow-lg">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Tableau de Bord</h2>
            <p className="text-primary-100 text-sm opacity-80">Analyse détaillée de la production au Cameroun</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:bg-white/10 rounded-full h-12 w-12"
          >
            <X className="w-8 h-8" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <MetricCard
              label="Production Totale"
              value={formatNumber(statsData.total)}
              unit="Tonnes"
              icon={<Package className="w-6 h-6" />}
              color="bg-blue-500"
            />
            <MetricCard
              label="Régions Actives"
              value={statsData.byRegion.length.toString()}
              unit="Zones"
              icon={<MapPin className="w-6 h-6" />}
              color="bg-green-500"
            />
            <MetricCard
              label="Croissance"
              value="+12.5"
              unit="%"
              icon={<TrendingUp className="w-6 h-6" />}
              color="bg-orange-500"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bar Chart Card */}
            <Card className="rounded-3xl border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-white border-b border-gray-100 px-6 py-4">
                <CardTitle className="text-lg font-bold text-gray-800 flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-primary-600" />
                  <span>Top 5 Régions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={statsData.byRegion} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} />
                    <Tooltip
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      formatter={(value: any) => [formatNumber(value) + ' t', 'Production']}
                    />
                    <Bar dataKey="value" fill="#16a34a" radius={[0, 10, 10, 0]} barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Pie Chart Card */}
            <Card className="rounded-3xl border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-white border-b border-gray-100 px-6 py-4">
                <CardTitle className="text-lg font-bold text-gray-800 flex items-center space-x-2">
                  <PieIcon className="w-5 h-5 text-primary-600" />
                  <span>Secteurs</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statsData.bySector}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {statsData.bySector.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      formatter={(value: any) => formatNumber(value) + ' t'}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 bg-white flex justify-end">
          <Button onClick={onClose} variant="default" className="rounded-xl px-8 h-12">
            Fermer le Panel
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const MetricCard = ({ label, value, unit, icon, color }: any) => (
  <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center space-x-4">
    <div className={`${color} p-4 rounded-2xl text-white shadow-lg shadow-${color.split('-')[1]}-200`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <div className="flex items-baseline space-x-1">
        <span className="text-2xl font-black text-gray-900">{value}</span>
        <span className="text-xs font-bold text-gray-400 uppercase">{unit}</span>
      </div>
    </div>
  </div>
);

export default StatsPanel;
