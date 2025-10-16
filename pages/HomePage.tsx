import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../hooks/useData';
import { Button } from '../components/ui/Button';
import { ChevronRightIcon } from '../components/icons';
import ProductCard from '../components/ProductCard';

const HomePage: React.FC = () => {
  const { categories, products } = useData();
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gamapub-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gamapub-900 tracking-tight">
            Catalogue Goodies 2026
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Objets publicitaires personnalisés avec votre logo, nom, ou slogan.
          </p>
          <div className="mt-8">
            {categories.length > 0 && (
                <Link to={`/c/${categories[0].slug}`}>
                <Button size="lg">
                    Découvrir nos produits <ChevronRightIcon className="w-5 h-5 ml-2" />
                </Button>
                </Link>
            )}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Catégories phares</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(0, 6).map(category => (
              <Link to={`/c/${category.slug}`} key={category.id} className="group relative block">
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all duration-300 rounded-lg"></div>
                <img src={category.imageUrl} alt={category.name} className="w-full h-64 object-cover rounded-lg" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white text-center">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-8">Nos Nouveautés</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Comment ça marche ?</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6">
              <div className="flex items-center justify-center h-16 w-16 mx-auto bg-gamapub-100 text-gamapub-600 rounded-full text-2xl font-bold">1</div>
              <h3 className="mt-4 text-xl font-semibold">Choisissez votre produit</h3>
              <p className="mt-2 text-gray-600">Parcourez notre catalogue et trouvez l'objet idéal.</p>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center h-16 w-16 mx-auto bg-gamapub-100 text-gamapub-600 rounded-full text-2xl font-bold">2</div>
              <h3 className="mt-4 text-xl font-semibold">Personnalisez votre commande</h3>
              <p className="mt-2 text-gray-600">Indiquez la quantité et vos souhaits de personnalisation.</p>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center h-16 w-16 mx-auto bg-gamapub-100 text-gamapub-600 rounded-full text-2xl font-bold">3</div>
              <h3 className="mt-4 text-xl font-semibold">Finalisez sur WhatsApp</h3>
              <p className="mt-2 text-gray-600">Envoyez votre demande et notre équipe vous recontactera.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
