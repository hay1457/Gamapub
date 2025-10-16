import React, { useState } from 'react';
import { Product } from '../types';
import Price from '../components/Price';
import WhatsAppButton from '../components/WhatsAppButton';
import { useData } from '../hooks/useData';
import { Link } from 'react-router-dom';

interface ProductPageProps {
  product: Product;
}

const ProductPage: React.FC<ProductPageProps> = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [customizationText, setCustomizationText] = useState('');
  const [activeImage, setActiveImage] = useState(product.images[0].url);
  const { categories } = useData();
  const category = categories.find(c => c.id === product.categoryId);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-gamapub-600">Accueil</Link>
        {category && (
            <>
                <span className="mx-2">/</span>
                <Link to={`/c/${category.slug}`} className="hover:text-gamapub-600">{category.name}</Link>
            </>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <div className="aspect-square w-full bg-gray-100 rounded-lg overflow-hidden mb-4">
            <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="flex space-x-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(image.url)}
                  className={`w-20 h-20 rounded-md overflow-hidden border-2 ${activeImage === image.url ? 'border-gamapub-500' : 'border-transparent'}`}
                >
                  <img src={image.url} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info & Order Form */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">{product.name}</h1>
          <p className="text-base text-gray-500 mt-2">Référence: {product.sku}</p>
          
          <div className="mt-4">
            <Price priceMAD={product.priceMAD} />
          </div>

          <p className="mt-6 text-base text-gray-700">{product.shortDesc}</p>

          <div className="mt-6 border-t pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Caractéristiques</h3>
            <ul className="space-y-2 text-sm text-gray-600">
                {product.materials.length > 0 && <li><strong>Matières:</strong> {product.materials.join(', ')}</li>}
                {product.colors.length > 0 && <li><strong>Couleurs:</strong> {product.colors.join(', ')}</li>}
                {product.capacities.length > 0 && <li><strong>Capacités:</strong> {product.capacities.join(', ')}</li>}
                {product.features.length > 0 && <li><strong>Fonctionnalités:</strong> {product.features.join(', ')}</li>}
            </ul>
          </div>
          
          <div className="mt-8">
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                <div className="sm:col-span-2">
                    <label htmlFor="quantity" className="block text-sm font-medium leading-6 text-gray-900">Quantité</label>
                    <div className="mt-2">
                        <input
                            type="number"
                            name="quantity"
                            id="quantity"
                            min="1"
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            className="block w-full rounded-md border-0 bg-transparent py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gamapub-600 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                <div className="col-span-full">
                    <label htmlFor="customization" className="block text-sm font-medium leading-6 text-gray-900">
                        Personnalisation <span className="text-gray-500">(logo, nom, année...)</span>
                    </label>
                    <div className="mt-2">
                        <textarea
                            id="customization"
                            name="customization"
                            rows={3}
                            value={customizationText}
                            onChange={(e) => setCustomizationText(e.target.value)}
                            className="block w-full rounded-md border-0 bg-transparent py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gamapub-600 sm:text-sm sm:leading-6"
                            placeholder="Décrivez vos souhaits de personnalisation ici."
                        />
                    </div>
                </div>
            </div>
          </div>
          
          <div className="mt-10">
              <WhatsAppButton product={product} quantity={quantity} customizationText={customizationText} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
