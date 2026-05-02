import prisma from '@/lib/prisma';
import Link from 'next/link';
import { ShoppingBag, Image as ImageIcon, Search, Star } from 'lucide-react';
import QuickAddButton from '@/components/QuickAddButton';

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const categoryId = (await searchParams).category;
  const searchTerm = (await searchParams).search || '';

  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });

  const products = await prisma.product.findMany({
    where: {
      AND: [
        searchTerm ? {
          OR: [
            { title: { contains: searchTerm, mode: 'insensitive' } },
            { description: { contains: searchTerm, mode: 'insensitive' } }
          ]
        } : {}
      ]
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-700">
      <header className="space-y-4">
        <h1 className="text-5xl font-black tracking-tighter text-gray-900">Explore SwiftBuy</h1>
        <p className="text-xl text-gray-500 max-w-2xl font-medium">Curated collections from our top verified sellers.</p>
      </header>

      {/* Filter Bar */}
      <div className="sticky top-20 z-30 bg-white/80 backdrop-blur-md py-4 -mx-4 px-4 flex flex-col md:flex-row gap-6 border-b border-gray-100">
        <div className="flex-grow relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <form action="/shop" method="GET">
            <input 
              name="search"
              defaultValue={searchTerm}
              placeholder="Search for items, brands, or styles..." 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-medium"
            />
          </form>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <Link 
            href="/shop" 
            className={`px-6 py-4 rounded-2xl text-sm font-bold whitespace-nowrap transition-all
              ${!categoryId ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
          >
            All Items
          </Link>
          {categories.map((cat) => (
            <Link 
              key={cat.id}
              href={`/shop?category=${cat.id}`}
              className={`px-6 py-4 rounded-2xl text-sm font-bold whitespace-nowrap transition-all
                ${categoryId === cat.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="group flex flex-col h-full bg-white rounded-3xl border border-transparent hover:border-gray-100 hover:shadow-2xl hover:shadow-gray-100 transition-all duration-500 p-2">
            <Link href={`/products/${product.id}`} className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-100">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-gray-400">
                  <ImageIcon className="h-12 w-12" />
                </div>
              )}
              {product.discountPrice && (
                <div className="absolute top-4 left-4 bg-green-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  Sale
                </div>
              )}
              <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <QuickAddButton product={product} />
              </div>
            </Link>

            <div className="p-4 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-1">
                <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                  {product.category?.name || 'Item'}
                </p>
                {product.averageRating !== undefined && (
                  <div className="flex items-center gap-1 text-[10px] font-bold text-amber-500">
                    <Star className="w-3 h-3 fill-amber-500" />
                    {product.averageRating.toFixed(1)}
                  </div>
                )}
              </div>
              <h3 className="text-lg font-black text-gray-900 group-hover:text-indigo-600 transition-colors">
                {product.title}
              </h3>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2 h-10">{product.description}</p>
              
              <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                <div className="flex flex-col">
                  {product.discountPrice ? (
                    <>
                      <span className="text-xl font-black text-gray-900">${product.discountPrice.toFixed(2)}</span>
                      <span className="text-xs text-gray-400 line-through">${product.price.toFixed(2)}</span>
                    </>
                  ) : (
                    <span className="text-xl font-black text-gray-900">${product.price.toFixed(2)}</span>
                  )}
                </div>
                {product.stock <= 5 && product.stock > 0 && (
                  <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                    Only {product.stock} left!
                  </span>
                )}
                {product.stock === 0 && (
                  <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                    Out of Stock
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
