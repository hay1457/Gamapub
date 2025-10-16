import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { Category } from '../../types';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

const CategoriesAdminPage: React.FC = () => {
  const { categories, saveCategory, deleteCategory } = useData();
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
  };

  const handleNew = () => {
    setEditingCategory({
      id: `cat${Date.now()}`,
      name: '',
      slug: '',
      imageUrl: '',
      order: categories.length + 1,
      isActive: true,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCategory) {
      saveCategory(editingCategory as Category);
      setEditingCategory(null);
    }
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setEditingCategory(prev => prev ? { ...prev, [name]: type === 'checkbox' ? checked : value } : null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingCategory(prev => prev ? { ...prev, imageUrl: reader.result as string } : null);
      };
      reader.readAsDataURL(file);
    }
  };


  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gérer les Catégories</h1>
        <Button onClick={handleNew}>Ajouter une Catégorie</Button>
      </div>

      {editingCategory && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{!editingCategory.name ? 'Nouvelle' : 'Modifier'} Catégorie</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom</Label>
                  <Input id="name" name="name" value={editingCategory.name || ''} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">Slug</Label>
                  <Input id="slug" name="slug" value={editingCategory.slug || ''} onChange={handleChange} required />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="imageUrl">URL de l'image</Label>
                <Input id="imageUrl" name="imageUrl" value={editingCategory.imageUrl || ''} onChange={handleChange} required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="imageUpload">Ou téléchargez une image (remplace l'URL)</Label>
                <Input id="imageUpload" type="file" accept="image/*" onChange={handleImageUpload} className="pt-2 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gamapub-50 file:text-gamapub-700 hover:file:bg-gamapub-100"/>
              </div>

              {editingCategory.imageUrl && (
                <div className="space-y-2">
                  <Label>Aperçu</Label>
                  <img src={editingCategory.imageUrl} alt="Aperçu" className="mt-1 h-32 w-32 object-cover rounded-lg border p-1"/>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <input type="checkbox" id="isActive" name="isActive" checked={editingCategory.isActive || false} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-gamapub-600 focus:ring-gamapub-500" />
                <Label htmlFor="isActive">Active</Label>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="ghost" onClick={() => setEditingCategory(null)}>Annuler</Button>
                <Button type="submit">Enregistrer</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Active</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {categories.map(cat => (
              <tr key={cat.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{cat.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{cat.slug}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{cat.isActive ? 'Oui' : 'Non'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(cat)}>Modifier</Button>
                  <Button variant="destructive" size="sm" onClick={() => deleteCategory(cat.id)}>Supprimer</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoriesAdminPage;