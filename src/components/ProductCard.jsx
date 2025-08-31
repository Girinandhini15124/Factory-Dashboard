import React from 'react';

import { MapPin, Calendar, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onOffer }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      {/* Product Image */}
      <div className="relative h-48 bg-gradient-to-br from-green-100 to-green-200">
        <img
          src={product.image || `https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg?auto=compress&cs=tinysrgb&w=400`}
          alt={product.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white bg-opacity-90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-green-700">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="w-4 h-4 mr-2 text-green-500" />
            <span>{product.location}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2 text-green-500" />
            <span>Available: {product.availableDate}</span>
          </div>
          
          <div className="flex items-center text-sm">
            <DollarSign className="w-4 h-4 mr-2 text-green-500" />
            <span className="font-semibold text-green-700">
              ${product.pricePerUnit}/{product.unit}
            </span>
          </div>
        </div>

        {/* Quantity */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">Quantity Available:</span>
          <span className="font-medium text-gray-900">
            {product.quantity} {product.unit}
          </span>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-2xl text-sm font-medium transition-colors"
          >
            View Details
          </Link>
          <button
            onClick={() => onOffer(product)}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-2xl text-sm font-medium transition-colors"
          >
            Make Offer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;