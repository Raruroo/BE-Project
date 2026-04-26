import React from 'react';

export default function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer overflow-hidden"
    >
      {/* Image */}
      {product.imageUrl && (
        <img
          src={`http://localhost:8080/api${product.imageUrl}`}
          alt={product.title}
          className="w-full h-48 object-cover"
        />
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2 line-clamp-2">
          {product.title}
        </h3>
        
        <p className="text-2xl font-bold text-blue-600 mb-2">
          Rp {product.price?.toLocaleString('id-ID')}
        </p>

        <p className="text-sm text-gray-600 mb-2">{product.location}</p>

        <div className="border-t pt-2">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">{product.sellerName}</span>
          </p>
          <p className="text-sm text-gray-600">{product.sellerPhone}</p>
        </div>
      </div>
    </div>
  );
}
