
import React from 'react';
import { HashRouter, Routes, Route, useParams, useLocation, Outlet, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import { useData, DataProvider } from './hooks/useData';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import CategoriesAdminPage from './pages/admin/CategoriesAdminPage';
import ProductsAdminPage from './pages/admin/ProductsAdminPage';
import ProductEditPage from './pages/admin/ProductEditPage';
import SettingsAdminPage from './pages/admin/SettingsAdminPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Layout for public facing pages
const PublicLayout: React.FC = () => {
  const { isLoading, error } = useData();

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Chargement du catalogue...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Erreur de chargement des données. Veuillez vérifier votre connexion à l'API backend.</div>;
  }

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

const App: React.FC = () => {
  return (
    <DataProvider>
      <AuthProvider>
       <HashRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/c/:slug" element={<CategoryPageWrapper />} />
            <Route path="/p/:slug" element={<ProductPageWrapper />} />
          </Route>
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="categories" element={<CategoriesAdminPage />} />
              <Route path="products" element={<ProductsAdminPage />} />
              <Route path="products/new" element={<ProductEditPage />} />
              <Route path="products/edit/:slug" element={<ProductEditPage />} />
              <Route path="settings" element={<SettingsAdminPage />} />
              {/* Redirect /admin to /admin/dashboard */}
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
            </Route>
          </Route>

        </Routes>
      </HashRouter>
    </AuthProvider>
    </DataProvider>
  );
};

const CategoryPageWrapper: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { categories, products } = useData();
  const category = categories.find(c => c.slug === slug);
  
  if (!category) {
    return <div className="text-center py-10">Catégorie non trouvée.</div>;
  }
  
  const categoryProducts = products.filter(p => p.categoryId === category?.id);
  
  return <CategoryPage category={category} products={categoryProducts} />;
};

const ProductPageWrapper: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products } = useData();
  const product = products.find(p => p.slug === slug);

  if (!product) {
    return <div className="text-center py-10">Produit non trouvé.</div>;
  }
  
  return <ProductPage product={product} />;
};

export default App;
