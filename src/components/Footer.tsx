import Link from 'next/link'
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-primary">Vandy Dance</h3>
            <p className="text-gray-400 text-sm">
              Training confident, disciplined dancers in a supportive community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/classes" className="hover:text-primary transition">Classes</Link></li>
              <li><Link href="/instructors" className="hover:text-primary transition">Instructors</Link></li>
              <li><Link href="/about" className="hover:text-primary transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex gap-2">
                <Phone size={16} className="mt-1 text-primary flex-shrink-0" />
                <a href="tel:+13176812424" className="hover:text-primary transition">(317) 681-2424</a>
              </div>
              <div className="flex gap-2">
                <Mail size={16} className="mt-1 text-primary flex-shrink-0" />
                <a href="mailto:taylor@vandydancecompany.com" className="hover:text-primary transition">
                  Taylor@VandyDanceCompany.com
                </a>
              </div>
              <div className="flex gap-2">
                <MapPin size={16} className="mt-1 text-primary flex-shrink-0" />
                <span>249 N Madison Ave, Greenwood, IN 46142</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/vandydancecompany"
                className="bg-primary hover:bg-secondary p-2 rounded-lg transition"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/vandydancecompany"
                className="bg-primary hover:bg-secondary p-2 rounded-lg transition"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2025 Vandy Dance Company. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-primary transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
