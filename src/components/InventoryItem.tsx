'use client';

import { useState } from 'react';
import { updateProduct, deleteProduct } from '@/app/seller/actions';
import { Edit2, Trash2, X, Check } from 'lucide-react';

export default function InventoryItem({ product, categories, currentUserId }: { product: any, categories: any[], currentUserId: string }) {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const canEdit = product.sellerId === currentUserId;

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    setLoading(true);
    try {
      await deleteProduct(product.id);
    } catch (err) {
      alert('Failed to delete product');
    } finally {
      setLoading(false);
    }
  };

  const isLowStock = product.stock <= product.lowStockThreshold;

  if (isEditing) {
    return (
      <li className="p-6 bg-indigo-50/50 transition-colors">
        <form action={async (formData) => {
          setLoading(true);
          try {
            await updateProduct(product.id, formData);
            setIsEditing(false);
          } catch (err) {
            alert('Failed to update product');
          } finally {
            setLoading(false);
          }
        }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              name="title" 
              defaultValue={product.title} 
              className="p-2 rounded-lg border border-gray-300 w-full font-semibold"
              placeholder="Product Name"
              required
            />
            <select name="categoryId" defaultValue={product.categoryId} className="p-2 rounded-lg border border-gray-300 w-full text-sm">
              <option value="">No Category</option>
              {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              name="imageUrl" 
              defaultValue={product.imageUrl} 
              className="p-2 rounded-lg border border-gray-300 w-full text-sm"
              placeholder="Image URL"
            />
            <div className="flex gap-2">
              <input 
                name="price" 
                type="number" 
                step="0.01" 
                defaultValue={product.price} 
                className="p-2 rounded-lg border border-gray-300 w-full text-sm font-bold"
                placeholder="Price"
                required
              />
              <input 
                name="discountPrice" 
                type="number" 
                step="0.01" 
                defaultValue={product.discountPrice} 
                className="p-2 rounded-lg border border-gray-300 w-full text-sm text-green-600"
                placeholder="Discount Price (Optional)"
              />
            </div>
          </div>
          <textarea 
            name="description" 
            defaultValue={product.description} 
            className="p-2 rounded-lg border border-gray-300 w-full text-sm"
            placeholder="Description"
            rows={2}
            required
          />
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Stock:</span>
              <input 
                name="stock" 
                type="number" 
                defaultValue={product.stock} 
                className="p-2 rounded-lg border border-gray-300 w-24 text-sm"
                required
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Threshold:</span>
              <input 
                name="lowStockThreshold" 
                type="number" 
                defaultValue={product.lowStockThreshold} 
                className="p-2 rounded-lg border border-gray-300 w-24 text-sm"
                title="Alert when stock falls below this"
              />
            </div>
            <div className="flex-grow"></div>
            <button 
              type="button" 
              onClick={() => setIsEditing(false)}
              className="p-2 text-gray-500 hover:bg-white rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition-all shadow-md disabled:opacity-50"
            >
              <Check className="w-5 h-5" />
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className="p-6 hover:bg-gray-50 transition-colors flex justify-between items-center group">
      <div className="flex items-center gap-4">
        {product.imageUrl && (
          <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
            <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
            {isLowStock && (
              <div className="absolute top-0 right-0 bg-red-500 w-3 h-3 rounded-full border-2 border-white animate-pulse" title="Low Stock!" />
            )}
          </div>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-gray-900">{product.title}</h3>
            {product.category && (
              <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                {product.category.name}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1 line-clamp-1 max-w-md">{product.description}</p>
          <div className="flex gap-4 mt-2 text-sm font-medium">
            <div className="flex items-center gap-2">
              {product.discountPrice ? (
                <>
                  <span className="text-green-600 font-bold">${product.discountPrice.toFixed(2)}</span>
                  <span className="text-gray-400 line-through text-xs">${product.price.toFixed(2)}</span>
                </>
              ) : (
                <span className="text-indigo-600">${product.price.toFixed(2)}</span>
              )}
            </div>
            <span className={`flex items-center gap-1 ${isLowStock ? 'text-red-600 font-bold' : 'text-gray-600'}`}>
              Stock: {product.stock} {isLowStock && <span className="text-[10px] bg-red-100 px-1 rounded">LOW</span>}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
        {canEdit ? (
          <>
            <button 
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
              title="Edit Product"
            >
              <Edit2 className="w-5 h-5" />
            </button>
            <button 
              onClick={handleDelete}
              disabled={loading}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              title="Delete Product"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </>
        ) : (
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mr-2">Read Only</span>
        )}
      </div>
    </li>
  );
}
