'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ui/ProductCard';
import { products } from '@/data/products';
import { ProductCategory } from '@/types';

const categoryFilters: { id: ProductCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'solar-street-light', label: 'Solar Street Lights' },
  { id: 'street-light', label: 'Street Lights' },
  { id: 'dob-flood-light', label: 'DOB Flood Lights' },
  { id: 'rgb-flood-light', label: 'RGB Flood Lights' },
  { id: 'high-way-light', label: 'High Way Lights' },
  { id: 'emergency-light', label: 'Emergency Lights' },
  { id: 'well-glass-light', label: 'Well Glass Lights' },
];

const categoryLabels: Record<ProductCategory, string> = {
  'street-light': 'Street Lights',
  'solar-street-light': 'Solar Street Lights',
  'emergency-light': 'Emergency Lights',
  'rgb-flood-light': 'RGB Flood Lights',
  'dob-flood-light': 'DOB Flood Lights',
  'well-glass-light': 'Well Glass Lights',
  'high-way-light': 'High Way Lights',
};

const categoryOrder: ProductCategory[] = [
  'solar-street-light',
  'street-light',
  'dob-flood-light',
  'rgb-flood-light',
  'high-way-light',
  'emergency-light',
  'well-glass-light',
];

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as ProductCategory) || 'all';
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>(initialCategory);

  const filtered = useMemo(
    () =>
      activeCategory === 'all'
        ? products
        : products.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const productGroups = useMemo(() => {
    if (activeCategory !== 'all') {
      return [{ category: activeCategory, products: filtered }];
    }

    return categoryOrder
      .map((category) => ({
        category,
        products: products.filter((product) => product.category === category),
      }))
      .filter((group) => group.products.length > 0);
  }, [activeCategory, filtered]);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categoryFilters.map((f) => (
          <button
            key={f.id}
            id={`filter-${f.id}`}
            onClick={() => setActiveCategory(f.id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeCategory === f.id
                ? 'bg-[#06315B] text-white shadow-lg'
                : 'bg-white border-2 border-gray-200 text-gray-600 hover:border-[#06315B] hover:text-[#06315B]'
            }`}
          >
            {f.label}
            <span
              className={`ml-2 text-xs ${
                activeCategory === f.id ? 'text-amber-300' : 'text-gray-400'
              }`}
            >
              {f.id === 'all' ? products.length : products.filter((p) => p.category === f.id).length}
            </span>
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-gray-500 text-sm mb-6">
        Showing <span className="font-semibold text-[#06315B]">{filtered.length}</span>{' '}
        {filtered.length === 1 ? 'product' : 'products'}
      </p>

      {/* Products grouped by category so related models always stay together */}
      <div className="space-y-14" aria-label="Product range">
        {productGroups.map((group) => (
          <section key={group.category} aria-labelledby={`product-group-${group.category}`}>
            <div className="mb-6 flex items-center gap-4">
              <div>
                <h2 id={`product-group-${group.category}`} className="text-xl font-extrabold text-[#06315B]">
                  {categoryLabels[group.category]}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  {group.products.length} {group.products.length === 1 ? 'product' : 'products'} in this range
                </p>
              </div>
              <div className="hidden h-px flex-1 bg-slate-200 sm:block" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {group.products.map((product) => (
                <ProductCard key={product.id} product={product} showDetails />
              ))}
            </div>
          </section>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">💡</div>
          <p className="text-gray-500">No products in this category yet.</p>
        </div>
      )}
    </div>
  );
}
