import { CheckCircle, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-in zoom-in duration-500">
      <div className="bg-green-100 p-6 rounded-full mb-6">
        <CheckCircle className="w-16 h-16 text-green-600" />
      </div>
      <h1 className="text-4xl font-extrabold text-gray-900">Order Confirmed!</h1>
      <p className="text-gray-500 mt-4 text-center max-w-md">
        Thank you for your purchase. We've sent a confirmation email and will update you when your items are shipped.
      </p>
      <div className="mt-10 flex gap-4">
        <Link href="/shop" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5" /> Continue Shopping
        </Link>
      </div>
    </div>
  );
}
