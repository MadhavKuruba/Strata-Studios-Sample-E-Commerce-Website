'use client';

import { useState, useMemo } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import ProductFilter from '@/components/product/ProductFilter';
import { SAMPLE_PRODUCTS, CATEGORIES, PRICE_RANGES } from '@/lib/constants';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');

  const filteredProducts = useMemo(() => {
    return SAMPLE_PRODUCTS.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // Price filter
      if (selectedPriceRange !== 'all') {
        const priceRange = PRICE_RANGES.find((range) => range.id === selectedPriceRange);
        if (priceRange && (product.price < priceRange.min || product.price > priceRange.max)) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, selectedPriceRange]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Products
            </h1>
            <p className="text-xl text-gray-600">
              Discover our complete collection of premium eco-friendly products. 
              All items shown are placeholder products for demonstration purposes.
            </p>
          </div>

          {/* Filters */}
          <ProductFilter
            categories={CATEGORIES}
            priceRanges={PRICE_RANGES}
            selectedCategory={selectedCategory}
            selectedPriceRange={selectedPriceRange}
            onCategoryChange={setSelectedCategory}
            onPriceRangeChange={setSelectedPriceRange}
          />

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Showing {filteredProducts.length} of {SAMPLE_PRODUCTS.length} products
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No products match your current filters. Try adjusting your selection.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}