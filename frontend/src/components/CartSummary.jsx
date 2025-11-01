import React from 'react';

const CartSummary = ({ cartItems = [] }) => {
  // Calculate total price
  const totalPrice = cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  // Calculate savings (example: 10% off total for demonstration)
  const originalPrice = totalPrice * 1.1;
  const savings = originalPrice - totalPrice;

  const handleCheckout = () => {
    alert('Redirecting to Walmart checkout...');
  };

  return (
    <div className="max-w-lg mx-auto bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 rounded-t-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Your Cart</h2>
          <div className="text-sm bg-blue-700 px-2 py-1 rounded">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
          </div>
        </div>
      </div>

      <div className="p-6">
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl text-gray-300 mb-4">🛒</div>
            <p className="text-gray-600 text-lg font-medium">Your cart is empty</p>
            <p className="text-gray-500 text-sm mt-2">Add items to get started</p>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="space-y-3 mb-6">
              {cartItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-base">{item.name}</h3>
                    <div className="flex items-center mt-1 text-sm text-gray-600">
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">
                        Qty: {item.quantity}
                      </span>
                      <span className="mx-2">•</span>
                      <span>${item.price.toFixed(2)} each</span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-bold text-lg text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pricing Summary */}
            <div className="border-t border-gray-200 pt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
                <span className="text-gray-900 font-medium">${originalPrice.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-sm text-green-600">
                <span>Savings:</span>
                <span className="font-medium">-${savings.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Estimated tax:</span>
                <span className="text-gray-900">$0.00</span>
              </div>
              
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-900">Total:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Checkout Section */}
            <div className="mt-6 space-y-3">
              <button
                onClick={handleCheckout}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-6 rounded-lg transition-colors duration-200 border-2 border-yellow-400 hover:border-yellow-500"
              >
                Continue to Checkout
              </button>
              
              <div className="text-center">
                <p className="text-xs text-gray-500">
                  Free shipping on orders $35+ or pickup today
                </p>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-center space-x-6 text-xs text-gray-500">
                <div className="flex items-center">
                  <span className="text-green-500 mr-1">✓</span>
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-500 mr-1">✓</span>
                  <span>Free returns</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-500 mr-1">✓</span>
                  <span>Price match</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartSummary;