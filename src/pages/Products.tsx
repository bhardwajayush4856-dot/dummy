import { ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useSEO } from '../hooks/useSEO';

const PRODUCTS: Product[] = [
  // Sofas
  {
    id: 'p1',
    name: 'Velvet Cloud Sofa',
    price: 52999,
    description: 'Luxury seating with soft velvet fabric and deep comfort.',
    category: 'Sofas',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p2',
    name: 'Cozy Corner Sofa',
    price: 64999,
    description: 'Spacious L-shaped sofa for family spaces.',
    category: 'Sofas',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000'
  },
  // Beds
  {
    id: 'p3',
    name: 'Milano King Bed',
    price: 59999,
    description: 'Elegant wooden king-size bed with storage.',
    category: 'Beds',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p4',
    name: 'Dreamline Queen Bed',
    price: 42999,
    description: 'Comfortable queen-size bed with modern styling.',
    category: 'Beds',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1000'
  },
  // Tables
  {
    id: 'p5',
    name: 'Classic Coffee Table',
    price: 8999,
    description: 'Wooden coffee table with a sleek finish.',
    category: 'Tables',
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p6',
    name: 'Extendable Dining Table',
    price: 34999,
    description: 'Adjustable dining table for flexible spaces.',
    category: 'Tables',
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=1000'
  },
  // Chairs
  {
    id: 'p7',
    name: 'Comfort Lounge Chair',
    price: 9499,
    description: 'Stylish chair designed for relaxation.',
    category: 'Chairs',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p8',
    name: 'Office Pro Chair',
    price: 7999,
    description: 'Eronomic chair for work and study.',
    category: 'Chairs',
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=1000'
  }
];

export function Products() {
  useSEO(
    'Shop Furniture | Urban Ladder',
    'Explore our meticulously crafted furniture collection including sofas, beds, tables, and chairs for your modern home.'
  );

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-stone-900 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Furniture Collection</h1>
          <p className="text-stone-400 text-lg max-w-2xl">
            Explore our wide range of meticulously crafted furniture pieces, designed to elevate every corner of your home.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Basic Categories filters visualization */}
        <div className="flex flex-wrap gap-4 mb-12 border-b border-stone-200 pb-6">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 font-medium text-sm transition-colors ${
                category === 'All' 
                  ? 'bg-stone-900 text-white' 
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group flex flex-col">
              <div className="relative aspect-square overflow-hidden bg-stone-100 mb-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Hover overlay actions */}
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/50 to-transparent flex justify-center">
                  <button className="bg-white text-stone-900 px-4 py-2 text-sm font-medium flex items-center gap-2 hover:bg-stone-100 w-full justify-center transform translate-y-4 group-hover:translate-y-0 transition-all">
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </button>
                </div>
              </div>
              
              <div className="flex flex-col flex-grow">
                <div className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">
                  {product.category}
                </div>
                <h3 className="text-lg font-serif font-semibold text-stone-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-stone-600 mb-3 line-clamp-2">
                  {product.description}
                </p>
                <div className="mt-auto font-medium text-stone-900">
                  ₹{product.price.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
