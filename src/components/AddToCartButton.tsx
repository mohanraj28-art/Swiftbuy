'use client';

import { useCart } from '@/context/CartContext';
import { ShoppingBag } from 'lucide-react';

export default function AddToCartButton({ product }: { product: any }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    // Optional: add a toast or visual feedback
    alert(`${product.title} added to cart!`);
  };

  return (
    <button 
      onClick={handleAdd}
      disabled={product.stock === 0}
      className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50 disabled:grayscale"
    >
      <ShoppingBag className="w-6 h-6" />
      {product.stock > 0 ? 'Add to Shopping Cart' : 'Out of Stock'}
    </button>
  );
}
