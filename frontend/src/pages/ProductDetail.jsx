import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AIProductChat from '../components/AIProductChat';
import { productService } from '../services';
import { handleApiError, formatCurrency } from '../utils/helpers';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  useEffect(() => {
    loadProductDetail();
  }, [id]);

  const loadProductDetail = async () => {
    setLoading(true);
    try {
      const response = await productService.getProductById(id);
      setProduct(response.data);
    } catch (error) {
      toast.error(handleApiError(error));
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-lg text-gray-600">Memuat data...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-lg text-gray-600">Barang tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent py-8">
      <div className="max-w-4xl mx-auto px-4">
        <button
          onClick={handleBack}
          className="interactive mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 shadow-sm hover:border-blue-300 hover:text-blue-700 hover:shadow"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Kembali ke daftar barang
        </button>

        <div className="panel overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
            {/* Image */}
            <div>
              {product.imageUrl && (
                <img
                  src={`/api${product.imageUrl}`}
                  alt={product.title}
                  className="h-96 w-full rounded-xl object-cover shadow-sm"
                />
              )}
            </div>

            {/* Details */}
            <div className="space-y-4">
              <h1 className="text-4xl font-bold">{product.title}</h1>

              <div className="text-4xl font-extrabold text-blue-700">
                {formatCurrency(product.price || 0)}
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold text-lg mb-2">Informasi Penjual</h3>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">{product.sellerName}</span>
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-mono">{product.sellerPhone}</span>
                </p>
                <p className="text-gray-700">{product.location}</p>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold text-lg mb-2">Deskripsi</h3>
                <p className="text-gray-700 whitespace-pre-wrap">
                  {product.description || 'Tidak ada deskripsi'}
                </p>
              </div>

              <div className="border-t pt-4">
                <div className="flex gap-3">
                  <a
                    href={`https://wa.me/${product.sellerPhone?.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-like flex-1 rounded-xl bg-emerald-600 py-3 text-center font-semibold text-white shadow-sm hover:bg-emerald-700 hover:shadow-lg"
                  >
                    Hubungi via WhatsApp
                  </a>
                  <a
                    href={`tel:${product.sellerPhone}`}
                    className="btn-like flex-1 rounded-xl bg-blue-600 py-3 text-center font-semibold text-white shadow-sm hover:bg-blue-700 hover:shadow-lg"
                  >
                    Hubungi via Telepon
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Chat Assistant */}
        <AIProductChat 
          productId={product.id}
          productTitle={product.title}
          productSpec={product.description}
        />
      </div>
    </div>
  );
}
