import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sofa, Bed, Utensils, Monitor } from 'lucide-react';
import { Product } from '../types';
import { useSEO } from '../hooks/useSEO';

const POPULAR_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Luxe Comfort Sofa',
    price: 45999,
    description: 'A modern 3-seater sofa with soft cushioning and premium fabric.',
    category: 'Living Room',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p2',
    name: 'Nova Wooden Bed',
    price: 38999,
    description: 'A strong wooden bed with a minimal and elegant design.',
    category: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p3',
    name: 'Harmony Dining Table',
    price: 29999,
    description: 'A stylish dining table perfect for family meals.',
    category: 'Dining Room',
    image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p4',
    name: 'Urban Work Desk',
    price: 12999,
    description: 'A compact workspace solution for modern homes.',
    category: 'Home Office',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=1000'
  }
];

const CATEGORIES = [
  { name: 'Living Room', icon: Sofa, desc: 'Premium sofas, coffee tables, and TV units' },
  { name: 'Bedroom', icon: Bed, desc: 'Stylish beds, wardrobes, and bedside tables' },
  { name: 'Dining Room', icon: Utensils, desc: 'Elegant dining tables and chairs' },
  { name: 'Home Office', icon: Monitor, desc: 'Smart desks and ergonomic chairs' },
];

const FEATURES = [
  'Modern furniture designs',
  'Premium quality materials',
  'Affordable luxury',
  'Easy customization',
  'Fast delivery service'
];

export function Home() {
  useSEO(
    'Urban Ladder | Furniture That Makes Your House a Home',
    'Discover stylish, comfortable, and modern furniture designed to match your lifestyle. Create beautiful spaces with furniture that combines elegance, durability, and functionality.'
  );

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618220179428-22790b46a0eb?auto=format&fit=crop&q=80&w=1920" 
            alt="Modern living room"
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight">
            Welcome to Urban Ladder
          </h1>
          <p className="text-lg md:text-2xl text-stone-200 font-light max-w-2xl mx-auto leading-relaxed">
            Discover stylish, comfortable, modern furniture designed for your lifestyle. Create beautiful spaces with elegance, durability, and functionality.
          </p>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products" className="bg-white text-stone-900 px-8 py-3 rounded-none font-medium hover:bg-stone-100 transition-colors w-full sm:w-auto text-center">
              Shop Furniture
            </Link>
            <Link to="/products" className="border border-white text-white px-8 py-3 rounded-none font-medium hover:bg-white/10 transition-colors w-full sm:w-auto text-center flex items-center justify-center gap-2">
              Explore Designs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Featured Collections</h2>
            <p className="text-stone-500">Browse our carefully curated categories.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.name} className="group p-6 bg-stone-50 hover:bg-stone-100 transition-colors border border-stone-100">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-stone-700" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 font-serif">{category.name}</h3>
                  <p className="text-stone-500 text-sm">{category.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Popular Products</h2>
              <p className="text-stone-500">Our most loved everyday pieces.</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-2 text-stone-900 font-medium hover:text-stone-600 transition-colors border-b border-stone-900 pb-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {POPULAR_PRODUCTS.map((product) => (
              <Link to="/products" key={product.id} className="group flex flex-col bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium uppercase tracking-wider text-stone-800">
                    {product.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow border border-t-0 border-stone-100">
                  <h3 className="text-lg font-semibold font-serif mb-2 group-hover:text-stone-600 transition-colors">{product.name}</h3>
                  <p className="text-sm text-stone-500 mb-4 flex-grow line-clamp-2">{product.description}</p>
                  <div className="text-lg font-medium text-stone-900">₹{product.price.toLocaleString('en-IN')}</div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 flex justify-center md:hidden">
            <Link to="/products" className="px-6 py-2 border border-stone-900 text-stone-900 font-medium">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Why Choose Urban Ladder?</h2>
              <p className="text-stone-400 text-lg mb-8 max-w-lg leading-relaxed">
                We believe that buying furniture should be a joyful experience. That's why we focus on quality, design, and exceptional service.
              </p>
              <ul className="space-y-4">
                {FEATURES.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-stone-200 text-lg">
                    <CheckCircle2 className="w-5 h-5 text-stone-400 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link to="/about" className="inline-flex items-center gap-2 text-white font-medium border-b border-white pb-1 hover:text-stone-300 hover:border-stone-300 transition-all">
                  Learn more about us <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="relative aspect-square">
              <img 
                src="https://images.unsplash.com/photo-15ef302db1526-724393cecebc?auto=format&fit=crop&q=80&w=1000" 
                alt="Craftsmanship"
                className="w-full h-full object-cover rounded-tl-[100px] rounded-br-[100px]"
              />
              <div className="absolute inset-0 border-2 border-stone-700 rounded-tl-[100px] rounded-br-[100px] translate-x-4 translate-y-4 -z-10"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
