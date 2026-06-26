import { Target, Eye, HeartHandshake, ShieldCheck } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export function About() {
  useSEO(
    'About Us | Urban Ladder',
    'Learn about Urban Ladder. We create furniture that brings comfort, style, and functionality into everyday living.'
  );

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900">About Urban Ladder</h1>
          <p className="text-lg md:text-xl text-stone-600 leading-relaxed">
            At Urban Ladder, we believe furniture is an expression of your personality. We create furniture that brings comfort, style, and functionality into everyday living.
          </p>
        </div>
      </section>

      {/* Main Content Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 hidden md:block">
        <img 
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern furniture in a beautiful home" 
          className="w-full h-[400px] object-cover shadow-xl grayscale-[20%]"
        />
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-serif font-bold mb-6 text-stone-900">Crafting Modern Living Spaces</h2>
        <p className="text-lg text-stone-600 leading-relaxed">
          Our collection is designed for modern homes, combining contemporary aesthetics with long-lasting quality. We source the finest materials and employ expert craftsmanship to ensure every piece tells a story of elegance and durability. Every home is unique, and our furniture is curated to help you create spaces that truly feel like yours.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            <div className="space-y-6">
              <div className="w-16 h-16 bg-stone-800 flex items-center justify-center rounded-full">
                <Target className="w-8 h-8 text-stone-300" />
              </div>
              <h3 className="text-2xl font-serif font-bold">Our Mission</h3>
              <p className="text-stone-400 text-lg leading-relaxed">
                To make beautifully designed furniture accessible to every home. We strive to offer pieces that are visually stunning while remaining practical and affordable for the modern lifestyle.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-16 h-16 bg-stone-800 flex items-center justify-center rounded-full">
                <Eye className="w-8 h-8 text-stone-300" />
              </div>
              <h3 className="text-2xl font-serif font-bold">Our Vision</h3>
              <p className="text-stone-400 text-lg leading-relaxed">
                To become a trusted furniture brand that inspires people to create spaces they love. We envision a world where high-quality design is standard, not a luxury.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold mb-16 text-stone-900">Our Promise</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 border border-stone-100 flex flex-col items-center">
              <div className="w-16 h-16 bg-stone-100 flex items-center justify-center rounded-full mb-6">
                <ShieldCheck className="w-8 h-8 text-stone-700" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Craftsmanship</h3>
              <p className="text-stone-600">Every product is carefully designed and tested to ensure it stands the test of time.</p>
            </div>
            
            <div className="bg-white p-8 border border-stone-100 flex flex-col items-center">
              <div className="w-16 h-16 bg-stone-100 flex items-center justify-center rounded-full mb-6">
                <HeartHandshake className="w-8 h-8 text-stone-700" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Customer Focus</h3>
              <p className="text-stone-600">We create furniture around your comfort and needs. Your satisfaction is our top priority.</p>
            </div>

            <div className="bg-white p-8 border border-stone-100 flex flex-col items-center">
              <div className="w-16 h-16 bg-stone-100 flex items-center justify-center rounded-full mb-6">
                <Target className="w-8 h-8 text-stone-700" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Designs</h3>
              <p className="text-stone-600">Our furniture perfectly balances beauty and practicality for modern living.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
