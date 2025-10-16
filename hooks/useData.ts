
import React, { createContext, useContext, ReactNode, FC, useState, useEffect, useCallback } from 'react';
import { Category, Product, Settings } from '../types';
import * as api from '../services/api';

interface DataContextType {
  categories: Category[];
  products: Product[];
  settings: Settings | null;
  isLoading: boolean;
  error: Error | null;
  saveCategory: (category: Category) => Promise<void>;
  deleteCategory: (categoryId: string) => Promise<void>;
  saveProduct: (product: Product) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  saveSettings: (settings: Settings) => Promise<void>;
  fetchData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [catRes, prodRes, settingsRes] = await Promise.all([
        api.getCategories(),
        api.getProducts(),
        api.getSettings(),
      ]);
      setCategories(catRes.data);
      setProducts(prodRes.data);
      setSettings(settingsRes.data);
    } catch (err) {
      setError(err as Error);
      console.error("Failed to fetch data:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const saveCategory = async (category: Category) => {
    await api.saveCategory(category);
    await fetchData(); // Refetch all data to ensure consistency
  };

  const deleteCategory = async (categoryId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ? Cela supprimera aussi tous les produits associés.')) {
      await api.deleteCategory(categoryId);
      await fetchData();
    }
  };

  const saveProduct = async (product: Product) => {
    await api.saveProduct(product);
    await fetchData();
  };

  const deleteProduct = async (productId: string) => {
     if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
        await api.deleteProduct(productId);
        await fetchData();
     }
  };

  const saveSettings = async (newSettings: Settings) => {
    const response = await api.saveSettings(newSettings);
    setSettings(response.data);
  };

  const value = {
    categories,
    products,
    settings,
    isLoading,
    error,
    saveCategory,
    deleteCategory,
    saveProduct,
    deleteProduct,
    saveSettings,
    fetchData,
  };

  // FIX: Replaced JSX with React.createElement to fix parsing errors in a .ts file. JSX is not valid in .ts files.
  return React.createElement(DataContext.Provider, { value: value }, children);
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
