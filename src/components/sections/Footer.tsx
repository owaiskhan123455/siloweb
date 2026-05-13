import { RESTAURANT_DATA } from '@/data/restaurant';
import { Instagram, Facebook, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Footer = () => {
  return (
    <footer className="bg-silo-brown text-silo-cream pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <h3 className="font-serif text-3xl font-bold mb-6">{RESTAURANT_DATA.name.toUpperCase()}</h3>
            <p className="text-silo-cream/60 leading-relaxed mb-8">
              {RESTAURANT_DATA.tagline}
            </p>
            <div className="flex space-x-4">
              <a href={RESTAURANT_DATA.contact.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-silo-cream/20 flex items-center justify-center hover:bg-silo-cream hover:text-silo-brown transition-all">
                <Instagram size={18} />
              </a>
              <a href={RESTAURANT_DATA.contact.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-silo-cream/20 flex items-center justify-center hover:bg-silo-cream hover:text-silo-brown transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-silo-amber mb-8">Explore</h4>
            <ul className="space-y-4 font-serif text-lg">
              <li><a href="#about" className="hover:text-silo-amber transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-silo-amber transition-colors">The Menu</a></li>
              <li><a href="#gallery" className="hover:text-silo-amber transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-silo-amber transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-silo-amber mb-8">Experience</h4>
            <ul className="space-y-4 font-serif text-lg">
              <li><a href="#" className="hover:text-silo-amber transition-colors">Chef's Table</a></li>
              <li><a href="#" className="hover:text-silo-amber transition-colors">Private Events</a></li>
              <li><a href="#" className="hover:text-silo-amber transition-colors">Gift Cards</a></li>
              <li><a href="#" className="hover:text-silo-amber transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-silo-amber mb-8">Visit</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-silo-amber mt-1 flex-shrink-0" />
                <p className="text-silo-cream/80 text-sm leading-relaxed">
                  {RESTAURANT_DATA.location.address}
                </p>
              </div>
              <p className="text-silo-cream/50 text-xs font-mono uppercase tracking-widest mt-8">
                Design & Build by The Silo Studio
              </p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-silo-cream/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-silo-cream/40 text-xs font-mono uppercase tracking-widest">
            © 2024 {RESTAURANT_DATA.name.toUpperCase()}. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-silo-cream/40 text-xs font-mono uppercase tracking-widest">
            <a href="#" className="hover:text-silo-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-silo-cream transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
