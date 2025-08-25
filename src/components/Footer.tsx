import React from 'react';
import { Plane, Phone, Mail, MapPin, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-2 rounded-lg">
                <Plane className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Faithful Lift</h3>
                <p className="text-sm text-gray-400">FLT/RDC</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Société d'assistance en escale leader en République Démocratique du Congo. 
              Votre partenaire de confiance pour toutes vos opérations aéroportuaires.
            </p>
            <p className="text-orange-400 font-semibold text-lg">
              "Carry n Care Beyond"
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-teal-400" />
                <span className="text-gray-300">+243 81 52 23 336</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-teal-400" />
                <span className="text-gray-300">faithfullift@outlook.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Globe className="h-4 w-4 text-teal-400" />
                <span className="text-gray-300">www.flt-cd.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Fret International</li>
              <li>Gestion Capacité</li>
              <li>Manutention</li>
              <li>Dédouanement</li>
              <li>Permis L&O</li>
              <li>Warehousing</li>
              <li>Handling Assistance</li>
            </ul>
          </div>
        </div>

        {/* Address */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex items-center space-x-3 mb-4">
            <MapPin className="h-5 w-5 text-teal-400" />
            <span className="text-gray-300">
              1er étage, bâtiment rond, Aéroport International de Ndjili, Kinshasa – RDC
            </span>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Faithful Lift (FLT/RDC). Tous droits réservés.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Service disponible 24h/24, 7j/7
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}