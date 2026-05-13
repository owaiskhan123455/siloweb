import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion, useReducedMotion } from 'motion/react';
import { fadeInUp } from '@/lib/animations';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  containerClassName?: string;
  animate?: boolean;
}

export const Section = ({ children, className, id, containerClassName, animate = true }: SectionProps) => {
  const prefersReduced = useReducedMotion();

  return (
    <section id={id} className={cn('py-20 md:py-32 overflow-hidden', className)}>
      <div className={cn('container mx-auto px-6 max-w-7xl', containerClassName)}>
        {animate && !prefersReduced ? (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            {children}
          </motion.div>
        ) : (
          <div>{children}</div>
        )}
      </div>
    </section>
  );
};
