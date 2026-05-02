'use client';

import { toggleProductApproval, deleteProductByAdmin } from '@/app/admin/actions';
import { Package, ShieldCheck, ShieldAlert, Trash2, ExternalLink, Search } from 'lucide-react';
import { useState } from 'react';

export default function AdminProductModerator({ products }: { products: any[] }) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const filtered = products.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.seller.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleToggle = async (productId: string, current: boolean) => {
    setLoadingId(productId);
    try {
      await toggleProductApproval(productId, current);
    } catch (err) {
      alert('Failed to update product approval');
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (productId: string) => {
    if (!confirm('Are you sure you want to PERMANENTLY remove this listing?')) return;
    setLoadingId(productId);
    try {
      await deleteProductByAdmin(productId);
    } catch (err) {
      alert('Failed to delete product');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Package className="w-6 h-6 text-indigo-500" />
          Product Moderation
        </h3>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search products or sellers..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-6 group">
            <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-gray-50 bg-gray-50">
              <img src={product.imageUrl} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-grow">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-gray-900">{product.title}</h4>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter
                  ${product.isApproved ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {product.isApproved ? 'Approved' : 'Pending Review'}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Seller: <span className="font-semibold text-gray-700">{product.seller.email}</span></p>
              <div className="flex gap-4 mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <span>Price: ${product.price}</span>
                <span>Stock: {product.stock}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleToggle(product.id, product.isApproved)}
                disabled={loadingId === product.id}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all disabled:opacity-50
                  ${product.isApproved ? 'bg-amber-50 text-amber-600 hover:bg-amber-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
              >
                {product.isApproved ? <><ShieldAlert className="w-4 h-4" /> Unapprove</> : <><ShieldCheck className="w-4 h-4" /> Approve</>}
              </button>
              <button 
                onClick={() => handleDelete(product.id)}
                disabled={loadingId === product.id}
                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
