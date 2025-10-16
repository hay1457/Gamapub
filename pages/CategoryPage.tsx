import React, { useState, useMemo } from 'react';
import { Category, Product } from '../types';
import ProductCard from '../components/ProductCard';

interface CategoryPageProps {
  category: Category;
  products: Product[];
}

const CategoryPage: React.FC<CategoryPageProps> = ({ category, products }) => {
  const [filters, setFilters] = useState<{ [key: string]: string[] }>({
    materials: [],
    colors: [],
    features: [],
  });

  const allMaterials = useMemo(() => Array.from(new Set(products.flatMap(p => p.materials))), [products]);
  const allColors = useMemo(() => Array.from(new Set(products.flatMap(p => p.colors))), [products]);
  const allFeatures = useMemo(() => Array.from(new Set(products.flatMap(p => p.features))), [products]);

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => {
      const currentFilters = prev[filterType] || [];
      const newFilters = currentFilters.includes(value)
        ? currentFilters.filter(item => item !== value)
        : [...currentFilters, value];
      return { ...prev, [filterType]: newFilters };
    });
  };
  
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const materialsMatch = filters.materials.length === 0 || filters.materials.some(m => product.materials.includes(m));
      const colorsMatch = filters.colors.length === 0 || filters.colors.some(c => product.colors.includes(c));
      const featuresMatch = filters.features.length === 0 || filters.features.some(f => product.features.includes(f));
      return materialsMatch && colorsMatch && featuresMatch;
    });
  }, [products, filters]);

  const FilterGroup: React.FC<{ title: string, options: string[], type: string }> = ({ title, options, type }) => (
    options.length > 0 ? (
        <div className="py-4 border-b">
            <h3 className="font-semibold mb-2">{title}</h3>
            <div className="space-y-2">
                {options.map(option => (
                    <label key={option} className="flex items-center space-x-2 text-sm">
                        <input
                            type="checkbox"
                            className="rounded bg-transparent text-gamapub-600 focus:ring-gamapub-500"
                            checked={filters[type]?.includes(option)}
                            onChange={() => handleFilterChange(type, option)}
                        />
                        <span>{option}</span>
                    </label>
                ))}
            </div>
        </div>
    ) : null
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="border-b pb-4 mb-6">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">{category.name}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <h2 className="text-xl font-bold mb-4">Filtres</h2>
          <FilterGroup title="Matières" options={allMaterials} type="materials" />
          <FilterGroup title="Couleurs" options={allColors} type="colors" />
          <FilterGroup title="Fonctionnalités" options={allFeatures} type="features" />
        </aside>

        <main className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-gray-50 rounded-lg">
                    <p className="text-lg text-gray-600">Aucun produit ne correspond à vos filtres.</p>
                </div>
            )}
        </main>
      </div>
    </div>
  );
};

export default CategoryPage;