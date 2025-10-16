import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../hooks/useData';
import { Product, ProductImage } from '../../types';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Textarea } from '../../components/ui/Textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

const ProductEditPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, categories, saveProduct } = useData();
  const [product, setProduct] = useState<Partial<Product> | null>(null);

  useEffect(() => {
    if (slug) {
      const existingProduct = products.find(p => p.slug === slug);
      setProduct(existingProduct || null);
    } else {
      // New product
      setProduct({
        id: `prod${Date.now()}`,
        name: '',
        slug: '',
        sku: '',
        categoryId: categories[0]?.id || '',
        images: [{ url: '', order: 1 }],
        materials: [],
        colors: [],
        capacities: [],
        features: [],
        isActive: true,
      });
    }
  }, [slug, products, categories]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const isChecked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    
    setProduct(prev => prev ? { ...prev, [name]: isChecked !== undefined ? isChecked : value } : null);
  };

  const handleArrayChange = (name: 'materials' | 'colors' | 'capacities' | 'features', value: string) => {
    setProduct(prev => prev ? { ...prev, [name]: value.split(',').map(s => s.trim()).filter(Boolean) } : null);
  };
  
  const handleImageChange = (index: number, url: string) => {
    if (product?.images) {
      const newImages = [...product.images];
      newImages[index].url = url;
      setProduct({ ...product, images: newImages });
    }
  };

  const addImageField = () => {
    if (product?.images) {
      setProduct({
        ...product,
        images: [...product.images, { url: '', order: product.images.length + 1 }]
      });
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (product) {
      saveProduct(product as Product);
      navigate('/admin/products');
    }
  };

  if (!product) {
    return <div>Chargement... ou produit non trouvé.</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{slug ? 'Modifier le Produit' : 'Ajouter un Produit'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><Label>Nom</Label><Input name="name" value={product.name} onChange={handleChange} required /></div>
            <div><Label>Slug</Label><Input name="slug" value={product.slug} onChange={handleChange} required /></div>
            <div><Label>SKU</Label><Input name="sku" value={product.sku} onChange={handleChange} required /></div>
            <div>
              <Label>Catégorie</Label>
              <select name="categoryId" value={product.categoryId} onChange={handleChange} className="block w-full rounded-md border-gray-300 bg-white shadow-sm focus:border-gamapub-500 focus:ring-gamapub-500 sm:text-sm h-10 px-3">
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
             <div><Label>Prix (en centimes)</Label><Input name="priceMAD" type="number" value={product.priceMAD || ''} onChange={handleChange} placeholder="Laisser vide pour 'Prix sur devis'"/></div>
          </div>
          
          <div><Label>Description Courte</Label><Textarea name="shortDesc" value={product.shortDesc || ''} onChange={handleChange} /></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><Label>Matières (séparées par virgule)</Label><Input name="materials" value={product.materials?.join(', ') || ''} onChange={(e) => handleArrayChange('materials', e.target.value)} /></div>
              <div><Label>Couleurs (séparées par virgule)</Label><Input name="colors" value={product.colors?.join(', ') || ''} onChange={(e) => handleArrayChange('colors', e.target.value)} /></div>
              <div><Label>Capacités (séparées par virgule)</Label><Input name="capacities" value={product.capacities?.join(', ') || ''} onChange={(e) => handleArrayChange('capacities', e.target.value)} /></div>
              <div><Label>Fonctionnalités (séparées par virgule)</Label><Input name="features" value={product.features?.join(', ') || ''} onChange={(e) => handleArrayChange('features', e.target.value)} /></div>
          </div>

          <div>
            <Label>Images</Label>
            {product.images?.map((img, index) => (
              <Input key={index} value={img.url} onChange={e => handleImageChange(index, e.target.value)} className="mb-2" placeholder={`URL de l'image ${index + 1}`} required />
            ))}
            <Button type="button" variant="outline" size="sm" onClick={addImageField}>Ajouter une image</Button>
          </div>

          <div className="flex items-center space-x-2">
            <input type="checkbox" name="isActive" checked={product.isActive} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-gamapub-600 focus:ring-gamapub-500"/>
            <Label>Produit Actif</Label>
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="ghost" onClick={() => navigate('/admin/products')}>Annuler</Button>
            <Button type="submit">Enregistrer le Produit</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProductEditPage;