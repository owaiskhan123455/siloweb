import { Section } from '@/components/ui/Section';
import { RESTAURANT_DATA } from '@/data/restaurant';
import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { cn } from '@/lib/utils';

export const Gallery = () => {
  // Simulating a masonry-like staggered layout
  const images = [
    { src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', span: 'col-span-2 row-span-2' },
    { src: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', span: 'col-span-1 row-span-1' },
    { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', span: 'col-span-1 row-span-1' },
    { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', span: 'col-span-1 row-span-2' },
    { src: 'https://images.unsplash.com/photo-1574096079513-d8259312b785?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', span: 'col-span-1 row-span-1' },
  ];

  return (
    <Section id="gallery" className="bg-silo-cream">
      <div className="text-center mb-16">
        <p className="font-mono text-silo-amber text-sm uppercase tracking-widest mb-4">Atmosphere</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl text-silo-brown mb-6 font-serif">Visual Dialogue</h2>
      </div>

      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 grid-rows-3 gap-4 h-[600px] md:h-[800px]"
      >
        {images.map((img, i) => (
          <motion.div
            key={i}
            variants={fadeInUp}
            className={cn(
              "relative overflow-hidden group bg-silo-stone shadow-sm",
              img.span
            )}
          >
            <img 
              src={img.src} 
              alt="The Silo Atmosphere" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 focus-within:grayscale-0"
            />
            <div className="absolute inset-0 bg-silo-brown/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};
