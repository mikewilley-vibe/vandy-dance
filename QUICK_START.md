# ⚡ Quick Start Checklist

Get your Vandy Dance website live in 5 steps!

## ✅ Step 1: Customize Your Content (15 minutes)

Edit `/src/data/studio.ts`:
- [ ] Update class names and schedules
- [ ] Update instructor names and bios
- [ ] Update testimonials
- [ ] Update FAQs

Search and replace throughout project:
- [ ] Replace `(317) 681-2424` with your phone
- [ ] Replace `Taylor@VandyDanceCompany.com` with your email
- [ ] Replace `249 N Madison Ave, Greenwood, IN 46142` with your address

## ✅ Step 2: Upload Your Images (10 minutes)

1. Add to `/public/` folder:
   - [ ] `hero.jpg` - Main hero image (dancers in action)
   - [ ] `instructors/sarah.jpg`, `maria.jpg`, etc. - Instructor photos
   - [ ] Any other dance studio photos

2. Update image references in components (search for "placeholder" in code)

## ✅ Step 3: Set Up Analytics (5 minutes)

1. Get your Google Analytics 4 ID from [google.com/analytics](https://google.com/analytics)
2. Edit `src/app/layout.tsx`
3. Replace `GA_MEASUREMENT_ID` with your actual ID (appears twice):
```typescript
gtag('config', 'G-YOUR_ID_HERE');
```

## ✅ Step 4: Deploy to Vercel (5 minutes)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Follow the prompts. Your site will be live immediately!

## ✅ Step 5: Test Everything (10 minutes)

- [ ] Visit your deployed site
- [ ] Click all CTA buttons
- [ ] Test mobile responsiveness
- [ ] Fill out trial class form
- [ ] Check contact page
- [ ] Test class filters
- [ ] Verify all links work
- [ ] Check GA4 is tracking

---

## 🎯 What Each Page Does

| Page | Purpose | Key CTAs |
|------|---------|----------|
| **Home** | First impression & value prop | Book Trial, View Schedule |
| **Classes** | Browse & filter classes | Try Free, Enroll |
| **Trial** | Quick registration form | Book My Free Trial |
| **Enroll** | Explain pricing & process | Choose Plan |
| **Instructors** | Build trust with teacher bios | Book Trial |
| **About** | Tell your studio's story | Book Trial |
| **FAQ** | Answer common questions | Contact, Book Trial |
| **Contact** | Direct communication | Send Message |

---

## 📊 Launch Day Checklist

Before you tell people about your site:

- [ ] Site is deployed and live
- [ ] All phone numbers and emails updated
- [ ] Trial booking form working
- [ ] GA4 tracking is active
- [ ] Mobile version tested
- [ ] All links working
- [ ] Social media links updated (Facebook, Instagram)
- [ ] Business address correct

---

## 🎯 First Week Goals

- [ ] Get first 10 visitors
- [ ] Get first trial booking
- [ ] Optimize based on real user feedback
- [ ] Add your actual instructor photos
- [ ] Add real class schedule
- [ ] Connect email notifications (SendGrid/Mailchimp)

---

## 💡 Pro Tips

### Quick Wins:
1. **Add Photos** - The biggest impact on conversions
2. **Update Classes** - Make sure schedule is current
3. **Add Testimonials** - Even 3-5 real ones dramatically boost trust
4. **Enable Notifications** - Email parents when they fill out forms

### Conversion Boosters:
1. Put your best instructor photos on homepage
2. Add a recent performance/recital video to home page
3. Create 3-5 blog posts on "What to expect" topics
4. Ask parents to leave reviews/testimonials

### Mobile First:
- Test on actual phones (not just browser dev tools)
- Ensure tap targets are 48px minimum
- Check load times on 4G

---

## 🚀 Next Phase: Connect Services

Once the site is live, connect these for full automation:

### Email Notifications (SendGrid - Free Tier)
```
Trial form submit → Auto-confirmation email → Parent sees booking
```

### Payment Processing (Stripe - Free to Start)
```
Enrollment form → Stripe checkout → Auto-receipt email
```

### SMS Reminders (Twilio - Optional)
```
Class reminder → SMS 2 hours before → Parent gets reminder
```

### Customer Management (HubSpot - Free CRM)
```
Trial booking → CRM → Track follow-up → Conversion
```

---

## 📞 Support

### Build Errors?
```bash
npm install              # Reinstall dependencies
npm run build           # Check build errors
npm run dev             # Run locally to debug
```

### Styling Issues?
Edit `tailwind.config.ts` or `src/app/globals.css`

### Content Updates?
Always edit `/src/data/studio.ts` for classes, instructors, FAQs

### Want to Add Features?
- Blog posts → Create `/app/blog/[slug]/page.tsx`
- New pages → Create `/app/new-page/page.tsx`
- API endpoints → Create `/app/api/[route]/route.ts`

---

## 🎉 You're Ready!

Your Vandy Dance Company website is fully functional and ready to convert students!

**Next step**: Deploy to Vercel and start collecting trial bookings.

Questions? Check `IMPLEMENTATION_GUIDE.md` or `README.md`

---

**Happy dancing! 💃🕺**
