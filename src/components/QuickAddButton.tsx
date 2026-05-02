'use client';

import { useCart } from '@/context/CartContext';
import { ShoppingBag } from 'lucide-react';

export default function QuickAddButton({ product }: { product: any }) {
  const { addToCart } = useCart();

  return (
    <button 
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        alert(`${product.title} added to cart!`);
      }}
      className="w-full bg-white/90 backdrop-blur-md text-gray-900 py-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-xl hover:bg-white transition-all"
    >
      <ShoppingBag className="w-4 h-4" /> Quick Add
    </button>
  );
}
