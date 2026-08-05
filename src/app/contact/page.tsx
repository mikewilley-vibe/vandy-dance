import Link from 'next/link'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import MobileContactMethods from '@/components/MobileContactMethods'

export default function ContactPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-inner text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">Contact</p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-6xl">
            We&apos;d love to hear from you
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            Questions about classes, trials, or joining the studio — we’re here.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="display-title text-3xl">Get in touch</h2>

              <div className="mt-8 space-y-4 animate-stagger">
                <a
                  href="tel:+13176812424"
                  className="flex gap-4 border border-navy/10 bg-white p-5 transition hover:border-navy/30"
                >
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-blush" />
                  <div>
                    <h3 className="font-semibold text-ink">Call us</h3>
                    <p className="mt-1 text-navy font-medium">(317) 681-2424</p>
                    <p className="mt-1 text-sm text-muted">Mon–Fri 4–8 PM · Sat 10 AM–2 PM</p>
                  </div>
                </a>

                <a
                  href="mailto:taylor@vandydancecompany.com"
                  className="flex gap-4 border border-navy/10 bg-white p-5 transition hover:border-navy/30"
                >
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-blush" />
                  <div>
                    <h3 className="font-semibold text-ink">Email us</h3>
                    <p className="mt-1 break-all font-medium text-navy">
                      Taylor@VandyDanceCompany.com
                    </p>
                    <p className="mt-1 text-sm text-muted">Response within about 2 hours</p>
                  </div>
                </a>

                <a
                  href="https://maps.google.com/?q=249+N+Madison+Ave+Greenwood+IN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 border border-navy/10 bg-white p-5 transition hover:border-navy/30"
                >
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-blush" />
                  <div>
                    <h3 className="font-semibold text-ink">Visit us</h3>
                    <p className="mt-1 font-medium text-ink">249 N Madison Ave</p>
                    <p className="text-muted">Greenwood, IN 46142</p>
                  </div>
                </a>

                <div className="flex gap-4 border border-navy/10 bg-white p-5">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-blush" />
                  <div>
                    <h3 className="font-semibold text-ink">Studio hours</h3>
                    <div className="mt-2 space-y-1 text-sm text-muted">
                      <p><span className="font-medium text-ink">Mon–Fri:</span> 4:00 PM – 8:00 PM</p>
                      <p><span className="font-medium text-ink">Saturday:</span> 10:00 AM – 2:00 PM</p>
                      <p><span className="font-medium text-ink">Sunday:</span> Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 h-64 overflow-hidden border border-navy/10 bg-mist">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3050.5555555555556!2d-86.3833333!3d39.6222222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886c6a9d4c9c9c9d%3A0x9c9c9c9c9c9c9c9c!2s249%20N%20Madison%20Ave%2C%20Greenwood%2C%20IN%2046142!5e0!3m2!1sen!2sus!4v1234567890"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vandy Dance Company location"
                />
              </div>
            </div>

            <div>
              <h2 className="display-title text-3xl">Send a message</h2>
              <form className="mt-8 space-y-5 border border-navy/10 bg-white p-6 md:p-8">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Name <span className="text-blush">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-md border border-navy/15 px-4 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Email <span className="text-blush">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    className="w-full rounded-md border border-navy/15 px-4 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">Phone</label>
                  <input
                    type="tel"
                    placeholder="(XXX) XXX-XXXX"
                    className="w-full rounded-md border border-navy/15 px-4 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Subject <span className="text-blush">*</span>
                  </label>
                  <select
                    className="w-full rounded-md border border-navy/15 px-4 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                    required
                  >
                    <option value="">Select a topic…</option>
                    <option value="general">General inquiry</option>
                    <option value="trial">Trial class question</option>
                    <option value="enrollment">Enrollment help</option>
                    <option value="schedule">Schedule question</option>
                    <option value="instructor">Instructor inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink">
                    Message <span className="text-blush">*</span>
                  </label>
                  <textarea
                    placeholder="How can we help?"
                    rows={5}
                    className="w-full resize-none rounded-md border border-navy/15 px-4 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send message
                </button>
                <p className="text-center text-sm text-muted">
                  We typically reply within 2 hours during business hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <MobileContactMethods />

      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-medium">Or book your trial directly</h2>
          <p className="mt-3 text-white/75">A free, no-commitment first class.</p>
          <Link href="/trial" className="btn-on-dark mt-8">
            Book free trial
          </Link>
        </div>
      </section>
    </div>
  )
}
