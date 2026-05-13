import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { RESTAURANT_DATA } from '@/data/restaurant';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Heritage', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reservations', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-[100] transition-all duration-500 py-4 md:py-6',
        isScrolled ? 'bg-silo-cream/95 backdrop-blur-md shadow-sm border-b border-silo-stone' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <a 
          href="#" 
          className={cn(
            'font-serif text-2xl md:text-3xl font-bold tracking-tight transition-colors duration-500',
            isScrolled ? 'text-silo-brown' : 'text-silo-cream'
          )}
        >
          {RESTAURANT_DATA.name.toUpperCase()}
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                'font-mono text-sm uppercase tracking-widest hover:text-silo-amber transition-colors duration-300',
                isScrolled ? 'text-silo-charcoal' : 'text-silo-cream'
              )}
            >
              {link.name}
            </a>
          ))}
          <Button 
            size="sm" 
            variant={isScrolled ? 'primary' : 'outline'}
            className={cn(!isScrolled && 'text-silo-cream border-silo-cream hover:bg-silo-cream hover:text-silo-brown')}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Book a Table
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn('md:hidden p-2', isScrolled ? 'text-silo-brown' : 'text-silo-cream')}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-silo-cream border-b border-silo-stone md:hidden px-6 py-10 shadow-xl"
          >
            <div className="flex flex-col space-y-6 items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-serif text-3xl font-medium text-silo-brown hover:text-silo-amber"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button
                className="w-full mt-4"
                onClick={() => {
                  setIsMenuOpen(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book a Table
              </Button>
              <div className="flex space-x-6 pt-6">
                <a href={RESTAURANT_DATA.contact.instagram} target="_blank" rel="noopener noreferrer" className="text-silo-taupe hover:text-silo-amber">
                  <Instagram size={24} />
                </a>
                <a href={RESTAURANT_DATA.contact.facebook} target="_blank" rel="noopener noreferrer" className="text-silo-taupe hover:text-silo-amber">
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
