import React, { useState } from 'react';
import { Section } from '@/components/ui/Section';
import { RESTAURANT_DATA } from '@/data/restaurant';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail, Send, Loader2, CheckCircle2 } from 'lucide-react';

export const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const formData = new FormData(e.currentTarget);
    formData.append('access_key', 'YOUR_WEB3FORMS_ACCESS_KEY'); // Note: Real key should be in env var

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <Section id="contact" className="bg-silo-stone/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Info Column */}
        <div className="lg:col-span-5">
          <p className="font-mono text-silo-amber text-sm uppercase tracking-widest mb-4">Contact</p>
          <h2 className="text-4xl md:text-5xl text-silo-brown mb-8 font-serif">Secure Your Table</h2>
          
          <div className="space-y-10 mt-12">
            <div className="flex items-start gap-6">
              <div className="p-3 bg-silo-cream shadow-sm rounded-xl text-silo-amber mt-1">
                <MapPin size={24} strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-mono text-xs text-silo-taupe uppercase tracking-widest mb-2">Location</p>
                <p className="text-silo-brown text-lg max-w-xs">{RESTAURANT_DATA.location.address}</p>
                <a 
                  href={RESTAURANT_DATA.location.mapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-3 font-mono text-xs text-silo-amber border-b border-silo-amber pb-0.5 hover:opacity-70"
                >
                  View on Google Maps
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="p-3 bg-silo-cream shadow-sm rounded-xl text-silo-amber mt-1">
                <Phone size={24} strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-mono text-xs text-silo-taupe uppercase tracking-widest mb-2">Direct Line</p>
                <a href={`tel:${RESTAURANT_DATA.contact.phone}`} className="text-silo-brown text-2xl font-serif hover:text-silo-amber transition-colors">
                  {RESTAURANT_DATA.contact.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="p-3 bg-silo-cream shadow-sm rounded-xl text-silo-amber mt-1">
                <Mail size={24} strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-mono text-xs text-silo-taupe uppercase tracking-widest mb-2">Reservations</p>
                <a href={`mailto:${RESTAURANT_DATA.contact.email}`} className="text-silo-brown text-lg hover:text-silo-amber transition-colors break-all">
                  {RESTAURANT_DATA.contact.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 p-8 bg-silo-brown text-silo-cream rounded-2xl shadow-silo-heavy">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] mb-6 opacity-60">Service Hours</h4>
            <div className="space-y-4">
              {RESTAURANT_DATA.hours.map((h, i) => (
                <div key={i} className="flex justify-between items-center border-b border-silo-cream/10 pb-4 last:border-0 last:pb-0">
                  <span className="font-serif text-lg">{h.days}</span>
                  <span className="font-mono text-sm opacity-80">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7">
          <div className="bg-silo-cream p-8 md:p-12 rounded-2xl shadow-silo-heavy border border-silo-stone">
            {status === 'success' ? (
              <div className="py-20 text-center space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 text-green-600 rounded-full mb-4">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-3xl font-serif text-silo-brown">Request Received</h3>
                <p className="text-silo-taupe max-w-sm mx-auto">
                  We'll contact you shortly to confirm your reservation. Thank you for choosing The Silo.
                </p>
                <Button variant="outline" onClick={() => setStatus('idle')}>Make Another Request</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Honeypot Spam Protection */}
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-widest text-silo-taupe">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required 
                      className="w-full bg-transparent border-0 border-b border-silo-stone focus:border-silo-amber focus:ring-0 px-0 py-3 font-sans text-silo-brown placeholder:text-silo-stone transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-widest text-silo-taupe">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required 
                      className="w-full bg-transparent border-0 border-b border-silo-stone focus:border-silo-amber focus:ring-0 px-0 py-3 font-sans text-silo-brown placeholder:text-silo-stone transition-colors"
                      placeholder="hello@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="guests" className="font-mono text-[10px] uppercase tracking-widest text-silo-taupe">Guests</label>
                    <input 
                      type="number" 
                      id="guests" 
                      name="guests" 
                      min="1" 
                      max="20" 
                      required 
                      className="w-full bg-transparent border-0 border-b border-silo-stone focus:border-silo-amber focus:ring-0 px-0 py-3 font-sans text-silo-brown transition-colors"
                      defaultValue="2"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="date" className="font-mono text-[10px] uppercase tracking-widest text-silo-taupe">Preferred Date</label>
                    <input 
                      type="date" 
                      id="date" 
                      name="date" 
                      required 
                      className="w-full bg-transparent border-0 border-b border-silo-stone focus:border-silo-amber focus:ring-0 px-0 py-3 font-sans text-silo-brown transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-widest text-silo-taupe">Special Requests</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={4}
                      className="w-full bg-transparent border-0 border-b border-silo-stone focus:border-silo-amber focus:ring-0 px-0 py-3 font-sans text-silo-brown placeholder:text-silo-stone transition-colors resize-none"
                      placeholder="Allergies, seating preferences, etc."
                    />
                </div>

                <Button 
                  type="submit" 
                  className="w-full md:w-auto min-w-[240px]" 
                  size="lg"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending...</>
                  ) : (
                    <><Send className="mr-2 h-5 w-5" /> Request Booking</>
                  )}
                </Button>

                {status === 'error' && (
                  <p className="text-red-500 text-sm font-mono mt-4"> Something went wrong. Please call us directly.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};
