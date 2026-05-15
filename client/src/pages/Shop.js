import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI } from '../api/endpoints';
import ProductGrid from '../components/ProductGrid';
import CategoryBar from '../components/CategoryBar';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await productAPI.getAll(category);
        setProducts(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  const categories = ['All', 'Electronics', 'Clothing', 'Books'];

  return (
    <div className="max-w-7xl mx-auto px-8 py-[120px]">
      <div className="mb-10">
        <p className="text-[14px] text-apple-gray mb-3">Store</p>
        <h1 className="text-[48px] md:text-[56px] font-semibold tracking-[-0.02em] text-apple-dark">{category ? category : 'All Products'}</h1>
        <CategoryBar
          categories={categories}
          selected={category || 'All'}
          onSelect={(cat) => setSearchParams(cat === 'All' ? {} : { category: cat })}
        />
      </div>

      {/* Loading State */}
      {loading && <p className="text-center text-apple-gray py-12">Loading products...</p>}

      {/* Error State */}
      {error && <p className="text-center text-red-600 py-12">Error: {error}</p>}

      {/* Products Grid */}
      {!loading && products.length > 0 && (
        <ProductGrid products={products} />
      )}

      {/* No Products */}
      {!loading && products.length === 0 && (
        <p className="text-center text-apple-gray py-12">No products found in this category</p>
      )}
    </div>
  );
}
