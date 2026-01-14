# Vandy Dance Company Website

A modern, high-converting website for Vandy Dance Company featuring everything needed to attract students and streamline enrollment.

## Features

### 🎯 Conversion-Focused Design
- **Strong Hero Section** - Benefit-driven headline visible in 5 seconds
- **Clear CTAs** - "Book Trial", "Enroll Now", "View Schedule" prominently placed
- **Sticky Mobile Nav** - Easy access to key actions on mobile devices
- **Trial Class Flow** - Low-commitment option with quick registration form

### 📚 Comprehensive Class System
- **Dynamic Filtering** - Filter by age group, dance style, and experience level
- **Detailed Class Info** - Duration, attire requirements, skill expectations
- **"Recommended for Beginners"** - Badges to help first-time students
- **Mobile-Friendly Schedule** - Easy to browse on phones

### 👥 Trust & Social Proof
- **Instructor Profiles** - Photo, background, philosophy, years of experience
- **Testimonials** - Parent and student quotes with ratings
- **FAQ Section** - Answers to common questions

### 📱 Mobile Optimized
- Responsive design for all screen sizes
- Large tap targets for CTAs
- Fast image loading
- Sticky bottom navigation on mobile

### 📊 SEO Ready
- Semantic HTML structure
- Page titles optimized for local search
- GA4 tracking ready (configure with your measurement ID)
- Meta tags and descriptions

## Pages

- **Home** - Hero section with value prop, benefits, class overview, testimonials, FAQ preview
- **Classes** - Filterable class schedule with detailed information
- **Instructors** - Detailed instructor profiles and biographies
- **About** - Studio mission, values, story, and leadership
- **Trial** - Free trial class registration with quick form
- **Enroll** - Enrollment options and pricing
- **FAQ** - Comprehensive FAQ section
- **Contact** - Contact form and studio information
- **Privacy** - Privacy policy
- **Terms** - Terms of service

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm start
```

## Customization

### Update Studio Information
Edit `/src/data/studio.ts` to:
- Add/update classes
- Modify instructor profiles
- Update FAQs and testimonials

### Branding
- Colors: Update in `tailwind.config.ts` (primary, secondary, dark)
- Logo: Replace in Header component
- Images: Add photos to `/public` folder

### Analytics
1. Update GA4 measurement ID in `src/app/layout.tsx`
2. Replace `GA_MEASUREMENT_ID` with your actual ID

### Contact Information
Update in:
- Header (phone number in menu)
- Footer (all contact info)
- Contact page

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS
- **Components**: React with TypeScript
- **Icons**: Lucide React
- **Type Safety**: TypeScript

## Performance

- ⚡ Static site generation for fast load times
- 🎨 CSS animations and smooth transitions
- 📦 Optimized bundle size
- 🔍 SEO-friendly architecture

## Deployment

This site is ready to deploy to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any Node.js hosting provider

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

## Future Enhancements

- [ ] Integrate payment processing (Stripe/Square)
- [ ] Online registration form backend
- [ ] Student portal with class attendance tracking
- [ ] Email notifications for class updates
- [ ] Blog for SEO content (dance tips, age recommendations, etc.)
- [ ] Photo gallery with class images and recital photos
- [ ] Class waitlist management
- [ ] Gift cards / class packages management
- [ ] Student progress tracking
- [ ] Recital/performance registration system

## Support

For questions or to customize this site, contact the development team or visit the studio at:

**Vandy Dance Company**  
249 N Madison Ave, Greenwood, IN 46142  
(317) 681-2424  
Taylor@VandyDanceCompany.com

---

Built with ❤️ for dancers everywhere.
