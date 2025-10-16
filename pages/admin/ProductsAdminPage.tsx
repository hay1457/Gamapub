import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../hooks/useData';
import { Button } from '../../components/ui/Button';

const ProductsAdminPage: React.FC = () => {
  const { products, categories, deleteProduct } = useData();
  
  const getCategoryName = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.name || 'N/A';
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gérer les Produits</h1>
        <Link to="/admin/products/new">
          <Button>Ajouter un Produit</Button>
        </Link>
      </div>

       <div className="bg-white shadow rounded-lg overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom du produit</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Catégorie</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prix (dh)</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map(product => (
              <tr key={product.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.sku}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getCategoryName(product.categoryId)}</td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                   {product.priceMAD ? (product.priceMAD / 100).toFixed(2) : 'Sur devis'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                   <Link to={`/admin/products/edit/${product.slug}`}>
                    <Button variant="outline" size="sm">Modifier</Button>
                  </Link>
                  <Button variant="destructive" size="sm" onClick={() => deleteProduct(product.id)}>Supprimer</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsAdminPage;
