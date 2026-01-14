import Link from 'next/link'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import MobileContactMethods from '@/components/MobileContactMethods'

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">Contact Us</h1>
          <p className="text-xl text-white/90 animate-fade-in">We'd love to hear from you!</p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-8 animate-fade-in">Get In Touch</h2>

              <div className="space-y-8 animate-stagger">
                {/* Phone */}
                <a
                  href="tel:+13176812424"
                  className="flex gap-4 p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-lg transition hover-lift"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Call Us</h3>
                    <p className="text-primary font-bold text-lg">(317) 681-2424</p>
                    <p className="text-gray-600 text-sm mt-1">Mon-Fri 4-8 PM • Sat 10 AM-2 PM</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:taylor@vandydancecompany.com"
                  className="flex gap-4 p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-lg transition hover-lift"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email Us</h3>
                    <p className="text-primary font-bold break-all">Taylor@VandyDanceCompany.com</p>
                    <p className="text-gray-600 text-sm mt-1">Response within 2 hours</p>
                  </div>
                </a>

                {/* Address */}
                <a
                  href="https://maps.google.com/?q=249+N+Madison+Ave+Greenwood+IN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-lg transition hover-lift"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Visit Us</h3>
                    <p className="font-semibold">249 N Madison Ave</p>
                    <p className="text-gray-600">Greenwood, IN 46142</p>
                  </div>
                </a>

                {/* Hours */}
                <div className="flex gap-4 p-6 bg-white border-2 border-gray-200 rounded-xl hover-lift">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Studio Hours</h3>
                    <div className="text-sm space-y-1 text-gray-700">
                      <p><span className="font-semibold">Mon-Fri:</span> 4:00 PM - 8:00 PM</p>
                      <p><span className="font-semibold">Saturday:</span> 10:00 AM - 2:00 PM</p>
                      <p><span className="font-semibold">Sunday:</span> Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-xl overflow-hidden h-64 bg-gray-200 flex items-center justify-center animate-fade-in">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  style={{ border: 0 }}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3050.5555555555556!2d-86.3833333!3d39.6222222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886c6a9d4c9c9c9d%3A0x9c9c9c9c9c9c9c9c!2s249%20N%20Madison%20Ave%2C%20Greenwood%2C%20IN%2046142!5e0!3m2!1sen!2sus!4v1234567890"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8 animate-fade-in">Send Us a Message</h2>

              <form className="space-y-6 bg-gray-50 p-8 rounded-xl animate-fade-in">
                {/* Name */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="(XXX) XXX-XXXX"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" required>
                    <option value="">Select a topic...</option>
                    <option value="general">General Inquiry</option>
                    <option value="trial">Trial Class Question</option>
                    <option value="enrollment">Enrollment Help</option>
                    <option value="schedule">Schedule Question</option>
                    <option value="instructor">Instructor Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    placeholder="Your message here..."
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                    required
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-secondary transition text-lg"
                >
                  Send Message →
                </button>

                <p className="text-sm text-gray-600 text-center">
                  We'll get back to you within 2 hours during business hours
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Contact Methods */}
      <MobileContactMethods />

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4 animate-fade-in">Or Book Your Trial Directly</h2>
          <p className="text-lg text-white/90 mb-8 animate-fade-in">Get started with a free, no-commitment trial class</p>
          <Link
            href="/trial"
            className="inline-block px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition text-lg hover-lift"
          >
            Book Free Trial →
          </Link>
        </div>
      </section>
    </div>
  )
}
