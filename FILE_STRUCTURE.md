# 📂 Project File Structure

## Complete File Organization

```
vandy-dance/
│
├── 📄 Configuration Files
│   ├── package.json              # Dependencies and scripts
│   ├── tsconfig.json             # TypeScript configuration
│   ├── tailwind.config.ts        # Tailwind CSS colors and theme
│   ├── postcss.config.js         # PostCSS configuration
│   └── next.config.ts            # Next.js configuration
│
├── 📁 src/
│   │
│   ├── app/                      # App Router pages (Next.js 13+)
│   │   ├── layout.tsx            # Root layout + GA4 analytics
│   │   ├── page.tsx              # Homepage (all improvements)
│   │   ├── globals.css           # Global styles and animations
│   │   │
│   │   ├── classes/
│   │   │   └── page.tsx          # Classes with filters (#3)
│   │   │
│   │   ├── instructors/
│   │   │   └── page.tsx          # Instructor profiles (#5)
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx          # About us page (#8)
│   │   │
│   │   ├── trial/
│   │   │   └── page.tsx          # Trial booking form (#2)
│   │   │
│   │   ├── enroll/
│   │   │   └── page.tsx          # Enrollment & pricing (#2)
│   │   │
│   │   ├── faq/
│   │   │   └── page.tsx          # FAQ section (#8)
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx          # Contact form & info (#10)
│   │   │
│   │   ├── privacy/
│   │   │   └── page.tsx          # Privacy policy
│   │   │
│   │   └── terms/
│   │       └── page.tsx          # Terms of service
│   │
│   ├── components/               # Reusable components
│   │   ├── Header.tsx            # Navigation header (sticky menu)
│   │   ├── Footer.tsx            # Footer with contact info
│   │   └── StickyMobileNav.tsx   # Mobile bottom nav (#6)
│   │
│   └── data/
│       └── studio.ts             # All content (classes, instructors, etc.)
│
├── 📁 public/                    # Static assets
│   ├── instructors/              # Instructor photos (add here)
│   └── [images go here]          # Hero images, etc.
│
├── 📚 Documentation
│   ├── README.md                 # Main documentation
│   ├── QUICK_START.md            # 5-step setup guide
│   ├── IMPLEMENTATION_GUIDE.md   # Detailed customization
│   ├── IMPROVEMENTS_MAP.md       # All 10 improvements explained
│   ├── COMPLETE.md               # Final summary
│   └── FILE_STRUCTURE.md         # This file
│
└── .gitignore
```

---

## 📄 Key Files Explained

### Configuration

**`package.json`**
- Project metadata
- Dependencies: Next.js, React, Tailwind, Lucide icons
- Scripts: `npm run dev`, `npm run build`

**`tailwind.config.ts`**
- Color theme (primary purple #d946ef, secondary pink #ec4899)
- Font settings
- Breakpoints for responsiveness

**`tsconfig.json`**
- TypeScript strict mode enabled
- Path aliases: `@/*` → `src/*`

**`next.config.ts`**
- React strict mode
- Performance optimizations

---

### App Routes (Pages)

Each file creates a page at the corresponding URL:

| File | URL | Purpose |
|------|-----|---------|
| `app/page.tsx` | `/` | Homepage |
| `app/classes/page.tsx` | `/classes` | Class schedule |
| `app/trial/page.tsx` | `/trial` | Trial booking |
| `app/enroll/page.tsx` | `/enroll` | Enrollment |
| `app/instructors/page.tsx` | `/instructors` | Teacher profiles |
| `app/about/page.tsx` | `/about` | About studio |
| `app/faq/page.tsx` | `/faq` | FAQ section |
| `app/contact/page.tsx` | `/contact` | Contact form |
| `app/privacy/page.tsx` | `/privacy` | Privacy policy |
| `app/terms/page.tsx` | `/terms` | Terms of service |

---

### Components

**`Header.tsx`**
- Navigation menu
- Logo
- "Trial Class" and "Enroll Now" buttons
- Mobile hamburger menu

**`Footer.tsx`**
- Contact information
- Social media links
- Quick navigation
- Copyright

**`StickyMobileNav.tsx`**
- Always visible on mobile phones
- 3 buttons: Schedule | Trial | Enroll
- Positioned at bottom

---

### Data Management

**`data/studio.ts`**
- Centralized content management
- Arrays: `classes`, `instructors`, `testimonials`, `faqs`
- Edit here to update site content

---

## 🎨 Styles Architecture

### CSS Cascade
1. **`globals.css`** - Global styles, animations, reset
2. **`tailwind.config.ts`** - Color definitions
3. **Inline Tailwind** - Per-component styling with `className`

### Responsive Design
- Mobile first: `sm:`, `md:`, `lg:`, `xl:` prefixes
- Breakpoints:
  - Mobile: <640px
  - Tablet: 640-1024px
  - Desktop: >1024px

### Color System
```typescript
// Primary: Purple (CTAs, headers)
#d946ef or text-primary, bg-primary

// Secondary: Pink (Hover states)
#ec4899 or text-secondary, hover:bg-secondary

// Dark: Footer backgrounds
#0f172a or bg-dark
```

---

## 📊 Content Data Structure

### Classes
```typescript
{
  id: number
  name: string          // "Ballet Basics"
  style: string         // "Ballet"
  ageGroup: string      // "3-5"
  level: string         // "Beginner"
  time: string          // "Mon & Wed 4:00 PM"
  duration: string      // "45 mins"
  attire: string        // "Pink leotard..."
  instructor: string    // "Sarah Johnson"
  recommended: boolean  // true for beginner classes
}
```

### Instructors
```typescript
{
  id: number
  name: string
  title: string
  specialties: string[]
  bio: string
  experience: string    // "15 years"
  philosophy: string
  image: string         // path to photo
}
```

### Testimonials
```typescript
{
  id: number
  name: string
  quote: string
  rating: number        // 1-5 stars
}
```

### FAQs
```typescript
{
  id: number
  question: string
  answer: string
}
```

---

## 🔧 Development Workflow

### Adding a New Page
1. Create `src/app/[pagename]/page.tsx`
2. Add navigation link in `Header.tsx`
3. Add footer link in `Footer.tsx`

### Adding a New Class
1. Edit `src/data/studio.ts`
2. Add object to `classes` array
3. Site updates automatically

### Updating Instructor
1. Edit `src/data/studio.ts`
2. Modify instructor object in `instructors` array
3. Add photo to `/public/instructors/`
4. Update `image` path

### Updating Testimonial
1. Edit `src/data/studio.ts`
2. Add/modify object in `testimonials` array
3. Recompile (automatic in dev mode)

---

## 📱 Component Usage

### Header Component
```typescript
import Header from "@/components/Header"

// Used in: src/app/layout.tsx
// Displays on every page
```

### Footer Component
```typescript
import Footer from "@/components/Footer"

// Used in: src/app/layout.tsx
// Displays on every page
```

### Sticky Mobile Nav
```typescript
import StickyMobileNav from "@/components/StickyMobileNav"

// Used in: src/app/layout.tsx
// Only visible on mobile (<768px)
```

---

## 🚀 Build & Deploy

### Local Development
```bash
npm run dev
# Runs on http://localhost:3000
```

### Production Build
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
vercel
```

---

## 📝 File Size Overview

| Category | Approx Size |
|----------|-----------|
| CSS (Tailwind) | ~45KB |
| JavaScript | ~200KB |
| HTML (per page) | ~50-100KB |
| Images | Custom (currently none) |
| **Total Initial Load** | **~300KB** |

*Note: Sizes are gzipped. Actual page loads are much smaller.*

---

## 🔍 Key Implementation Details

### Responsive Classes
```typescript
// Desktop layout (2 columns)
<div className="grid md:grid-cols-2 gap-8">

// Mobile layout (1 column)
// "md:" prefix means "on medium screens and up"
```

### Interactive Elements
```typescript
// Client-side interactivity (React state)
'use client'  // Required directive

// Class filters, form handling, menus
```

### SEO Meta Tags
```typescript
// In layout.tsx:
export const metadata: Metadata = {
  title: "...",
  description: "...",
}
```

---

## 🎯 Navigation Map

```
Header (top of every page)
├── Logo → /
├── Classes → /classes
├── Instructors → /instructors
├── About → /about
├── FAQ → /faq
├── Contact → /contact
├── Trial Class (CTA) → /trial
└── Enroll Now (CTA) → /enroll

Footer (bottom of every page)
├── Quick Links
│   ├── Classes
│   ├── Instructors
│   ├── About
│   └── Contact
├── Contact Info (phone, email, address)
├── Social Links (Facebook, Instagram)
└── Legal (Privacy, Terms)

Mobile Bottom Nav (sticky on mobile)
├── Schedule → /classes
├── Trial → /trial
└── Enroll → /enroll
```

---

## 💾 Asset Organization

```
public/
├── instructors/
│   ├── sarah.jpg      # Instructor photos
│   ├── maria.jpg
│   ├── james.jpg
│   └── emily.jpg
│
└── [Add other assets here]
    ├── hero.jpg
    ├── recital.jpg
    └── classes/
        ├── ballet.jpg
        └── ...
```

---

## 🔐 Security Files

- `/src/app/privacy/page.tsx` - Privacy Policy (template)
- `/src/app/terms/page.tsx` - Terms of Service (template)
- Both can be customized for your studio

---

## 📚 Learning Resources

- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

---

## ✅ Pre-Deployment Checklist

- [ ] All content updated in `/src/data/studio.ts`
- [ ] All images added to `/public/`
- [ ] Contact info updated throughout
- [ ] Phone number and email verified
- [ ] GA4 ID added to `layout.tsx`
- [ ] All pages tested locally
- [ ] Mobile design checked on real device
- [ ] Links verified (no 404s)
- [ ] Forms tested
- [ ] Ready to deploy!

---

**This file structure is optimized for:**
- ✅ Easy content updates
- ✅ Scalability (easy to add pages)
- ✅ Performance (optimized for Next.js)
- ✅ Maintainability (organized, well-commented)
- ✅ SEO (semantic HTML, fast loading)

---

For detailed information on each file, see:
- **QUICK_START.md** - How to get started
- **IMPLEMENTATION_GUIDE.md** - How to customize
- **IMPROVEMENTS_MAP.md** - What each improvement does
