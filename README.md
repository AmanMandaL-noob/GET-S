# Get-S Landing Page

A premium, minimal landing page for the Get-S peer-to-peer marketplace built with React, Vite, and Tailwind CSS.

## 🎨 Design

- **Style**: Premium, minimal, dark theme
- **Components**: 8 carefully designed sections
- **Typography**: Inter and Plus Jakarta Sans
- **Colors**: Blue (#0066ff) and Cyan (#00d9ff) accents on dark background
- **Effects**: Glassmorphism, 20px rounded corners, smooth transitions
- **Layout**: 12-column grid, 1280px max width, responsive design

## 📋 Sections

1. **Hero** - Main value proposition with CTA
2. **Marketplace Preview** - Featured listings (Electronics, Vehicles, Property, Services)
3. **Categories** - 8 category cards with icons
4. **Why Get-S** - 4 key benefits with glass cards
5. **How It Works** - 4-step process with visual flow
6. **Trust & Safety** - Buyer and seller protection details
7. **Download the App** - iOS and Android app promotion
8. **Footer** - Navigation, links, and language selector

## 🚀 Features

- Realistic marketplace listings with pricing and badges
- Smooth scroll behavior and transitions
- Glassmorphic UI elements
- Verified/Certified/Featured badges
- Multiple CTAs throughout the page
- Mobile-responsive design
- Premium quality comparable to Stripe, Airbnb, Notion, Linear

## 🛠️ Tech Stack

- **React 19** - UI framework
- **Vite 8** - Build tool
- **Tailwind CSS 3** - Styling
- **PostCSS** - CSS processing
- **ESLint** - Code linting

## 📦 Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm lint
```

## 🎯 Development

The dev server runs on `http://localhost:5173/`. All changes are hot-reloaded automatically.

### Key Files

- `src/App.jsx` - Main landing page component
- `src/index.css` - Global styles and Tailwind directives
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `vite.config.js` - Vite build configuration

## 🎨 Color Palette

- **Primary**: #0066ff (Blue)
- **Secondary**: #00d9ff (Cyan)
- **Dark 900**: #0f0f0f (Background)
- **Dark 800**: #1a1a1a (Cards)
- **Dark 700**: #2d2d2d (Borders)
- **Dark 300**: #a5a5a5 (Text secondary)
- **Dark 100**: #e1e1e1 (Text primary)

## 📐 Layout

- Max width: 1280px
- 12-column grid system
- Large whitespace for breathing room
- Consistent 6px spacing rhythm
- Responsive breakpoints: sm, md, lg

## 🔄 Component Structure

### Reusable Classes

- `.glass` - Glassmorphic card with backdrop blur
- `.glass-light` - Lighter variant of glass effect
- `max-w-container` - Content wrapper with max width
- `bg-dark-*` - Dark theme color palette
- `text-dark-*` - Text color palette

## 📱 Responsive Design

The page is fully responsive with mobile-first approach:
- Mobile: Single column layouts
- Tablet (sm): 2-column layouts where appropriate
- Desktop (md/lg): Full 4-column or 2-column layouts

## ✨ Highlights

✓ All 8 sections in exact order
✓ No extra sections added
✓ Realistic marketplace copy (no Lorem Ipsum)
✓ Real listing cards with pricing
✓ One clear primary CTA per section
✓ Premium quality comparable to top companies
✓ Dark theme with strategic light accents
✓ Smooth animations and transitions
✓ Glass-morphic UI elements
✓ Consistent spacing and typography

## 🚀 Production Build

```bash
npm run build
```

Output files will be in the `dist/` directory ready for deployment.

## 📄 License

© 2024 Get-S Inc. All rights reserved.
