import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productService } from '../services';
import { handleApiError, formatCurrency } from '../utils/helpers';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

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
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-blue-600 hover:underline flex items-center gap-2"
        >
          ← Kembali
        </button>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
            {/* Image */}
            <div>
              {product.imageUrl && (
                <img
                  src={`http://localhost:8080/api${product.imageUrl}`}
                  alt={product.title}
                  className="w-full h-96 object-cover rounded-lg"
                />
              )}
            </div>

            {/* Details */}
            <div className="space-y-4">
              <h1 className="text-4xl font-bold">{product.title}</h1>

              <div className="text-4xl font-bold text-blue-600">
                Rp {product.price?.toLocaleString('id-ID')}
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold text-lg mb-2">Informasi Penjual</h3>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">{product.sellerName}</span>
                </p>
                <p className="text-gray-700 mb-1">
                  📱 <span className="font-mono">{product.sellerPhone}</span>
                </p>
                <p className="text-gray-700">📍 {product.location}</p>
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
                    className="flex-1 bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition text-center"
                  >
                    💬 Hubungi via WhatsApp
                  </a>
                  <a
                    href={`tel:${product.sellerPhone}`}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
                  >
                    📞 Hubungi
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
