import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';
import { Logo } from '../icons';

const AdminSidebar: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center px-3 py-2 text-gray-700 rounded-md hover:bg-gray-200 ${
      isActive ? 'bg-gray-200 font-semibold' : ''
    }`;

  return (
    <aside className="w-64 bg-gray-100 border-r p-4 flex flex-col">
      <div className="mb-8">
        <Logo />
        <span className="text-sm text-gray-500 ml-1">Admin Panel</span>
      </div>
      <nav className="flex-grow">
        <ul className="space-y-2">
          <li><NavLink to="/admin/dashboard" className={navLinkClasses}>Dashboard</NavLink></li>
          <li><NavLink to="/admin/products" className={navLinkClasses}>Produits</NavLink></li>
          <li><NavLink to="/admin/categories" className={navLinkClasses}>Catégories</NavLink></li>
          <li><NavLink to="/admin/settings" className={navLinkClasses}>Réglages</NavLink></li>
        </ul>
      </nav>
      <div>
        <Button onClick={handleLogout} variant="secondary" className="w-full">
          Déconnexion
        </Button>
      </div>
    </aside>
  );
};

export default AdminSidebar;