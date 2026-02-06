import axios from 'axios';
import type { Product, ProductFormData, ProductsResponse } from '@/types/product';

// Mock API base URL - Using mockapi.io
// IMPORTANT: Replace this with your own mockapi.io endpoint
// 1. Go to https://mockapi.io and create a free account
// 2. Create a new project and add a "products" resource
// 3. Copy your endpoint URL and paste it here
const API_BASE_URL = 'https://6985c1d36964f10bf2545b27.mockapi.io';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface GetProductsParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sortBy?: 'name' | 'price' | 'createdAt';
  order?: 'asc' | 'desc';
}

// Get all products with pagination, search, and filters
export const getProducts = async (params: GetProductsParams = {}): Promise<ProductsResponse> => {
  const { page = 1, limit = 10, search, category, sortBy, order } = params;
  
  try {
    const response = await api.get<Product[]>('/products', {
      params: {
        page,
        limit,
        sortBy,
        order,
      },
    });

    let products = response.data;

    // Client-side filtering for search and category
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower)
      );
    }

    if (category && category !== 'all') {
      products = products.filter((product) => product.category === category);
    }

    // Calculate pagination
    const total = products.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = products.slice(startIndex, endIndex);

    return {
      data: paginatedProducts,
      total,
      page,
      limit,
    };
  } catch {
    throw new Error('Failed to fetch products');
  }
};

// Get a single product by ID
export const getProductById = async (id: string): Promise<Product> => {
  try {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  } catch {
    throw new Error('Failed to fetch product');
  }
};

// Create a new product
export const createProduct = async (data: ProductFormData): Promise<Product> => {
  try {
    const response = await api.post<Product>('/products', {
      ...data,
      createdAt: new Date().toISOString(),
    });
    return response.data;
  } catch {
    throw new Error('Failed to create product');
  }
};

// Update an existing product
export const updateProduct = async (id: string, data: ProductFormData): Promise<Product> => {
  try {
    const response = await api.put<Product>(`/products/${id}`, data);
    return response.data;
  } catch {
    throw new Error('Failed to update product');
  }
};

// Delete a product
export const deleteProduct = async (id: string): Promise<void> => {
  try {
    await api.delete(`/products/${id}`);
  } catch {
    throw new Error('Failed to delete product');
  }
};
