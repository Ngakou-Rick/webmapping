'use client';

import React from 'react';
import { X, Info, ExternalLink, Github, Award, Users, Database, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[2000] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col scale-in-center">
        {/* Header with Background */}
        <div className="relative h-40 bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-400 rounded-full translate-x-32 translate-y-32 blur-3xl"></div>
          </div>
          <div className="relative text-center text-white px-6">
            <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl inline-block mb-3 border border-white/30">
              <Info className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">À propos du Projet</h2>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto">
          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center space-x-2">
                <Award className="w-5 h-5 text-primary-600" />
                <span>Objectifs 5GI 2025-2026</span>
              </h3>
              <p className="text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-2xl border border-gray-100">
                Ce projet porte sur un <strong>web-mapping</strong> pour cartographier les bassins de production économique au
                Cameroun (agriculture, élevage, pêche). L'objectif est de visualiser les principaux producteurs et produits
                dominants via une carte interactive, s'appuyant sur les divisions administratives (régions, départements, communes).
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-primary-50 p-5 rounded-2xl border border-primary-100">
                <div className="flex items-center space-x-2 text-primary-800 font-bold mb-2">
                  <Database className="w-4 h-4" />
                  <span>Sources de données</span>
                </div>
                <p className="text-sm text-primary-700/80 leading-relaxed">
                  Données socio-économiques et géographiques issues de sources publiques comme l'INS et OpenStreetMap.
                </p>
              </div>
              <div className="bg-green-50 p-5 rounded-2xl border border-green-100">
                <div className="flex items-center space-x-2 text-green-800 font-bold mb-2">
                  <Zap className="w-4 h-4" />
                  <span>Technologies</span>
                </div>
                <p className="text-sm text-green-700/80 leading-relaxed">
                  Next.js 14, Tailwind CSS, Leaflet.js, Shadcn UI, Framer Motion.
                </p>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Users className="w-5 h-5 text-primary-600" />
                <span>Équipe et Contact</span>
              </h3>
              <div className="flex flex-col space-y-3">
                <Button variant="outline" className="justify-between group h-12 rounded-xl" asChild>
                  <a href="#" target="_blank">
                    <span className="flex items-center"><Github className="w-4 h-4 mr-2" /> GitHub du projet</span>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </Button>
              </div>
            </section>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">
            Université de Yaoundé I • École Polytechnique de Yaoundé
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
