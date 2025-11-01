import React, { useState, useEffect } from 'react';

const ARView = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [detectedProducts, setDetectedProducts] = useState([]);
  const [animationPhase, setAnimationPhase] = useState(0);

  // Mock products for AR placement
  const mockProducts = [
    { id: 1, name: "Samsung 65\" TV", price: "$599.99", x: 20, y: 30, confidence: 95 },
    { id: 2, name: "Nike Air Max", price: "$89.99", x: 70, y: 60, confidence: 88 },
    { id: 3, name: "iPhone 15 Pro", price: "$999.99", x: 45, y: 25, confidence: 92 },
    { id: 4, name: "KitchenAid Mixer", price: "$279.99", x: 15, y: 70, confidence: 90 }
  ];

  // Simulate scanning animation
  useEffect(() => {
    let interval;
    if (isScanning) {
      interval = setInterval(() => {
        setAnimationPhase(prev => (prev + 1) % 4);
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  const handleScanProduct = () => {
    setIsScanning(true);
    setDetectedProducts([]);
    
    // Simulate product detection over time
    setTimeout(() => {
      setDetectedProducts([mockProducts[0]]);
    }, 1000);
    
    setTimeout(() => {
      setDetectedProducts([mockProducts[0], mockProducts[1]]);
    }, 2000);
    
    setTimeout(() => {
      setDetectedProducts([mockProducts[0], mockProducts[1], mockProducts[2]]);
    }, 3000);
    
    setTimeout(() => {
      setDetectedProducts(mockProducts);
      setIsScanning(false);
    }, 4000);
  };

  const resetView = () => {
    setIsScanning(false);
    setDetectedProducts([]);
    setAnimationPhase(0);
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* AR Camera View Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        {/* Simulated camera grid overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-12 grid-rows-8 h-full w-full">
            {Array.from({ length: 96 }).map((_, i) => (
              <div key={i} className="border border-blue-500 border-opacity-30"></div>
            ))}
          </div>
        </div>
        
        {/* Scanning overlay effects */}
        {isScanning && (
          <>
            {/* Scanning line */}
            <div 
              className="absolute w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse"
              style={{ 
                top: `${20 + (animationPhase * 15)}%`,
                transition: 'top 0.5s ease-in-out'
              }}
            ></div>
            
            {/* Corner brackets */}
            <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-blue-400 animate-pulse"></div>
            <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-blue-400 animate-pulse"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-blue-400 animate-pulse"></div>
            <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-blue-400 animate-pulse"></div>
          </>
        )}
      </div>

      {/* Header */}
      <div className="relative z-10 bg-gradient-to-b from-black to-transparent p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">AR</span>
            </div>
            <h1 className="text-white text-2xl font-bold">Walmart AR Shopping</h1>
          </div>
          
          <div className="flex items-center space-x-2 text-white text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Live</span>
          </div>
        </div>
      </div>

      {/* Main AR Content Area */}
      <div className="relative z-10 flex-1 p-6">
        {/* Coming Soon Banner */}
        <div className="text-center mb-8">
          <div className="inline-block bg-blue-600 bg-opacity-90 backdrop-blur-sm rounded-full px-6 py-3 mb-4">
            <h2 className="text-white text-xl font-bold">AR Navigation Coming Soon</h2>
          </div>
          <p className="text-blue-200 text-sm max-w-md mx-auto">
            Experience the future of shopping with augmented reality product discovery and navigation
          </p>
        </div>

        {/* Product Placement Mockups */}
        <div className="relative w-full h-96">
          {detectedProducts.map((product, index) => (
            <div
              key={product.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 animate-fadeIn"
              style={{ 
                left: `${product.x}%`, 
                top: `${product.y}%`,
                animationDelay: `${index * 0.3}s`
              }}
            >
              {/* Product Detection Box */}
              <div className="relative">
                {/* Bounding box */}
                <div className="w-32 h-24 border-2 border-blue-400 rounded-lg bg-blue-500 bg-opacity-20 backdrop-blur-sm p-2 animate-pulse">
                  <div className="w-full h-full bg-gradient-to-br from-blue-300 to-blue-600 rounded opacity-60 flex items-center justify-center">
                    <span className="text-white text-lg">📦</span>
                  </div>
                </div>
                
                {/* Product Info Tag */}
                <div className="absolute -top-2 -right-2 bg-white rounded-lg shadow-lg p-2 min-w-max">
                  <div className="text-xs font-semibold text-gray-900">{product.name}</div>
                  <div className="text-sm font-bold text-blue-600">{product.price}</div>
                  <div className="text-xs text-green-600">{product.confidence}% match</div>
                </div>
                
                {/* Confidence indicator */}
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Placeholder boxes when not scanning */}
          {!isScanning && detectedProducts.length === 0 && (
            <>
              <div className="absolute top-1/4 left-1/4 w-24 h-20 border-2 border-dashed border-gray-500 rounded-lg flex items-center justify-center">
                <span className="text-gray-500 text-sm">Product</span>
              </div>
              <div className="absolute top-1/2 right-1/4 w-28 h-24 border-2 border-dashed border-gray-500 rounded-lg flex items-center justify-center">
                <span className="text-gray-500 text-sm">Product</span>
              </div>
              <div className="absolute bottom-1/4 left-1/3 w-20 h-16 border-2 border-dashed border-gray-500 rounded-lg flex items-center justify-center">
                <span className="text-gray-500 text-sm">Product</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 bg-gradient-to-t from-black to-transparent p-6">
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleScanProduct}
            disabled={isScanning}
            className={`px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 ${
              isScanning 
                ? 'bg-gray-600 text-gray-300 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 text-white hover:scale-105 shadow-lg shadow-blue-500/50'
            }`}
          >
            {isScanning ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Scanning...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <span>📱</span>
                <span>Scan Product</span>
              </div>
            )}
          </button>
          
          {detectedProducts.length > 0 && (
            <button
              onClick={resetView}
              className="px-6 py-4 rounded-full bg-gray-700 hover:bg-gray-600 text-white font-medium transition-all duration-300"
            >
              Reset View
            </button>
          )}
        </div>
        
        {/* Status Information */}
        <div className="text-center mt-4">
          <div className="text-white text-sm space-y-1">
            <div>Products Detected: <span className="font-bold text-blue-400">{detectedProducts.length}</span></div>
            {isScanning && (
              <div className="text-blue-300 animate-pulse">
                AI scanning environment...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Feature Pills */}
      <div className="absolute top-24 right-6 space-y-2 z-10">
        <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-full px-3 py-1 text-white text-xs">
          🎯 Object Detection
        </div>
        <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-full px-3 py-1 text-white text-xs">
          💰 Price Overlay
        </div>
        <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-full px-3 py-1 text-white text-xs">
          📍 Store Navigation
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ARView;