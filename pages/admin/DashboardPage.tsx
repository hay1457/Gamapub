import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../hooks/useData';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

const DashboardPage: React.FC = () => {
    const { products, categories } = useData();

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Tableau de Bord</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Produits</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">{products.length}</p>
                        <p className="text-sm text-gray-500">produits actifs dans le catalogue.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Catégories</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">{categories.length}</p>
                        <p className="text-sm text-gray-500">catégories de produits disponibles.</p>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Actions Rapides</h2>
                <div className="flex space-x-4">
                    <Link to="/admin/products/new">
                        <Button>Ajouter un Produit</Button>
                    </Link>
                    <Link to="/admin/categories">
                        <Button variant="secondary">Gérer les Catégories</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
