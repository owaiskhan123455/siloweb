import { useState } from 'react';
import { Section } from '@/components/ui/Section';
import { RESTAURANT_DATA } from '@/data/restaurant';
import { motion, AnimatePresence } from 'motion/react';
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/animations';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { Flame } from 'lucide-react';

export const MenuHighlights = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'starters' | 'mains' | 'desserts'>('all');

  const categories = ['all', 'starters', 'mains', 'desserts'];
  
  const filteredMenu = activeCategory === 'all' 
    ? RESTAURANT_DATA.menu 
    : RESTAURANT_DATA.menu.filter(item => item.category === activeCategory);

  return (
    <Section id="menu" className="bg-silo-stone/30">
      <div className="text-center mb-16">
        <p className="font-mono text-silo-amber text-sm uppercase tracking-widest mb-4">The Selection</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl text-silo-brown mb-6 font-serif">Taste the Craft</h2>
        <p className="text-silo-taupe max-w-2xl mx-auto text-lg">
          A dialogue between tradition and modern technique. Each dish is meticulously curated to honor our heritage.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as any)}
            className={cn(
              'px-8 py-2 rounded-full font-mono text-xs md:text-sm uppercase tracking-widest transition-all duration-300 border',
              activeCategory === cat 
                ? 'bg-silo-brown text-silo-cream border-silo-brown shadow-md' 
                : 'text-silo-taupe border-silo-taupe/20 hover:border-silo-amber hover:text-silo-amber'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <motion.div 
        layout
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredMenu.map((item) => (
            <motion.div
              layout
              key={item.id}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.9 }}
              className="group bg-silo-cream/50 backdrop-blur-sm border border-silo-stone p-6 md:p-8 hover:shadow-silo transition-all duration-500 flex flex-col md:flex-row gap-8 items-start rounded-2xl overflow-hidden"
            >
              <div className="relative w-full md:w-48 h-48 flex-shrink-0 overflow-hidden rounded-xl">
                <img 
                  src={item.image.includes('karahi') ? 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' : 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
                  alt={item.name}
                  className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                {item.isSignature && (
                  <div className="absolute top-3 left-3 bg-silo-amber text-silo-cream px-2 py-1 rounded-full flex items-center gap-1 text-[10px] font-mono tracking-tighter uppercase font-bold shadow-lg">
                    <Flame size={12} fill="currentColor" /> Signature
                  </div>
                )}
              </div>

              <div className="flex-grow flex flex-col justify-between h-full py-1">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-2xl text-silo-brown group-hover:text-silo-amber transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="font-mono text-silo-amber font-bold text-lg">${item.price}</span>
                  </div>
                  <p className="text-silo-taupe text-base line-clamp-2 md:line-clamp-none mb-4">
                    {item.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {item.tags?.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-silo-stone/50 text-silo-taupe text-[10px] font-mono uppercase tracking-widest rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-20 text-center">
        <Button variant="outline" size="lg" className="border-silo-brown/20 hover:border-silo-brown">
          Download PDF Menu
        </Button>
      </div>
    </Section>
  );
};
