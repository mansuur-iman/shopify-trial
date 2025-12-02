import { useState } from "react";
import { useCart } from "./helper/useCart";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, total, cart } = useCart();

  const [loadingItems, setLoadingItems] = useState({});

  const handleUpdateQuantity = async (id, quantity) => {
    setLoadingItems((prev) => ({ ...prev, [id]: true }));
    try {
      await updateQuantity(id, quantity);
    } finally {
      setLoadingItems((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleRemoveItem = async (id) => {
    setLoadingItems((prev) => ({ ...prev, [id]: true }));
    try {
      await removeFromCart(id);
    } finally {
      setLoadingItems((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleCheckout = () => {
    if (!cartItems.length || !cart?.checkoutUrl) return;
    window.location.href = cart.checkoutUrl;
  };

  if (!cartItems.length)
    return <p className="text-center mt-10 text-gray-500">Your cart is empty.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {cartItems.map((item) => {
        const isLoading = loadingItems[item.id] || false;
        return (
          <div key={item.id} className="flex justify-between items-center p-4 border rounded opacity-90">
            <div className="flex items-center gap-4">
              {item.image && <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded" />}
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-gray-500">${item.price}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                className="px-2 py-1 bg-gray-300 rounded"
                disabled={item.quantity <= 1 || isLoading}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                className="px-2 py-1 bg-gray-300 rounded"
                disabled={isLoading}
              >
                +
              </button>
              <button
                onClick={() => handleRemoveItem(item.id)}
                className="px-2 py-1 bg-red-500 text-white rounded"
                disabled={isLoading}
              >
                {isLoading ? "..." : "Remove"}
              </button>
            </div>
          </div>
        );
      })}

      <div className="flex justify-between items-center text-lg font-semibold">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <button
        onClick={handleCheckout}
        className="mt-4 w-full py-3 bg-green-600 text-white rounded hover:bg-green-700 transition"
      >
        Proceed to Checkout
      </button>
      <button
        onClick={clearCart}
        className="mt-2 w-full py-2 bg-gray-400 text-white rounded hover:bg-gray-500 transition"
      >
        Clear Cart
      </button>
    </div>
  );
}
