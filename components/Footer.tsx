
import React from 'react';
import { Link } from 'react-router-dom';
import { Logo, WhatsAppIcon } from './icons';
import { useData } from '../hooks/useData';

const Footer: React.FC = () => {
  const { categories, settings } = useData();
  const whatsappUrl = settings ? `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent('Bonjour Gamapub 👋')}` : '#';
  
  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-gray-600">Objets publicitaires personnalisés – logo, nom, année…</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 font-semibold">
              <WhatsAppIcon className="w-5 h-5" />
              <span>Contactez-nous sur WhatsApp</span>
            </a>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Catégories</h3>
            <ul className="mt-4 space-y-2">
              {categories.slice(0, 6).map(cat => (
                 <li key={cat.id}>
                    <Link to={`/c/${cat.slug}`} className="text-sm text-gray-600 hover:text-gamapub-600">{cat.name}</Link>
                 </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Gamapub</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-gamapub-600">À propos</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gamapub-600">Contact</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gamapub-600">Mentions légales</a></li>
              <li><Link to="/admin/login" className="text-sm text-gray-600 hover:text-gamapub-600">Administration</Link></li>
            </ul>
          </div>
           <div>
            <h3 className="font-semibold text-gray-900">Coordonnées</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
                <li>Casablanca, Maroc</li>
                <li>Email: contact@gamapub.ma</li>
                <li>Téléphone: {settings?.whatsappNumber || '...'}</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Gamapub. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
