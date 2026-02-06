'use client';

import { useEffect } from 'react';
import { useForm, Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { createProduct, updateProduct } from '@/services/api';
import type { Product, ProductFormData } from '@/types/product';
import { Modal } from './ui/Modal';
import { Input, TextArea, Select } from './ui/Input';
import { Button } from './ui/Button';

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required').max(100, 'Name is too long'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description is too long'),
  price: z.coerce.number().min(0.01, 'Price must be greater than 0'),
  category: z.string().min(1, 'Category is required'),
  stock: z.coerce.number().int().min(0, 'Stock cannot be negative'),
  imageUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
});

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product;
  onSuccess?: () => void;
}

const CATEGORIES = [
  { value: 'Electronics', label: 'Electronics' },
  { value: 'Clothing', label: 'Clothing' },
  { value: 'Books', label: 'Books' },
  { value: 'Home & Garden', label: 'Home & Garden' },
  { value: 'Sports', label: 'Sports' },
  { value: 'Toys', label: 'Toys' },
  { value: 'Other', label: 'Other' },
];

export default function ProductModal({ isOpen, onClose, product, onSuccess }: ProductModalProps) {
  const queryClient = useQueryClient();
  const isEditing = !!product;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema) as Resolver<ProductFormData>,
    defaultValues: product || {
      name: '',
      description: '',
      price: 0,
      category: 'Electronics',
      stock: 0,
      imageUrl: '',
    },
  });

  useEffect(() => {
    if (product) {
      reset(product);
    } else {
      reset({
        name: '',
        description: '',
        price: 0,
        category: 'Electronics',
        stock: 0,
        imageUrl: '',
      });
    }
  }, [product, reset, isOpen]);

  const mutation = useMutation({
    mutationFn: (data: ProductFormData) =>
      isEditing ? updateProduct(product.id, data) : createProduct(data),
    onSuccess: () => {
      // Invalidate and refetch all product queries
      queryClient.invalidateQueries({ queryKey: ['products'] });
      
      // Show success toast
      toast.success(isEditing ? 'Product updated successfully!' : 'Product created successfully!');
      
      // Call onSuccess callback to reset pagination
      onSuccess?.();
      
      onClose();
      reset();
    },
    onError: () => {
      toast.error(`Failed to ${isEditing ? 'update' : 'create'} product. Please try again.`);
    },
  });

  const onSubmit = (data: ProductFormData) => {
    mutation.mutate(data);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Product' : 'Add New Product'}
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Product Name"
          {...register('name')}
          error={errors.name?.message}
          placeholder="Enter product name"
        />

        <TextArea
          label="Description"
          {...register('description')}
          error={errors.description?.message}
          placeholder="Enter product description"
          rows={4}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Price"
            type="number"
            step="0.01"
            {...register('price')}
            error={errors.price?.message}
            placeholder="0.00"
          />

          <Input
            label="Stock"
            type="number"
            {...register('stock')}
            error={errors.stock?.message}
            placeholder="0"
          />
        </div>

        <Select
          label="Category"
          {...register('category')}
          error={errors.category?.message}
          options={CATEGORIES}
        />

        <Input
          label="Image URL (optional)"
          type="url"
          {...register('imageUrl')}
          error={errors.imageUrl?.message}
          placeholder="https://example.com/image.jpg"
        />

        {mutation.isError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">
              Failed to {isEditing ? 'update' : 'create'} product. Please try again.
            </p>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={mutation.isPending}>
            {isEditing ? 'Update Product' : 'Create Product'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
