import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Recycle, Users, TrendingUp } from 'lucide-react';
import Header from '../components/Header'; // 👈 Add this import

const Home = () => {
  const features = [
    {
      icon: Leaf,
      title: 'Reduce Waste',
      description: 'Turn agricultural waste into valuable resources for industries.',
    },
    {
      icon: Users,
      title: 'Connect Communities',
      description: 'Bridge the gap between farmers and factories for mutual benefit.',
    },
    {
      icon: Recycle,
      title: 'Sustainable Solutions',
      description: 'Promote circular economy practices in agriculture.',
    },
    {
      icon: TrendingUp,
      title: 'Increase Income',
      description: 'Help farmers generate additional revenue from waste products.',
    },
  ];

  const stats = [
    { number: '10,000+', label: 'Farmers Connected' },
    { number: '500+', label: 'Factories Partnered' },
    { number: '50,000', label: 'Tons Waste Recycled' },
    { number: '95%', label: 'Satisfaction Rate' },
  ];

  return (
    <div className="min-h-screen">
      <Header /> {/* 👈 Header added here */}

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Transforming Agricultural
              <span className="text-green-500"> Waste </span>
              into Value
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Connect farmers and factories to create sustainable value chains, reduce waste, 
              and build a greener future for agriculture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl text-lg font-medium transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/listings"
                className="border border-green-500 text-green-600 hover:bg-green-50 px-8 py-4 rounded-2xl text-lg font-medium transition-colors inline-flex items-center justify-center"
              >
                Browse Listings
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Green Bridge?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We make it easy to turn agricultural waste into opportunities for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-green-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Making Real Impact
            </h2>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Numbers that show the difference we're making together.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-green-100 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of farmers and factories already creating value from agricultural waste.
          </p>
          <Link
            to="/register"
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl text-lg font-medium transition-all duration-300 transform hover:scale-105 inline-flex items-center"
          >
            Start Your Journey
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
