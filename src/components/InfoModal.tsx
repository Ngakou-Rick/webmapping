import React from 'react';
import { X, Users, Target, Database, Code } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1100] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold">À propos du Projet</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Description */}
          <section>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Description du Projet
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Cette plateforme de web-mapping permet de cartographier les bassins de production 
              pour différentes filières économiques (agriculture, élevage, pêche) au niveau des 
              divisions administratives du Cameroun. Elle vise à visualiser où se situent les 
              principaux producteurs et quels produits y sont dominants.
            </p>
          </section>

          {/* Objectifs */}
          <section className="bg-primary-50 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Target className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-gray-800">Objectifs</h3>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>Cartographier les bassins de production par filière économique</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>Visualiser la répartition spatiale de la production</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>Faciliter l'analyse comparative entre régions et départements</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>Identifier les zones de production dominantes</span>
              </li>
            </ul>
          </section>

          {/* Technologies */}
          <section>
            <div className="flex items-center space-x-3 mb-4">
              <Code className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-gray-800">Technologies Utilisées</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Frontend</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Next.js & React avec TypeScript</li>
                  <li>• Leaflet.js pour la cartographie</li>
                  <li>• Tailwind CSS pour le design</li>
                  <li>• Recharts pour les graphiques</li>
                </ul>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Backend</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• PostGIS pour les données spatiales</li>
                  <li>• API REST pour les données</li>
                  <li>• GeoJSON pour les géométries</li>
                  <li>• GeoServer (optionnel)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Données */}
          <section className="bg-blue-50 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Database className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-800">Sources de Données</h3>
            </div>
            <p className="text-gray-600 mb-3">
              Les données proviennent de diverses sources officielles :
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Ministères sectoriels (Agriculture, Élevage, Pêche)</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Institut National de la Statistique (INS)</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Données Open Data du Cameroun</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Cartes administratives officielles</span>
              </li>
            </ul>
          </section>

          {/* Équipe */}
          <section>
            <div className="flex items-center space-x-3 mb-4">
              <Users className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-gray-800">Projet Académique</h3>
            </div>
            <p className="text-gray-600">
              Ce projet est réalisé dans le cadre du cours de Systèmes d'Information Géographique 
              (SIG) de 5ème année Génie Informatique. Il représente une application pratique des 
              concepts de web-mapping et de gestion de données spatiales.
            </p>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Année académique:</span> 2025-2026
              </p>
              <p className="text-sm text-gray-600 mt-1">
                <span className="font-semibold">Formation:</span> 5GI - Génie Informatique
              </p>
            </div>
          </section>

          {/* Fonctionnalités */}
          <section>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Fonctionnalités Principales
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                'Visualisation multi-thématique par secteur',
                'Filtrage par région et département',
                'Recherche géographique avancée',
                'Infobulles avec données détaillées',
                'Statistiques et graphiques interactifs',
                'Légende dynamique contextuelle',
                'Comparaison inter-départementale',
                'Export de données (à venir)',
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;