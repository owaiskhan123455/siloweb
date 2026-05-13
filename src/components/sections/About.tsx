import { Section } from '@/components/ui/Section';
import { RESTAURANT_DATA } from '@/data/restaurant';
import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export const About = () => {
  return (
    <Section id="about" className="bg-silo-cream">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Story Content */}
        <div className="order-2 lg:order-1">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p variants={fadeInUp} className="font-mono text-silo-amber text-sm uppercase tracking-widest mb-4">
              Our Heritage
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl text-silo-brown mb-8 leading-tight">
              Architectural Vision meets <br />
              <span className="italic font-normal">Culinary Tradition</span>
            </motion.h2>
            
            <div className="space-y-6 text-silo-taupe text-lg font-sans">
              {RESTAURANT_DATA.story.map((para, i) => (
                <motion.p key={i} variants={fadeInUp}>
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Stats Grid */}
            <motion.div 
              variants={staggerContainer}
              className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-silo-stone"
            >
              {RESTAURANT_DATA.stats.map((stat) => (
                <motion.div key={stat.label} variants={fadeInUp}>
                  <p className="font-serif text-3xl md:text-4xl text-silo-brown font-bold mb-1">{stat.value}</p>
                  <p className="font-mono text-[10px] md:text-xs text-silo-taupe uppercase tracking-widest leading-tight">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Image Composition */}
        <div className="order-1 lg:order-2 relative">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="relative h-[500px] md:h-[600px] w-full"
          >
            {/* Primary Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center shadow-silo-heavy z-10 grayscale hover:grayscale-0 transition-all duration-700"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')` }} 
            />
            
            {/* Decorative Element */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-silo-amber/30 z-0 hidden md:block" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-silo-amber/30 z-0 hidden md:block" />
            
            {/* "Badge" */}
            <div className="absolute -bottom-4 right-8 bg-silo-amber text-silo-cream px-6 py-4 z-20 shadow-xl font-mono text-sm tracking-widest hidden md:block">
              EST. 2020
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};
