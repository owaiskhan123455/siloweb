export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'starters' | 'mains' | 'desserts' | 'beverages';
  image: string;
  tags?: string[];
  isSignature?: boolean;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  category: 'food' | 'interior' | 'exterior';
}

export const RESTAURANT_DATA = {
  name: "The Silo",
  tagline: "Architectural Heritage & Soulful Pakistani Hospitality",
  location: {
    address: "14 Heritage Mill Road, Industrial District, Islamabad, PK 44000",
    mapsUrl: "https://maps.app.goo.gl/GqV6Lu2ykyp3eW7a9",
    coordinates: { lat: 33.6844, lng: 73.0479 }
  },
  contact: {
    phone: "03097867456",
    whatsapp: "923097867456",
    email: "reservations@thesilo.pk",
    instagram: "https://www.instagram.com/thesilo.pk/",
    facebook: "https://www.facebook.com/TheSilo.pk/"
  },
  hours: [
    { days: "Monday - Thursday", time: "12:00 PM - 11:00 PM" },
    { days: "Friday - Saturday", time: "12:00 PM - 12:30 AM" },
    { days: "Sunday", time: "11:00 AM - 10:00 PM" }
  ],
  story: [
    "Born from the bones of an abandoned grain silo, our restaurant is a testament to the enduring power of raw materials and culinary tradition. We saw not just concrete and steel, but a cathedral of industry waiting to be filled with the warmth of shared meals and rich, spiced aromas.",
    "Our philosophy is rooted in 'Tactile Minimalism'—honoring the history of the structure while introducing the soulful elegance of Pakistani hospitality. Every dish is a dialogue between the stark beauty of our surroundings and the vibrant, complex flavors of our heritage.",
    "Here, the coarse texture of toasted flour meets the smooth finish of polished stone. It is an upscale-casual experience designed to ground you in the present moment, celebrating both the craft of architecture and the art of cooking."
  ],
  stats: [
    { label: "Years of Excellence", value: "4" },
    { label: "Dishes on Menu", value: "42" },
    { label: "Happy Guests", value: "10k+" }
  ],
  menu: [
    {
      id: "m1",
      name: "Silo Smoked Karahi",
      description: "Slow-cooked lamb shoulder in a rich, spiced tomato reduction, finished with smoked charcoal essence.",
      price: "38",
      category: "mains",
      image: "/images/dish-karahi.jpg",
      tags: ["GF", "Spicy"],
      isSignature: true
    },
    {
      id: "m2",
      name: "Truffle Butter Naan",
      description: "Hand-stretched dough baked in our heritage tandoor, brushed with earthy truffle butter and sea salt.",
      price: "12",
      category: "starters",
      image: "/images/naan-truffle.jpg",
      tags: ["V"]
    },
    {
      id: "m3",
      name: "Heritage Charcoal Salad",
      description: "Charred seasonal greens, smoked eggplant puree, pomegranate molasses, and crushed walnuts.",
      price: "18",
      category: "starters",
      image: "/images/salad-charcoal.jpg",
      tags: ["V", "GF"]
    },
    {
      id: "m4",
      name: "Cardamom Grain Cake",
      description: "Warm toasted flour cake infused with green cardamom, served with saffron-infused clotted cream.",
      price: "14",
      category: "desserts",
      image: "/images/dessert-cake.jpg",
      tags: ["V"]
    }
  ] as MenuItem[],
  gallery: [
    { id: "g1", url: "/images/interior-1.jpg", alt: "Industrial Silo Interior", category: "interior" },
    { id: "g2", url: "/images/food-1.jpg", alt: "Gourmet Plating", category: "food" },
    { id: "g3", url: "/images/exterior-1.jpg", alt: "Sunset at The Silo", category: "exterior" },
    { id: "g4", url: "/images/interior-2.jpg", alt: "Dining Room Detail", category: "interior" }
  ] as GalleryImage[]
};
