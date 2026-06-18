// Product data
export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: "women" | "men" | "accessories";
  image: string;
  badge?: "New" | "Sale" | "Bestseller";
  rating: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Cashmere Oversized Coat",
    price: 389,
    originalPrice: 520,
    category: "women",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    badge: "Sale",
    rating: 5,
  },
  {
    id: 2,
    name: "Silk Slip Midi Dress",
    price: 245,
    category: "women",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
    badge: "New",
    rating: 4,
  },
  {
    id: 3,
    name: "Italian Leather Tote",
    price: 459,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
    rating: 5,
  },
  {
    id: 4,
    name: "Tailored Wool Blazer",
    price: 325,
    category: "men",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    badge: "Bestseller",
    rating: 5,
  },
  {
    id: 5,
    name: "Merino Wool Turtleneck",
    price: 165,
    category: "women",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    rating: 4,
  },
  {
    id: 6,
    name: "Gold Statement Earrings",
    price: 128,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
    badge: "New",
    rating: 5,
  },
  {
    id: 7,
    name: "Relaxed Linen Shirt",
    price: 145,
    category: "men",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
    rating: 4,
  },
  {
    id: 8,
    name: "High-Waist Tailored Trousers",
    price: 215,
    originalPrice: 280,
    category: "women",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
    badge: "Sale",
    rating: 4,
  },
  {
    id: 9,
    name: "Suede Chelsea Boots",
    price: 298,
    category: "men",
    image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600&q=80",
    rating: 5,
  },
  {
    id: 10,
    name: "Pleated Midi Skirt",
    price: 185,
    category: "women",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a13d44?w=600&q=80",
    rating: 4,
  },
  {
    id: 11,
    name: "Leather Crossbody Bag",
    price: 320,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
    badge: "Bestseller",
    rating: 5,
  },
  {
    id: 12,
    name: "Classic Oxford Shirt",
    price: 135,
    category: "men",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    rating: 4,
  },
];

export const categories = [
  {
    id: "women",
    name: "Women",
    tagline: "Effortless elegance",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
  },
  {
    id: "men",
    name: "Men",
    tagline: "Refined classics",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80",
  },
  {
    id: "accessories",
    name: "Accessories",
    tagline: "Finishing touches",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Isabelle Laurent",
    role: "Fashion Editor, Paris",
    quote:
      "Maison Noir has become my go-to for timeless pieces. The quality is extraordinary — every item feels like it was crafted to last a lifetime. Truly the epitome of quiet luxury.",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80",
    rating: 5,
  },
  {
    id: 2,
    name: "James Whitmore",
    role: "Architect, London",
    quote:
      "The tailoring is impeccable. I bought the wool blazer last winter and it remains the most complimented piece in my wardrobe. Exceptional craftsmanship and attention to detail.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    rating: 5,
  },
  {
    id: 3,
    name: "Sofia Chen",
    role: "Creative Director, Milan",
    quote:
      "What sets Maison Noir apart is their eye for understated elegance. The accessories are beautifully made and elevate any outfit. Customer service is also second to none.",
    avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=200&q=80",
    rating: 5,
  },
];
