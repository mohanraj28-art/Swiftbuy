import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { ShoppingBag, Star, ShieldCheck, Truck, RotateCcw, Building2 } from 'lucide-react';
import AddToCartButton from '@/components/AddToCartButton';
import ReviewSystem from '@/components/ReviewSystem';

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      seller: true,
      category: true,
      reviews: {
        include: { user: true },
        orderBy: { createdAt: 'desc' }
      }
    }
  });

  if (!product) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: Image Gallery */}
        <div className="sticky top-24 space-y-4">
          <div className="aspect-square bg-gray-50 rounded-[40px] overflow-hidden border border-gray-100 shadow-2xl shadow-gray-100">
            {product.imageUrl ? (
              <img 
                src={product.imageUrl} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                alt={product.title} 
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <ShoppingBag className="w-20 h-20" />
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-indigo-50 text-indigo-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                {product.category?.name || 'Curated Item'}
              </span>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                <Star className="w-4 h-4 fill-amber-500" />
                {product.averageRating.toFixed(1)}
                <span className="text-gray-400 font-medium ml-1">({product.reviews.length} reviews)</span>
              </div>
            </div>
            <h1 className="text-5xl font-black tracking-tight text-gray-900">{product.title}</h1>
            <p className="text-lg text-gray-500 leading-relaxed">{product.description}</p>
          </div>

          <div className="bg-gray-50 p-8 rounded-[32px] space-y-6">
            <div className="flex items-baseline gap-4">
              {product.discountPrice ? (
                <>
                  <span className="text-5xl font-black text-gray-900">${product.discountPrice.toFixed(2)}</span>
                  <span className="text-xl text-gray-400 line-through font-bold">${product.price.toFixed(2)}</span>
                  <span className="bg-green-100 text-green-700 text-xs font-black px-2 py-1 rounded-lg">
                    SAVE {Math.round((1 - product.discountPrice / product.price) * 100)}%
                  </span>
                </>
              ) : (
                <span className="text-5xl font-black text-gray-900">${product.price.toFixed(2)}</span>
              )}
            </div>

            <AddToCartButton product={product} />

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100">
                <Truck className="w-5 h-5 text-indigo-500" />
                <span className="text-xs font-bold text-gray-600">Free Express Shipping</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100">
                <RotateCcw className="w-5 h-5 text-indigo-500" />
                <span className="text-xs font-bold text-gray-600">30-Day Easy Returns</span>
              </div>
            </div>
          </div>

          <div className="p-6 border border-gray-100 rounded-3xl flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Sold By</p>
                <p className="font-bold text-gray-900">{product.seller.businessName || product.seller.name || 'SwiftBuy Seller'}</p>
              </div>
            </div>
            <ShieldCheck className="w-6 h-6 text-green-500" />
          </div>
        </div>
      </div>

      <div className="mt-24 max-w-3xl">
        <ReviewSystem productId={product.id} currentReviews={product.reviews} />
      </div>
    </div>
  );
}
