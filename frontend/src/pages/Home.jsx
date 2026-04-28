import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import AISmartSearchBar from '../components/AISmartSearchBar';
import { productService } from '../services';
import { useProductStore } from '../context/productStore';
import toast from 'react-hot-toast';
import { handleApiError } from '../utils/helpers';

export default function Home() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(false);
  const { products, setProducts } = useProductStore();
  const navigate = useNavigate();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const response = await productService.getAllProducts();
      setProducts(response.data);
    } catch (error) {
      toast.error(handleApiError(error));
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchKeyword.trim()) {
      loadProducts();
      return;
    }

    setLoading(true);
    try {
      const response = await productService.searchProducts(searchKeyword);
      setProducts(response.data);
    } catch (error) {
      toast.error(handleApiError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent">
      {/* Search Section */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 py-10 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="mb-2 text-3xl font-extrabold md:text-4xl">Temukan Barang Bekas Favorit Anda</h1>
          <p className="mb-6 text-blue-50">Marketplace kampus dengan transaksi lebih cepat, aman, dan transparan.</p>
          
          {/* AI Smart Search */}
          <AISmartSearchBar 
            onResults={(results) => setProducts(results)}
          />

          {/* Regular Search Fallback */}
          <form onSubmit={handleSearch} className="flex flex-col gap-2 sm:flex-row mt-4">
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="Atau cari dengan keyword biasa..."
              className="flex-1 rounded-xl border border-white/30 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            />
            <button
              type="submit"
              className="btn-like rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-800"
            >
              Cari
            </button>
            {searchKeyword && (
              <button
                type="button"
                onClick={() => {
                  setSearchKeyword('');
                  loadProducts();
                }}
                className="btn-like rounded-xl bg-white/20 px-6 py-3 font-semibold text-white hover:bg-white/30"
              >
                Reset
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="panel text-center py-12">
            <p className="text-lg text-gray-600">Memuat data...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="panel text-center py-12">
            <p className="text-lg text-gray-600">Belum ada barang yang dijual</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => navigate(`/product/${product.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
