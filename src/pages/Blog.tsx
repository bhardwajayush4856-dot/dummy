import { ArrowRight, Clock } from 'lucide-react';
import { BlogPost } from '../types';
import { useSEO } from '../hooks/useSEO';

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Top Furniture Trends for Modern Homes',
    description: 'Explore the latest styles, colors, and designs transforming home interiors.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'b2',
    title: 'How to Select the Perfect Sofa',
    description: 'Learn how to choose the right sofa based on size, comfort, and room design.',
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20d25b5?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'b3',
    title: 'Small Space Furniture Ideas',
    description: 'Smart furniture solutions that make small homes look spacious and organized.',
    image: 'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'b4',
    title: 'Furniture Care Guide',
    description: 'Simple tips to maintain wooden, fabric, and leather furniture for years.',
    image: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?auto=format&fit=crop&q=80&w=1000'
  }
];

export function Blog() {
  useSEO(
    'Latest Furniture Ideas & Blog | Urban Ladder',
    'Explore the latest styles, colors, and designs transforming home interiors with our expert design tips and style guides.'
  );

  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      {/* Header */}
      <section className="bg-white py-16 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-stone-900">Latest Furniture Ideas</h1>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            Design tips, style guides, and inspiration for your modern living spaces.
          </p>
        </div>
      </section>

      {/* Featured Original Post */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white p-6 md:p-8 flex flex-col md:flex-row gap-8 shadow-sm">
          <div className="w-full md:w-1/2">
            <img 
              src={BLOG_POSTS[0].image} 
              alt={BLOG_POSTS[0].title}
              className="w-full h-full object-cover aspect-[4/3] md:aspect-auto"
            />
          </div>
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <div className="text-sm font-medium text-stone-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" /> 5 min read
            </div>
            <h2 className="text-3xl font-serif font-bold mb-4 text-stone-900">{BLOG_POSTS[0].title}</h2>
            <p className="text-lg text-stone-600 mb-6">{BLOG_POSTS[0].description}</p>
            <div>
              <button className="flex items-center gap-2 text-stone-900 font-medium hover:text-stone-600 transition-colors border-b border-stone-900 pb-1 w-max">
                Read Article <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(1).map((post) => (
            <article key={post.id} className="bg-white shadow-sm flex flex-col group cursor-pointer hover:shadow-md transition-shadow">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs font-medium text-stone-400 mb-2 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> 3 min read
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-900 mb-3 group-hover:text-stone-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-stone-600 text-sm mb-4 flex-grow">
                  {post.description}
                </p>
                <div className="flex items-center text-sm font-medium text-stone-900">
                  Read more <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
