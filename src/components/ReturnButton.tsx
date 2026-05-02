'use client';

import { useState } from 'react';
import { requestReturn } from '@/app/orders/actions';
import { RotateCcw } from 'lucide-react';

export default function ReturnButton({ orderId }: { orderId: string }) {
  const [loading, setLoading] = useState(false);

  const handleReturn = async () => {
    if (!confirm('Are you sure you want to request a return for this order?')) return;
    
    setLoading(true);
    try {
      await requestReturn(orderId);
      alert('Return request submitted successfully.');
    } catch (error: any) {
      alert(error.message || 'Failed to request return');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleReturn}
      disabled={loading}
      className="flex items-center gap-2 text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors disabled:opacity-50"
    >
      <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
      {loading ? 'Processing...' : 'Request Return'}
    </button>
  );
}
