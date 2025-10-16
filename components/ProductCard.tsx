
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Card, CardContent, CardFooter, CardTitle } from './ui/Card';
import Price from './Price';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/p/${product.slug}`} className="group">
        <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="aspect-square w-full overflow-hidden">
                <img 
                    src={product.images[0].url} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-base font-semibold text-gray-800 group-hover:text-gamapub-700">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{product.sku}</p>
                <div className="mt-auto pt-4">
                  <Price priceMAD={product.priceMAD} />
                </div>
            </div>
        </Card>
    </Link>
  );
};

export default ProductCard;
