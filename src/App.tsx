import { useState, useEffect, useCallback } from "react";
import { products, categories, testimonials, type Product } from "./data";

/* ---------- Icon Components ---------- */
const Icon = {
  Search: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>
  ),
  Bag: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  ),
  User: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Menu: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" x2="20" y1="7" y2="7" /><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="17" y2="17" />
    </svg>
  ),
  Close: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
  ),
  ArrowRight: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  ),
  ArrowLeft: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
    </svg>
  ),
  Star: (p: { className?: string; filled?: boolean }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill={p.filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Trash: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  Instagram: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  Facebook: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  Twitter: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  ),
  Pinterest: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" x2="12" y1="17" y2="22" /><path d="M8 22h8" /><path d="M12 2c-2.8 0-5 2.2-5 5 0 3.5 2.5 5.5 3 7 .4-1.2 1-2.4 1-3.5 0-2 1.3-3.5 3-3.5s3 1.5 3 3.5c0 1.8-.8 3.8-2 5.5-.5.8-1 2-1 3 0 1.5 1 2.5 2 2.5s2.5-1.2 3-3c.7-2.2 1-4.5 1-6 0-4.4-3.6-8-8-8z" />
    </svg>
  ),
  Check: (p: { className?: string }) => (
    <svg className={p.className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
};

/* ---------- Stars ---------- */
function Stars({ rating, size = "w-3.5 h-3.5" }: { rating: number; size?: string }) {
  return (
    <div className="flex gap-0.5 text-gold">
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon.Star key={n} filled={n <= rating} className={size} />
      ))}
    </div>
  );
}

/* ---------- Badge ---------- */
function Badge({ type }: { type: "New" | "Sale" | "Bestseller" }) {
  const styles = {
    New: "bg-noir text-cream",
    Sale: "bg-gold text-noir",
    Bestseller: "bg-cream text-noir border border-noir/20",
  };
  return (
    <span className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest ${styles[type]}`}>
      {type}
    </span>
  );
}

/* ---------- Product Card ---------- */
function ProductCard({ product, onAdd }: { product: Product; onAdd: (p: Product) => void }) {
  return (
    <article className="product-card group relative flex flex-col">
      {product.badge && <Badge type={product.badge} />}
      <div className="relative overflow-hidden bg-beige/40 aspect-[3/4] mb-4">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <button
          onClick={() => onAdd(product)}
          className="quick-add absolute bottom-0 left-0 right-0 bg-noir text-cream py-3 text-xs font-medium uppercase tracking-[0.2em] hover:bg-gold hover:text-noir transition-colors"
          aria-label={`Add ${product.name} to cart`}
        >
          Add to Cart
        </button>
      </div>
      <div className="flex-1 flex flex-col">
        <Stars rating={product.rating} />
        <h3 className="mt-1.5 text-sm font-normal font-serif leading-snug text-noir line-clamp-1">{product.name}</h3>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm font-medium text-noir">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-stone line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </article>
  );
}

/* ---------- Cart Item ---------- */
function CartItem({ item, onUpdate, onRemove }: { item: Product & { qty: number }; onUpdate: (id: number, qty: number) => void; onRemove: (id: number) => void }) {
  return (
    <div className="flex gap-4 py-4 border-b border-beige">
      <div className="w-20 h-24 bg-beige/40 flex-shrink-0 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h4 className="text-sm font-serif text-noir leading-tight">{item.name}</h4>
          <p className="text-sm text-noir font-medium mt-1">${item.price}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center border border-beige">
            <button onClick={() => onUpdate(item.id, item.qty - 1)} className="w-7 h-7 flex items-center justify-center text-sm hover:bg-beige transition-colors" aria-label="Decrease quantity">−</button>
            <span className="w-8 text-center text-xs">{item.qty}</span>
            <button onClick={() => onUpdate(item.id, item.qty + 1)} className="w-7 h-7 flex items-center justify-center text-sm hover:bg-beige transition-colors" aria-label="Increase quantity">+</button>
          </div>
          <button onClick={() => onRemove(item.id)} className="text-stone hover:text-noir transition-colors" aria-label="Remove item">
            <Icon.Trash className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Main App ---------- */
export default function App() {
  const [cart, setCart] = useState<(Product & { qty: number })[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<"all" | "women" | "men" | "accessories">("all");
  const [visibleCount, setVisibleCount] = useState(8);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* --- Intersection Observer for scroll reveal --- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("active");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* --- Sticky header shadow on scroll --- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* --- Auto-rotate testimonials --- */
  useEffect(() => {
    const t = setInterval(() => setTestimonialIdx((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  /* --- Lock body scroll when cart/mobile menu open --- */
  useEffect(() => {
    document.body.style.overflow = cartOpen || mobileMenuOpen ? "hidden" : "";
  }, [cartOpen, mobileMenuOpen]);

  /* --- Cart handlers --- */
  const addToCart = useCallback((p: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      if (existing) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...p, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const updateQty = useCallback((id: number, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
    }
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  /* --- Filtering & load more --- */
  const filtered = activeFilter === "all" ? products : products.filter((p) => p.category === activeFilter);
  const visible = filtered.slice(0, visibleCount);
  const canLoadMore = visibleCount < filtered.length;

  /* --- Newsletter validation --- */
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setEmailError("Please enter your email address");
      return;
    }
    if (!re.test(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const filterLabels: { key: typeof activeFilter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "women", label: "Women" },
    { key: "men", label: "Men" },
    { key: "accessories", label: "Accessories" },
  ];

  return (
    <div className="min-h-screen bg-cream text-noir">
      {/* ============ ANNOUNCEMENT BAR ============ */}
      <div className="bg-noir text-cream text-[11px] tracking-[0.25em] uppercase py-2.5 overflow-hidden">
        <div className="flex whitespace-nowrap marquee">
          <span className="mx-8">Complimentary shipping on orders over $200</span>
          <span className="mx-8">•</span>
          <span className="mx-8">New Autumn Collection now available</span>
          <span className="mx-8">•</span>
          <span className="mx-8">30-day returns · Free alterations</span>
          <span className="mx-8">•</span>
          <span className="mx-8">Complimentary shipping on orders over $200</span>
          <span className="mx-8">•</span>
          <span className="mx-8">New Autumn Collection now available</span>
          <span className="mx-8">•</span>
          <span className="mx-8">30-day returns · Free alterations</span>
          <span className="mx-8">•</span>
        </div>
      </div>

      {/* ============ HEADER ============ */}
      <header className={`sticky top-0 z-40 bg-cream/95 backdrop-blur-md transition-shadow duration-300 ${scrolled ? "shadow-sm" : ""}`}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-noir"
              aria-label="Open menu"
            >
              <Icon.Menu className="w-5 h-5" />
            </button>

            {/* Logo */}
            <a href="#" className="lg:flex-1 font-serif text-xl lg:text-2xl font-semibold tracking-[0.15em] text-noir">
              MAISON <span className="text-gold">NOIR</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2" aria-label="Main navigation">
              {["Home", "Shop", "Women", "Men", "Accessories", "Journal"].map((link) => (
                <a
                  key={link}
                  href={link === "Shop" ? "#products" : link === "Home" ? "#" : "#"}
                  className="text-[13px] uppercase tracking-[0.2em] text-noir/80 hover:text-gold transition-colors relative group py-2"
                >
                  {link}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-1 sm:gap-3 lg:flex-1 lg:justify-end">
              <button className="p-2 text-noir/80 hover:text-gold transition-colors hidden sm:block" aria-label="Search">
                <Icon.Search className="w-[18px] h-[18px]" />
              </button>
              <button className="p-2 text-noir/80 hover:text-gold transition-colors hidden sm:block" aria-label="Account">
                <Icon.User className="w-[18px] h-[18px]" />
              </button>
              <button
                onClick={() => setCartOpen(true)}
                className="p-2 text-noir/80 hover:text-gold transition-colors relative"
                aria-label={`Shopping bag with ${cartCount} items`}
              >
                <Icon.Bag className="w-[18px] h-[18px]" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gold text-noir rounded-full text-[10px] font-semibold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ============ MOBILE MENU ============ */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-noir/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute top-0 left-0 bottom-0 w-[85%] max-w-sm bg-cream flex flex-col">
            <div className="flex items-center justify-between px-6 h-16 border-b border-beige">
              <span className="font-serif text-lg tracking-[0.15em]">
                MAISON <span className="text-gold">NOIR</span>
              </span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 -mr-2" aria-label="Close menu">
                <Icon.Close className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-6 py-8 space-y-6" aria-label="Mobile navigation">
              {["Home", "Shop", "Women", "Men", "Accessories", "Journal"].map((link) => (
                <a
                  key={link}
                  href={link === "Shop" ? "#products" : "#"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-lg font-serif text-noir hover:text-gold transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
            <div className="px-6 py-6 border-t border-beige space-y-3 text-sm text-charcoal">
              <p className="flex items-center gap-2"><Icon.User className="w-4 h-4" /> My Account</p>
              <p className="flex items-center gap-2"><Icon.Search className="w-4 h-4" /> Search</p>
            </div>
          </div>
        </div>
      )}

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-noir text-cream" aria-label="Hero">
        <div className="relative min-h-[85vh] lg:min-h-screen flex items-center">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80"
              alt="Fashion model in elegant autumn wear"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-noir/80 via-noir/40 to-transparent" />
          </div>
          <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-20">
            <div className="max-w-xl reveal">
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6">Autumn / Winter 2026</p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] font-light mb-6">
                Timeless <em className="text-gold font-normal">elegance</em>,<br />reimagined.
              </h1>
              <p className="text-cream/70 text-base lg:text-lg leading-relaxed mb-10 max-w-md">
                Discover our curated collection of impeccably crafted pieces designed for the modern connoisseur. Where classic tailoring meets contemporary sensibility.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={scrollToProducts}
                  className="group bg-gold text-noir px-8 py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-cream transition-colors inline-flex items-center gap-3"
                >
                  Shop the Collection
                  <Icon.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}
                  className="border border-cream/30 text-cream px-8 py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-cream hover:text-noir transition-colors"
                >
                  Explore Categories
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TRUST BAR ============ */}
      <section className="border-y border-beige bg-cream/50">
        <div className="max-w-[1400px] mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { title: "Free Shipping", sub: "On orders over $200" },
            { title: "Free Returns", sub: "Within 30 days" },
            { title: "Sustainable", sub: "Ethically sourced materials" },
            { title: "Craftsmanship", sub: "Made to last a lifetime" },
          ].map((f) => (
            <div key={f.title} className="reveal">
              <p className="font-serif text-base lg:text-lg text-noir">{f.title}</p>
              <p className="text-xs text-stone mt-1 tracking-wide">{f.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section id="categories" className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-14 reveal">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Curated for you</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
            {categories.map((cat, i) => (
              <a
                key={cat.id}
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveFilter(cat.id as "women" | "men" | "accessories");
                  setVisibleCount(8);
                  setTimeout(() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }), 50);
                }}
                className="reveal group relative block overflow-hidden aspect-[3/4] md:aspect-[3/5] bg-beige/40"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-noir/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-cream">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-2">{cat.tagline}</p>
                  <h3 className="font-serif text-3xl lg:text-4xl font-light mb-3">{cat.name}</h3>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cream/90 group-hover:text-gold transition-colors">
                    Shop Now <Icon.ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRODUCTS ============ */}
      <section id="products" className="py-20 lg:py-28 bg-beige/20">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-12 reveal">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">The Edit</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-8">Featured Products</h2>
            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-1">
              {filterLabels.map((f) => (
                <button
                  key={f.key}
                  onClick={() => {
                    setActiveFilter(f.key);
                    setVisibleCount(8);
                  }}
                  className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-all ${
                    activeFilter === f.key
                      ? "bg-noir text-cream"
                      : "bg-transparent text-noir/70 hover:text-noir border border-transparent hover:border-noir/20"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-8 lg:gap-y-14">
            {visible.map((p, i) => (
              <div key={p.id} className="reveal" style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
                <ProductCard product={p} onAdd={addToCart} />
              </div>
            ))}
          </div>

          {canLoadMore && filtered.length > visibleCount && (
            <div className="text-center mt-16 reveal">
              <button
                onClick={() => setVisibleCount((c) => c + 4)}
                className="border border-noir text-noir px-10 py-3.5 text-xs uppercase tracking-[0.25em] font-medium hover:bg-noir hover:text-cream transition-colors"
              >
                Load More Products
              </button>
            </div>
          )}
          {!canLoadMore && filtered.length > 4 && (
            <p className="text-center text-stone text-sm mt-16">You've viewed all {filtered.length} products</p>
          )}
        </div>
      </section>

      {/* ============ PROMO BANNER ============ */}
      <section className="relative py-24 lg:py-36 overflow-hidden bg-noir text-cream">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover opacity-25"
          />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center reveal">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-4">Limited Edition</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-6 leading-tight">
            The Cashmere<br /><em className="text-gold">Essentials</em>
          </h2>
          <p className="text-cream/70 mb-8 leading-relaxed">
            Luxuriously soft, sustainably sourced. Our signature cashmere pieces are designed to be cherished for years to come.
          </p>
          <button
            onClick={scrollToProducts}
            className="bg-gold text-noir px-8 py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-cream transition-colors inline-flex items-center gap-3"
          >
            Discover Now <Icon.ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-14 reveal">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">What our clients say</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light">Testimonials</h2>
          </div>
          <div className="max-w-2xl mx-auto reveal">
            <div className="relative overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${testimonialIdx * 100}%)` }}
              >
                {testimonials.map((t) => (
                  <div key={t.id} className="w-full flex-shrink-0 px-4 text-center">
                    <div className="flex justify-center mb-6">
                      <Stars rating={t.rating} size="w-5 h-5" />
                    </div>
                    <blockquote className="font-serif text-xl lg:text-2xl italic leading-relaxed text-noir/90 mb-8">
                      "{t.quote}"
                    </blockquote>
                    <div className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-full overflow-hidden mb-3 border-2 border-gold/30">
                        <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                      </div>
                      <p className="font-medium text-noir">{t.name}</p>
                      <p className="text-sm text-stone mt-0.5">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={() => setTestimonialIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 border border-beige rounded-full flex items-center justify-center hover:bg-noir hover:text-cream hover:border-noir transition-colors"
                aria-label="Previous testimonial"
              >
                <Icon.ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTestimonialIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${i === testimonialIdx ? "w-8 bg-gold" : "w-1.5 bg-beige"}`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setTestimonialIdx((i) => (i + 1) % testimonials.length)}
                className="w-10 h-10 border border-beige rounded-full flex items-center justify-center hover:bg-noir hover:text-cream hover:border-noir transition-colors"
                aria-label="Next testimonial"
              >
                <Icon.ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ NEWSLETTER ============ */}
      <section className="py-20 lg:py-28 bg-noir text-cream relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-xl mx-auto px-6 text-center reveal">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-4">Stay in the know</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-4">Join the Maison</h2>
          <p className="text-cream/70 mb-8 leading-relaxed">
            Subscribe to receive early access to new collections, exclusive offers, and style inspiration delivered straight to your inbox.
          </p>
          {subscribed ? (
            <div className="bg-gold/10 border border-gold/30 p-6 flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mb-1">
                <Icon.Check className="w-5 h-5 text-gold" />
              </div>
              <p className="font-serif text-lg text-gold">Welcome to the Maison.</p>
              <p className="text-sm text-cream/70">Check your inbox for a special welcome offer.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="flex-1">
                <label htmlFor="email" className="sr-only">Email address</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError("");
                  }}
                  placeholder="Enter your email address"
                  className={`w-full bg-transparent border ${emailError ? "border-red-400" : "border-cream/20"} px-5 py-3.5 text-sm text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold transition-colors`}
                  aria-invalid={emailError ? "true" : "false"}
                  aria-describedby={emailError ? "email-error" : undefined}
                />
                {emailError && (
                  <p id="email-error" className="text-red-400 text-xs mt-2 text-left">{emailError}</p>
                )}
              </div>
              <button
                type="submit"
                className="bg-gold text-noir px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-cream transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="text-xs text-cream/40 mt-6">By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-charcoal text-cream/80">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <a href="#" className="font-serif text-2xl tracking-[0.15em] text-cream">
                MAISON <span className="text-gold">NOIR</span>
              </a>
              <p className="mt-4 text-sm leading-relaxed text-cream/60">
                Timeless fashion for the modern individual. Crafted with integrity, designed to last.
              </p>
              <div className="flex gap-3 mt-6">
                {[Icon.Instagram, Icon.Facebook, Icon.Twitter, Icon.Pinterest].map((I, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="w-9 h-9 border border-cream/15 rounded-full flex items-center justify-center hover:bg-gold hover:text-noir hover:border-gold transition-colors"
                    aria-label="Social link"
                  >
                    <I className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Shop */}
            <div>
              <h4 className="text-cream font-medium text-xs uppercase tracking-[0.2em] mb-5">Shop</h4>
              <ul className="space-y-3 text-sm">
                {["New Arrivals", "Women", "Men", "Accessories", "Sale"].map((l) => (
                  <li key={l}><a href="#" className="hover:text-gold transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="text-cream font-medium text-xs uppercase tracking-[0.2em] mb-5">Customer Care</h4>
              <ul className="space-y-3 text-sm">
                {["Contact Us", "Shipping & Delivery", "Returns & Exchanges", "Size Guide", "FAQs"].map((l) => (
                  <li key={l}><a href="#" className="hover:text-gold transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-cream font-medium text-xs uppercase tracking-[0.2em] mb-5">Contact</h4>
              <ul className="space-y-3 text-sm text-cream/60">
                <li>123 Fashion Avenue<br />New York, NY 10001</li>
                <li><a href="mailto:hello@maisonnoir.com" className="hover:text-gold transition-colors">hello@maisonnoir.com</a></li>
                <li><a href="tel:+12125551234" className="hover:text-gold transition-colors">+1 (212) 555-1234</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cream/50">
            <p>© {new Date().getFullYear()} Maison Noir. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-gold transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ============ CART DRAWER ============ */}
      {cartOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <div className="absolute inset-0 bg-noir/50" onClick={() => setCartOpen(false)} />
          <aside className="absolute top-0 right-0 bottom-0 w-full sm:w-[440px] bg-cream flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-beige">
              <h3 className="font-serif text-xl">Your Bag ({cartCount})</h3>
              <button onClick={() => setCartOpen(false)} className="p-2 -mr-2 text-noir/70 hover:text-noir" aria-label="Close cart">
                <Icon.Close className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-beige/50 flex items-center justify-center mb-4">
                    <Icon.Bag className="w-7 h-7 text-stone" />
                  </div>
                  <p className="font-serif text-lg mb-2">Your bag is empty</p>
                  <p className="text-sm text-stone mb-6">Add some beautiful pieces to get started.</p>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      scrollToProducts();
                    }}
                    className="bg-noir text-cream px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium hover:bg-gold hover:text-noir transition-colors"
                  >
                    Shop Now
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <CartItem key={item.id} item={item} onUpdate={updateQty} onRemove={removeFromCart} />
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t border-beige px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-charcoal">Subtotal</span>
                  <span className="font-serif text-xl">${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-stone">Shipping and taxes calculated at checkout.</p>
                <button className="w-full bg-noir text-cream py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold hover:text-noir transition-colors">
                  Checkout
                </button>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full text-center text-xs uppercase tracking-[0.2em] text-charcoal hover:text-gold transition-colors py-1"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
