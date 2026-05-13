import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { RESTAURANT_DATA } from '@/data/restaurant';
import { Button } from '@/components/ui/Button';
import { ChevronDown } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '30%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen min-h-[650px] flex items-center justify-center overflow-hidden bg-silo-brown"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 scale-105"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`, // Placeholder high-res interior
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-silo-brown/60 via-silo-brown/40 to-silo-brown/80" />
      </motion.div>

      {/* Hero Content */}
      <motion.div 
        style={{ y: contentY, opacity }}
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <motion.p 
          variants={fadeInUp}
          className="font-mono text-silo-amber-light text-sm md:text-base uppercase tracking-[0.3em] mb-6 block"
        >
          Established 2020
        </motion.p>
        
        <motion.h1 
          variants={fadeInUp}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-silo-cream font-bold leading-[1.1] mb-8"
        >
          Where Every Meal <br className="hidden md:block" />
          <span className="italic font-normal">Becomes a Memory</span>
        </motion.h1>

        <motion.p 
          variants={fadeInUp}
          className="font-sans text-lg md:text-xl text-silo-cream/90 max-w-2xl mx-auto mb-12"
        >
          {RESTAURANT_DATA.tagline}
        </motion.p>

        <motion.div 
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button 
            size="lg" 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Reserve a Table
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-silo-cream border-silo-cream/30 hover:bg-silo-cream/10 backdrop-blur-sm"
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Menu
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-silo-cream/50 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>

      {/* Grain Overlay handled in CSS index.css */}
    </section>
  );
};
