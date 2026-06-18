# MAISON NOIR — Premium Fashion Boutique

A modern, responsive, and reactive fashion e-commerce website built with React, TypeScript, Vite, and Tailwind CSS. This project showcases a premium boutique-style layout with smooth animations, interactive features, and a timeless black/cream/gold color palette.

![Maison Noir](https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80)

## ✨ Features

### Design & Layout
- **Premium boutique aesthetic** with a sophisticated color palette (noir black, cream, beige, gold accents)
- **Mobile-first responsive design** with breakpoints for mobile, tablet, desktop, and large desktop
- **Typography**: Playfair Display (serif headings) + Poppins (sans-serif body) from Google Fonts
- **Smooth CSS transitions** and hover effects on all interactive elements
- **Custom scrollbar** matching the brand palette
- **Sticky navigation** with backdrop blur and scroll-aware shadow
- **Scroll-reveal animations** using Intersection Observer API
- **Semantic HTML5** with ARIA labels for accessibility

### Interactive Features
- **Responsive hamburger menu** for mobile navigation
- **Product filtering system** (All / Women / Men / Accessories)
- **Shopping cart functionality**:
  - Add to cart from product cards
  - Cart counter badge in header
  - Slide-out cart drawer with quantity controls
  - Remove items, adjust quantities
  - Subtotal calculation
  - Empty state handling
- **Load More Products** button for pagination
- **Auto-rotating testimonial carousel** with manual controls and dot indicators
- **Newsletter signup form** with email validation and success state
- **Smooth scrolling** between sections
- **Category quick-links** that filter and scroll to products

### Key Sections
1. **Announcement Bar** — Auto-scrolling marquee with promotional messages
2. **Header** — Logo, navigation, search, account, cart with counter
3. **Hero Section** — Full-height fashion banner with CTA buttons
4. **Trust Bar** — Key selling points (free shipping, returns, sustainability)
5. **Categories** — Three large category cards (Women, Men, Accessories)
6. **Featured Products Grid** — Responsive grid with 8+ products, filters, load more
7. **Promo Banner** — Editorial-style promotional section
8. **Testimonials** — Client reviews with carousel, avatars, ratings
9. **Newsletter** — Email signup with validation
10. **Footer** — Links, social icons, contact info, copyright

### Product Card Features
- Hover zoom effect on product images
- "Add to Cart" button that slides up on hover
- Sale / New / Bestseller badges
- Star ratings
- Original vs. sale price display
- Truncated product names

## 🛠 Technologies Used

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework with hooks (useState, useEffect, useCallback) |
| **TypeScript** | Type safety and better developer experience |
| **Vite 7** | Fast build tool and dev server |
| **Tailwind CSS 4** | Utility-first CSS with custom theme |
| **Unsplash** | High-quality fashion imagery |
| **Google Fonts** | Playfair Display & Poppins |
| **Intersection Observer API** | Scroll-triggered animations |

## 📁 File Structure

```
fashion-store-layout/
├── src/
│   ├── App.tsx          # Main application component (all UI + logic)
│   ├── data.ts          # Product, category, and testimonial data
│   ├── index.css        # Tailwind imports + custom theme + animations
│   ├── main.tsx         # React entry point
│   └── utils/
│       └── cn.ts        # Tailwind class merging utility
├── index.html           # HTML shell with Google Fonts + meta tags
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── README.md            # You are here
```

## 🚀 How to Run

### Local Development

```bash
# Install dependencies
npm install

# Start dev server (runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Requirements
- Node.js 18+
- npm or yarn

## 🎨 Key Design Decisions

1. **Color Palette**: Chose a classic fashion palette of deep black (`#0a0a0a`), warm cream (`#f8f5f0`), beige (`#e8e0d5`), and antique gold (`#c9a96e`) to evoke luxury boutiques.

2. **Typography Pairing**: Playfair Display (elegant serif) for headings creates editorial sophistication, while Poppins (clean geometric sans) ensures body text is highly readable.

3. **Micro-interactions**:
   - Product images scale on hover (0.7s easing)
   - "Add to Cart" slides up on hover
   - Nav links have animated gold underline
   - Cart drawer slides in from the right
   - Elements fade and rise into view as you scroll

4. **Accessibility**:
   - ARIA labels on all interactive elements
   - Semantic HTML (`header`, `nav`, `section`, `article`, `footer`)
   - Keyboard-navigable buttons
   - Form validation with aria-invalid/aria-describedby
   - Sufficient color contrast ratios

5. **Performance**:
   - Lazy-loaded images
   - Intersection Observer (only animates elements in view)
   - Passive scroll event listeners
   - Production build with code splitting

6. **Mobile-First**: Layout starts at 2 columns on mobile, scales to 3 on tablet, 4 on desktop for the product grid. Cart drawer is full-width on mobile, fixed-width on larger screens.

## 🖼️ Screenshots

*Screenshots will be added here:*
- Desktop homepage view
- Mobile navigation
- Cart drawer open
- Product grid with filters
- Testimonial carousel
- Newsletter signup

## 🔮 Future Enhancements

- [ ] Product quick-view modal
- [ ] Wishlist functionality
- [ ] Search with autocomplete
- [ ] Product detail pages with image gallery
- [ ] Size selector on product cards
- [ ] Multiple product images
- [ ] User authentication / account pages
- [ ] Checkout flow (shipping, payment)
- [ ] Multi-currency support
- [ ] Dark/light mode toggle
- [ ] Related products section
- [ ] Instagram feed integration
- [ ] Blog / Journal section

## 📝 Credits

- **Images**: [Unsplash](https://unsplash.com) — fashion photography from various creators
- **Fonts**: [Google Fonts](https://fonts.google.com) — Playfair Display, Poppins
- **Icons**: Custom inline SVG (no external icon library)
- **Inspiration**: Luxury fashion brands like The Row, Totême, and Khaite

## 📄 License

This project is available under the MIT License. Feel free to use it as a starting point for your own projects.

---

Built with attention to detail and a passion for clean, elegant design. ✨
