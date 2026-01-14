# ✅ Launch Checklist - Vandy Dance Company Website

## Pre-Launch: Content & Setup (30 minutes)

### Content Updates
- [ ] Update `/src/data/studio.ts`:
  - [ ] Class names and schedules
  - [ ] Instructor names, titles, bios
  - [ ] Teaching philosophies
  - [ ] Testimonials (update with real quotes)
  - [ ] FAQ answers specific to your studio

### Contact Information (Replace Everywhere)
- [ ] Phone: Replace `(317) 681-2424` with your number
- [ ] Email: Replace `Taylor@VandyDanceCompany.com` with your email
- [ ] Address: Replace `249 N Madison Ave, Greenwood, IN 46142` with your location
- [ ] Studio hours: Update in multiple locations

### Verify Content
- [ ] All class times are accurate
- [ ] All instructor info is complete
- [ ] Testimonials are appropriate
- [ ] FAQs answer YOUR common questions
- [ ] About page reflects your studio
- [ ] Contact page has correct hours

---

## Images & Branding (30-60 minutes)

### Image Assets
- [ ] Hero image for homepage (save as `/public/hero.jpg`)
- [ ] Instructor photos (save to `/public/instructors/`)
  - [ ] Sarah's photo → `/public/instructors/sarah.jpg`
  - [ ] Maria's photo → `/public/instructors/maria.jpg`
  - [ ] James's photo → `/public/instructors/james.jpg`
  - [ ] Emily's photo → `/public/instructors/emily.jpg`
- [ ] Class photos (optional, for future blog)
- [ ] Recital/performance photos (optional)

### Colors & Branding
- [ ] Review `tailwind.config.ts` colors
  - [ ] Primary purple: `#d946ef` (correct?)
  - [ ] Secondary pink: `#ec4899` (correct?)
  - [ ] Dark color: `#0f172a` (correct?)
- [ ] Logo/branding ready to use
- [ ] Font preferences set (system fonts used)

### Photo Update Instructions
1. Save images to `/public/` folder
2. Find placeholder divs marked "Photo Here"
3. Replace with: `<Image src="/path.jpg" alt="description" />`
4. Test that images load

---

## Analytics Setup (15 minutes)

### Google Analytics 4
- [ ] Have GA4 measurement ID ready (format: `G-XXXXXXXXXX`)
- [ ] Open `src/app/layout.tsx`
- [ ] Find and replace `GA_MEASUREMENT_ID` with your ID (appears 2x)
- [ ] Save file
- [ ] Will be active after deployment

### Conversion Events to Track
- [ ] Trial booking clicks
- [ ] Enrollment form submissions
- [ ] Schedule page views
- [ ] Class filter interactions
- [ ] Contact form submissions
- [ ] Instructor page views

---

## Testing (30 minutes - ESSENTIAL!)

### Local Testing
- [ ] Run `npm run dev`
- [ ] Site loads at http://localhost:3000
- [ ] No console errors

### Homepage
- [ ] Hero section displays correctly
- [ ] Value prop is clear
- [ ] CTAs are clickable and visible
- [ ] Mobile responsive view works

### Classes Page
- [ ] Classes display correctly
- [ ] Filters work (age, style, level)
- [ ] "Try Free" and "Enroll" buttons work
- [ ] Mobile drawer filter works

### Trial Page
- [ ] Form displays correctly
- [ ] All form fields work
- [ ] Validation works (try submit empty)
- [ ] Success message appears (if you set it up)

### Enrollment Page
- [ ] Pricing options display
- [ ] All information is current
- [ ] CTAs are visible

### Instructors Page
- [ ] All 4 instructors display
- [ ] Bios are accurate
- [ ] Photos appear (or placeholders)
- [ ] Specialties badges show

### Mobile Testing (CRITICAL!)
- [ ] Open on actual phone/tablet
- [ ] Test on 2+ different devices if possible
- [ ] Verify sticky bottom nav appears
- [ ] Verify buttons are tappable (not too small)
- [ ] Verify text is readable (no zooming needed)
- [ ] Verify images load quickly
- [ ] Test at 4G speed if possible

### Forms Testing
- [ ] Trial form works end-to-end
- [ ] Enroll form works (or shows message)
- [ ] Contact form works
- [ ] All required fields enforced

### Navigation Testing
- [ ] Header menu works on desktop
- [ ] Header menu works on mobile
- [ ] All links go to correct pages
- [ ] No 404 errors
- [ ] Footer links work
- [ ] Mobile sticky nav works

### Browser Compatibility
- [ ] Chrome (latest)
- [ ] Safari (latest)
- [ ] Firefox (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

---

## Deployment (10 minutes)

### Pre-Deployment
- [ ] All customization complete
- [ ] Local build succeeds: `npm run build`
- [ ] No build errors or warnings
- [ ] All testing complete
- [ ] Ready to go live!

### Deploy to Vercel
```bash
# Install Vercel CLI (one-time)
npm i -g vercel

# Deploy (from project directory)
cd /Users/mikewilley/vandy-dance
vercel
```

- [ ] Follow Vercel setup (link GitHub if prompted)
- [ ] Choose correct project settings
- [ ] Deploy confirmed
- [ ] Site is live!

### Verify Live Site
- [ ] Visit your live URL (provided by Vercel)
- [ ] Site loads correctly
- [ ] No errors in console
- [ ] Images load
- [ ] Mobile responsive
- [ ] GA4 tracking initialized (check Google Analytics dashboard)

---

## Post-Launch: Optimization (First Week)

### Monitoring
- [ ] Check Google Analytics daily
- [ ] Monitor:
  - [ ] Visitor count
  - [ ] Pages visited
  - [ ] CTA clicks
  - [ ] Form submissions
  - [ ] Mobile vs desktop traffic
  - [ ] Geographic location
  - [ ] Traffic sources

### Immediate Optimizations
- [ ] If hero image missing, add best class photo
- [ ] If photos slow page, optimize image sizes
- [ ] If CTAs not getting clicks, consider:
  - [ ] Changing button color
  - [ ] Changing button text
  - [ ] Moving button position
  - [ ] Making text larger

### Email Setup (Optional but Recommended)
- [ ] Set up SendGrid for email confirmations
- [ ] Auto-reply when trial is booked
- [ ] Auto-reply for contact form

### Social Media
- [ ] Link website in Facebook bio
- [ ] Link website in Instagram bio
- [ ] Update Google Business Profile with new site URL
- [ ] Post about new website on social

---

## Ongoing Tasks (Weekly/Monthly)

### Weekly
- [ ] Monitor Google Analytics
- [ ] Respond to form submissions
- [ ] Check for broken links
- [ ] Review user feedback

### Monthly
- [ ] Update class schedule if changed
- [ ] Add new testimonials
- [ ] Optimize based on data
- [ ] Consider blog posts or content updates

### Quarterly
- [ ] Update photos/gallery
- [ ] Refresh testimonials
- [ ] Review conversion metrics
- [ ] Plan new features/content

---

## Emergency Troubleshooting

### Site Won't Deploy
```bash
npm install
npm run build
# Check for errors
vercel --prod  # Deploy with verbose output
```

### Site Is Slow
- [ ] Check Google PageSpeed Insights
- [ ] Compress hero image
- [ ] Check Vercel analytics
- [ ] Optimize large images

### Forms Not Working
- [ ] Check browser console (F12)
- [ ] Verify form fields have correct names
- [ ] Check that backend is ready (if using)
- [ ] Test in different browser

### Mobile Design Broken
- [ ] Test on actual device
- [ ] Clear browser cache
- [ ] Check responsive classes
- [ ] Verify viewport meta tag

### Images Not Loading
- [ ] Verify file path is correct
- [ ] Check file exists in `/public/`
- [ ] Use relative paths: `/image.jpg`
- [ ] Check file permissions

---

## Success Indicators

### Week 1: Foundation
- ✅ Site is live and accessible
- ✅ All pages load without errors
- ✅ Mobile is fully functional
- ✅ Analytics are tracking

### Week 2: Traction
- ✅ First 50+ visitors
- ✅ First few trial bookings
- ✅ Positive initial feedback
- ✅ No major issues reported

### Month 1: Performance
- ✅ 200+ monthly visitors
- ✅ 10+ trial bookings
- ✅ 50%+ conversion rate
- ✅ Pages averaging 2+ minutes
- ✅ <2s load time

### Month 3: Growth
- ✅ 500+ monthly visitors
- ✅ 20+ trial bookings
- ✅ Regular enrollments
- ✅ Improving conversion rate
- ✅ Positive analytics trend

---

## Final Reminders

✅ **Before You Deploy**
- All content updated
- All images ready
- All links tested
- Mobile tested
- Build succeeds

✅ **Deployment Day**
- Deploy to Vercel
- Verify live site
- Test all features
- Check analytics

✅ **After Launch**
- Monitor analytics daily
- Respond to inquiries
- Update social media
- Optimize based on data

---

## Checklist Summary

| Phase | Status | Notes |
|-------|--------|-------|
| Content Update | ⬜ | Edit `/src/data/studio.ts` |
| Contact Info | ⬜ | Search & replace |
| Images | ⬜ | Add to `/public/` |
| Analytics | ⬜ | Update GA4 ID |
| Testing | ⬜ | Test on mobile |
| Deployment | ⬜ | `vercel deploy` |
| Verification | ⬜ | Live site check |
| Optimization | ⬜ | Monitor GA4 |

---

## Quick Reference: Command Cheatsheet

```bash
# Development
npm run dev              # Start dev server

# Building
npm run build            # Build for production

# Deployment
npm i -g vercel          # Install Vercel (one-time)
vercel                   # Deploy to Vercel
vercel --prod            # Production deployment

# Troubleshooting
npm install              # Reinstall dependencies
rm -rf .next             # Clear build cache
npm run build            # Test build locally
```

---

## 🎯 Your Path to Launch

1. **Now** (30 min): Update content & images
2. **Today** (1 hour): Test everything
3. **Today** (5 min): Deploy with `vercel`
4. **This Week** (30 min): Monitor analytics
5. **Ongoing**: Optimize based on data

---

## 📞 Need Help?

- **QUICK_START.md** - Fast setup guide
- **IMPLEMENTATION_GUIDE.md** - Detailed customization
- **README.md** - Full documentation
- **IMPROVEMENTS_MAP.md** - Feature locations

---

## ✨ You're Ready!

All checks passed? → Deploy now: `vercel`

Questions? → Check documentation files

Need support? → See "Need Help?" above

---

**🚀 Ready to Launch Your Vandy Dance Website!**

Good luck! 💃🕺

---

*Print this checklist or check off each item as you go.*

*Completion time: 2-3 hours (including testing)*

*Live in minutes with Vercel!*
