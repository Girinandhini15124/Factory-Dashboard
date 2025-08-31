import React from 'react';

import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, 
  Calendar, 
  Package, 
  DollarSign, 
  Star, 
  MessageSquare,
  Phone,
  Mail,
  Shield,
  Truck,
  ChevronLeft
} from 'lucide-react';
import OfferModal from '../components/OfferModal';
import RatingForm from '../components/RatingForm';

const ProductDetails = () => {
  const { id } = useParams();
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Mock product data - in real app this would come from API
  const product = {
    id: 1,
    title: 'Premium Wheat Straw Bales',
    description: 'High-quality wheat straw bales, properly dried and stored in covered facilities. These bales are perfect for various industrial applications including packaging materials, biofuel production, construction materials, and more. Our wheat straw is harvested using modern equipment and processed under strict quality control standards.',
    category: 'Straw',
    quantity: 500,
    unit: 'bales',
    pricePerUnit: 8,
    location: 'Sacramento, CA',
    availableDate: '2024-02-01',
    qualityGrade: 'A',
    moistureContent: '12%',
    farmer: {
      id: 1,
      name: 'John Smith',
      farmName: 'Smith Family Farm',
      location: 'Sacramento, CA',
      rating: 4.8,
      totalReviews: 24,
      joinedDate: '2022-03-15',
      verified: true,
    },
    images: [
      'https://images.pexels.com/photos/265216/pexels-photo-265216.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    specifications: {
      'Harvest Date': 'October 2023',
      'Storage Conditions': 'Covered, dry storage',
      'Bale Weight': '20-25 kg per bale',
      'Bale Dimensions': '80cm x 40cm x 40cm',
      'Moisture Content': '12%',
      'Quality Grade': 'Grade A',
    },
    reviews: [
      {
        id: 1,
        factoryName: 'EcoPack Industries',
        rating: 5,
        comment: 'Excellent quality straw bales. Perfect moisture content and very clean. Will definitely order again.',
        date: '2024-01-10',
      },
      {
        id: 2,
        factoryName: 'GreenTech Materials',
        rating: 4,
        comment: 'Good quality product, delivered on time. Minor variation in bale sizes but overall satisfied.',
        date: '2024-01-05',
      },
    ],
  };

  const handleOfferClick = () => {
    setShowOfferModal(true);
  };

  const handleContactFarmer = () => {
    // Mock contact functionality
    alert('Contact information sent to your email!');
  };

  const handleRateProduct = () => {
    setShowRatingModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/listings"
          className="inline-flex items-center text-green-600 hover:text-green-500 mb-6 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to Listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-md">
              <img
                src={product.images[currentImageIndex]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    currentImageIndex === index ? 'border-green-500' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {product.category}
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <div className="flex items-center text-green-600 mb-2">
                  <DollarSign className="w-5 h-5 mr-2" />
                  <span className="font-medium">Price</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  ${product.pricePerUnit}
                  <span className="text-base font-normal text-gray-500">/{product.unit}</span>
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <div className="flex items-center text-green-600 mb-2">
                  <Package className="w-5 h-5 mr-2" />
                  <span className="font-medium">Available</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {product.quantity} {product.unit}
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <div className="flex items-center text-green-600 mb-2">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span className="font-medium">Location</span>
                </div>
                <p className="text-gray-900 font-medium">{product.location}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <div className="flex items-center text-green-600 mb-2">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">Available From</span>
                </div>
                <p className="text-gray-900 font-medium">
                  {new Date(product.availableDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleOfferClick}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-2xl font-medium transition-colors"
              >
                Make an Offer
              </button>
              <button
                onClick={handleContactFarmer}
                className="flex-1 border border-green-500 text-green-600 hover:bg-green-50 py-3 px-6 rounded-2xl font-medium transition-colors"
              >
                Contact Farmer
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Specifications */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Product Specifications</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">{key}</span>
                    <span className="font-medium text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Customer Reviews</h2>
                <button
                  onClick={handleRateProduct}
                  className="text-green-600 hover:text-green-500 text-sm font-medium"
                >
                  Write a Review
                </button>
              </div>

              <div className="space-y-4">
                {product.reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{review.factoryName}</h4>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Farmer Profile */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">About the Farmer</h3>
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-semibold text-lg">
                    {product.farmer.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium text-gray-900">{product.farmer.name}</h4>
                    {product.farmer.verified && (
                      <Shield className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{product.farmer.farmName}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Rating</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{product.farmer.rating}</span>
                    <span className="text-gray-500">({product.farmer.totalReviews} reviews)</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Location</span>
                  <span className="font-medium">{product.farmer.location}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Member Since</span>
                  <span className="font-medium">
                    {new Date(product.farmer.joinedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex space-x-2 mt-6">
                <button className="flex-1 flex items-center justify-center py-2 px-3 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                  <Phone className="w-4 h-4 mr-1" />
                  Call
                </button>
                <button className="flex-1 flex items-center justify-center py-2 px-3 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                  <Mail className="w-4 h-4 mr-1" />
                  Email
                </button>
                <button className="flex-1 flex items-center justify-center py-2 px-3 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                  <MessageSquare className="w-4 h-4 mr-1" />
                  Chat
                </button>
              </div>
            </div>

            {/* Trust & Safety */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Trust & Safety</h3>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-700">Verified Farmer</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Package className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-700">Quality Guaranteed</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Truck className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-700">Reliable Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <OfferModal
        isOpen={showOfferModal}
        onClose={() => setShowOfferModal(false)}
        product={product}
      />

      <RatingForm
        isOpen={showRatingModal}
        onClose={() => setShowRatingModal(false)}
        farmer={product.farmer}
      />
    </div>
  );
};

export default ProductDetails;