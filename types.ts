export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl: string;
  order: number;
  isActive: boolean;
}

export interface Product {
  id:string;
  name: string;
  slug: string;
  sku: string;
  shortDesc?: string;
  description?: string;
  categoryId: string;
  priceMAD?: number; // in cents
  materials: string[];
  colors: string[];
  capacities: string[];
  features: string[];
  images: ProductImage[];
  isActive: boolean;
}

export interface ProductImage {
  url: string;
  alt?: string;
  order: number;
}

export interface Settings {
    whatsappNumber: string;
    adminUser: string;
    adminPass: string;
}
