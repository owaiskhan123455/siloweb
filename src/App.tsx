import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { MenuHighlights } from '@/components/sections/MenuHighlights';
import { Gallery } from '@/components/sections/Gallery';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { WhatsAppButton } from '@/components/sections/WhatsAppButton';
import { useEffect } from 'react';

export default function App() {
  // Update document title and description
  useEffect(() => {
    document.title = "THE SILO | Architectural Heritage & Pakistani Hospitality";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Experience premium dining in a converted grain silo in Islamabad. A fusion of architectural vision and traditional Pakistani flavors.");
    }
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-silo-amber selection:text-silo-cream">
      {/* Global Texture Overlay */}
      <div className="grain-overlay" aria-hidden="true" />
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <MenuHighlights />
        <Gallery />
        <Contact />
      </main>

      <Footer />
      
      {/* Interaction Primitives */}
      <WhatsAppButton />

      {/* Structured Data (JSON-LD) for LocalBusiness */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          "name": "The Silo",
          "image": "https://thesilo.pk/images/og-image.jpg",
          "@id": "https://thesilo.pk",
          "url": "https://thesilo.pk",
          "telephone": "+923097867456",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "14 Heritage Mill Road, Industrial District",
            "addressLocality": "Islamabad",
            "postalCode": "44000",
            "addressCountry": "PK"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 33.6844,
            "longitude": 73.0479
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
              "opens": "12:00",
              "closes": "23:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Friday", "Saturday"],
              "opens": "12:00",
              "closes": "00:30"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Sunday",
              "opens": "11:00",
              "closes": "22:00"
            }
          ]
        })}
      </script>
    </div>
  );
}

