import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Logo, SearchIcon } from './icons';
import { useData } from '../hooks/useData';
import { Product } from '../types';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isResultsVisible, setIsResultsVisible] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const { categories, products } = useData();

  useEffect(() => {
    // Start searching after 2 characters for performance and relevance
    if (searchQuery.trim().length > 1) {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
      setIsResultsVisible(true);
    } else {
      setSearchResults([]);
      setIsResultsVisible(false);
    }
  }, [searchQuery, products]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsResultsVisible(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Clears search and closes menus on any navigation action within the header
  const handleNavigation = () => {
    setSearchQuery('');
    setIsResultsVisible(false);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Group */}
          <div className="flex items-center">
            <Link to="/" onClick={handleNavigation} className="flex-shrink-0 flex items-center space-x-2">
              <Logo />
            </Link>
            <nav className="hidden md:flex md:space-x-8 ml-10">
              <Link to="/" className="text-gray-600 hover:text-gamapub-600 font-medium">Accueil</Link>
              {categories.slice(0, 5).map(cat => (
                <Link key={cat.id} to={`/c/${cat.slug}`} className="text-gray-600 hover:text-gamapub-600 font-medium">
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Group */}
          <div className="flex items-center space-x-2">
             {/* Inlined SearchBar to prevent focus loss on re-render */}
            <div ref={searchContainerRef} className="relative">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <SearchIcon className="h-5 w-5 text-gray-400" />
                </span>
                <input
                  type="search"
                  placeholder="Rechercher un produit..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => { if (searchResults.length > 0) setIsResultsVisible(true); }}
                  className="w-32 sm:w-48 md:w-64 pl-10 pr-4 py-2 bg-transparent border border-gray-300 text-gray-900 placeholder-gray-500 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-gamapub-300 transition-all duration-300"
                  aria-label="Rechercher un produit"
                  autoComplete="off"
                />
              </div>
              {isResultsVisible && (
                <div className="absolute top-full mt-2 w-72 sm:w-80 md:w-96 max-h-[70vh] overflow-y-auto bg-white border rounded-lg shadow-xl z-50 right-0">
                  {searchResults.length > 0 ? (
                    <ul role="listbox" aria-label="Résultats de recherche">
                      {searchResults.map(product => (
                        <li key={product.id} role="option" aria-selected="false">
                          <Link 
                            to={`/p/${product.slug}`} 
                            onClick={handleNavigation}
                            className="flex items-center p-3 hover:bg-gray-100 transition-colors"
                          >
                            <img src={product.images[0].url} alt={product.name} className="w-12 h-12 object-cover rounded-md mr-4 flex-shrink-0" />
                            <div className="overflow-hidden">
                              <p className="font-semibold text-sm text-gray-800 truncate">{product.name}</p>
                              <p className="text-xs text-gray-500">{product.sku}</p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 text-center text-sm text-gray-500">
                      Aucun produit trouvé pour "{searchQuery}".
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-gray-600 hover:bg-gray-100" aria-label="Ouvrir le menu">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-2">
              <Link to="/" onClick={handleNavigation} className="text-gray-600 hover:text-gamapub-600 font-medium px-2 py-1">Accueil</Link>
              {categories.map(cat => (
                <Link key={cat.id} to={`/c/${cat.slug}`} onClick={handleNavigation} className="text-gray-600 hover:text-gamapub-600 font-medium px-2 py-1">
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
