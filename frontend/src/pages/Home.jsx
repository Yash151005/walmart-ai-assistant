import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// ProductCard Component
const ProductCard = ({ product }) => (
  <div className="group bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition overflow-hidden">
    <div className="relative aspect-square bg-gray-50 flex items-center justify-center overflow-hidden">
      <img 
        src={product.image || '/api/placeholder/300/300'} 
        alt={product.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        onError={(e) => {
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'flex';
        }}
      />
      <div className="hidden w-full h-full items-center justify-center bg-gray-100">
        <span className="text-5xl text-gray-400">📦</span>
      </div>
      {product.discount && (
        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
          -{product.discount}%
        </div>
      )}
    </div>
    <div className="p-4">
      <div className="mb-2">
        <span className="text-xs text-blue-600 font-medium uppercase tracking-wide">{product.category}</span>
      </div>
      <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 h-10">{product.name}</h3>
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-xl font-bold text-blue-600">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through ml-2">${product.originalPrice}</span>
          )}
        </div>
        {product.rating && (
          <div className="flex items-center text-xs">
            <span className="text-yellow-400">★</span>
            <span className="ml-1 font-medium">{product.rating}</span>
          </div>
        )}
      </div>
      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded transition-colors">
        Add to Cart
      </button>
    </div>
  </div>
);

// Header Component
const Header = () => (
  <header className="bg-white shadow-sm border-b sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-16 items-center">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">W</span>
        </div>
        <span className="text-2xl font-bold text-gray-900">Walmart</span>
      </div>

      <nav className="hidden md:flex space-x-8">
        <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium px-3 py-2 rounded-md hover:bg-gray-50 transition">Home</Link>
        <Link to="/assistant" className="text-gray-700 hover:text-blue-600 font-medium px-3 py-2 rounded-md hover:bg-gray-50 transition">AI Assistant</Link>
        <Link to="/ar-view" className="text-gray-700 hover:text-blue-600 font-medium px-3 py-2 rounded-md hover:bg-gray-50 transition">AR View</Link>
      </nav>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <input type="text" placeholder="Search products..." className="w-64 pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
        </div>
        <button className="relative p-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition">
          <span className="text-xl">🛒</span>
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">3</span>
        </button>
      </div>
    </div>
  </header>
);

// Mock API
const mockAxios = {
  get: async () => {
    await new Promise((r) => setTimeout(r, 1000));
    return {
      data: {
        products: [
          { id: 1, name: 'Samsung 65" QLED 4K Smart TV', price: 599.99, originalPrice: 899.99, rating: 4.5, category: 'Electronics', discount: 33, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=300&fit=crop' },
          { id: 2, name: 'Apple iPhone 15 Pro Max 256GB', price: 1199.99, rating: 4.8, category: 'Mobile Phones', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop' },
          { id: 3, name: 'Nike Air Max 270 Running Shoes', price: 89.99, originalPrice: 129.99, rating: 4.3, category: 'Footwear', discount: 31, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop' },
          { id: 4, name: 'KitchenAid Artisan Stand Mixer', price: 279.99, originalPrice: 399.99, rating: 4.7, category: 'Kitchen', discount: 30, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop' },
          { id: 5, name: 'Sony WH-1000XM5 Headphones', price: 349.99, rating: 4.6, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop' },
          { id: 6, name: 'Instant Pot Duo Plus 8-Quart', price: 79.99, originalPrice: 119.99, rating: 4.4, category: 'Kitchen', discount: 33, image: 'https://images.unsplash.com/photo-1585515656616-a43875d99c11?w=300&h=300&fit=crop' },
        ],
        categories: [
          { name: 'Electronics', count: 15420, icon: '📱' },
          { name: 'Home & Garden', count: 8930, icon: '🏠' },
          { name: 'Fashion', count: 12350, icon: '👕' },
          { name: 'Sports', count: 6780, icon: '⚽' },
          { name: 'Kitchen', count: 4560, icon: '🍳' },
          { name: 'Books', count: 23450, icon: '📚' },
        ],
      },
    };
  },
};

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await mockAxios.get('/api/products');
      setProducts(response.data.products);
      setCategories(response.data.categories);
    } catch (err) {
      setError('Failed to load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-6xl font-bold mb-6">Shop Smarter with <span className="block text-yellow-300">AI Assistant</span></h1>
          <p className="text-xl text-blue-100 mb-10">Discover personalized deals, get instant help, and experience the future of shopping with our intelligent assistant</p>
          <div className="flex gap-6 mb-16">
            <Link to="/assistant" className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-4 px-8 rounded-lg transition transform hover:scale-105 shadow-lg flex items-center gap-3">🤖 Try AI Assistant</Link>
            <Link to="/ar-view" className="bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-8 rounded-lg border-2 border-white/30 backdrop-blur-sm flex items-center gap-3">📱 Explore AR View</Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((c, i) => (
              <div key={i} className="group bg-white p-6 rounded-xl text-center border hover:shadow-lg transition">
                <div className="text-4xl mb-3 group-hover:scale-110 transform transition">{c.icon}</div>
                <h3 className="font-semibold text-sm">{c.name}</h3>
                <p className="text-xs text-gray-500">{c.count.toLocaleString()} items</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
          {loading && <p className="text-center py-16">Loading amazing products...</p>}
          {error && <p className="text-center py-16 text-red-500">{error}</p>}
          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"><span className="font-bold">W</span></div>
              <span className="text-xl font-bold ml-3">Walmart</span>
            </div>
            <p className="text-sm text-gray-400">Your trusted shopping companion with AI-powered assistance and unbeatable prices.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/assistant">AI Assistant</Link></li>
              <li><Link to="/ar-view">AR View</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Help Center</li>
              <li>Track Orders</li>
              <li>Returns</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4 text-2xl">
              <span className="cursor-pointer">📘</span>
              <span className="cursor-pointer">🐦</span>
              <span className="cursor-pointer">📷</span>
              <span className="cursor-pointer">📺</span>
            </div>
            <p className="text-sm text-gray-400">Follow us for the latest updates</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center text-gray-400">© 2025 Walmart Sparkathon AI Assistant</div>
      </footer>
    </div>
  );
};

export default Home;
