import React from 'react';

export default function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={onClick}
      className="product-card group cursor-pointer"
    >
      {/* Image */}
      {product.imageUrl && (
        <img
          src={`/api${product.imageUrl}`}
          alt={product.title}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2 line-clamp-2">
          {product.title}
        </h3>
        
        <p className="mb-2 text-2xl font-extrabold text-blue-700">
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
