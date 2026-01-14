import Link from 'next/link'
import { Star, Users, Trophy, Heart, Clock, ArrowRight } from 'lucide-react'
import { testimonials, faqs } from '@/data/studio'
import ParentTestimonials from '@/components/ParentTestimonials'
import StudentSpotlights from '@/components/StudentSpotlights'

export default function Home() {
  return (
    <div>
      {/* Hero Section - Immediate Value */}
      <section className="relative bg-gradient-to-br from-primary via-secondary to-blue-600 text-white overflow-hidden pt-12 pb-20 md:pt-24 md:pb-32" style={{backgroundImage: `url(/instructors/herofade.jpg)`, backgroundSize: 'cover', backgroundPosition: 'top center', backgroundAttachment: 'fixed'}}>
        {/* Background overlay for readability */}
        <div className="absolute inset-0 bg-black/40 opacity-100"></div>
        {/* Gradient decoration overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-secondary to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight animate-fade-in-up">
                Dance Your Way to Confidence
              </h1>
              <p className="text-xl md:text-2xl text-white/90">
                Training confident, disciplined dancers in a supportive community.
              </p>
              <p className="text-lg text-white/80">
                From first steps to professional dreams—all ages, all levels welcome.
              </p>

              {/* Primary CTAs Above the Fold */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/trial"
                  className="px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition flex items-center justify-center gap-2 text-lg"
                >
                  Book a Trial Class
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/classes"
                  className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-primary transition flex items-center justify-center gap-2 text-lg"
                >
                  View Schedule
                  <ArrowRight size={20} />
                </Link>
              </div>

              {/* Secondary CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Link
                  href="/instructors"
                  className="text-white hover:text-gray-100 underline font-semibold transition"
                >
                  Meet Our Instructors →
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="pt-6 border-t border-white/30">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Star size={18} className="text-yellow-300" />
                  <span>Free trial class • No commitment needed</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="hidden md:block">
              <img 
                src="/hero.jpg" 
                alt="Vandy Dance Company studio" 
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Benefits Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 animate-fade-in">Why Choose Vandy Dance?</h2>
          <div className="grid md:grid-cols-4 gap-8 animate-stagger">
            {[
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Build Confidence",
                desc: "Supportive environment where every student can shine",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Expert Teachers",
                desc: "Experienced instructors passionate about dance",
              },
              {
                icon: <Trophy className="w-8 h-8" />,
                title: "Real Progress",
                desc: "Develop discipline and skills you'll use for life",
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Flexible Schedule",
                desc: "Classes for every age and experience level",
              },
            ].map((benefit, i) => (
              <div key={i} className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition hover-lift">
                <div className="flex justify-center mb-4 text-primary">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Classes Overview */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in">Dance Styles for Everyone</h2>
            <p className="text-gray-600 text-lg animate-fade-in" style={{animationDelay: '0.2s'}}>From classic ballet to modern hip hop</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12 animate-stagger">
            {[
              { icon: '👶', name: 'Mommy & Me', desc: 'Ages 18mo-3yo with parents' },
              { icon: '🩰', name: 'Ballet', desc: 'Classic technique and grace' },
              { icon: '🎵', name: 'Jazz', desc: 'Upbeat rhythm and fun movement' },
              { icon: '🎤', name: 'Hip Hop', desc: 'Modern style and self-expression' },
              { icon: '🎉', name: 'Tap & Pom', desc: 'Rhythm and choreography' },
              { icon: '💃', name: 'Zumba', desc: 'Fitness party with Latin rhythms' },
            ].map((style, i) => (
              <div key={i} className="p-6 text-center bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl hover:shadow-lg transition hover-lift">
                <p className="text-4xl mb-2">{style.icon}</p>
                <h3 className="font-bold text-lg">{style.name}</h3>
                <p className="text-gray-600 text-sm">{style.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/classes"
              className="inline-block px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-secondary transition text-lg animate-scale-in"
            >
              Explore All Classes →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Social Proof */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 animate-fade-in">What Parents & Students Say</h2>
          <div className="grid md:grid-cols-2 gap-8 animate-stagger">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-sm hover-lift hover:shadow-lg transition">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.quote}"</p>
                <p className="font-semibold text-gray-900">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Spotlights - Social Proof with Success Stories */}
      <StudentSpotlights />

      {/* Parent Testimonials - Enhanced Social Proof */}
      <ParentTestimonials />

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Dance Journey?</h2>
          <p className="text-xl mb-8 text-white/90">
            Your first class is FREE. No credit card required. Join our community today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/trial"
              className="px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition text-lg"
            >
              Book Free Trial
            </Link>
            <Link
              href="/enroll"
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-primary transition text-lg"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </section>

      {/* Quick FAQ */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Questions? We've Got Answers</h2>
          <div className="space-y-4">
            {faqs.slice(0, 3).map((faq) => (
              <details
                key={faq.id}
                className="group border border-gray-200 rounded-lg overflow-hidden hover:border-primary transition"
              >
                <summary className="p-6 cursor-pointer font-bold flex justify-between items-center group-open:bg-primary/5">
                  <span>{faq.question}</span>
                  <span className="text-primary text-2xl group-open:rotate-45 transition">+</span>
                </summary>
                <div className="px-6 pb-6 text-gray-600 border-t border-gray-200">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/faq"
              className="inline-block px-8 py-3 text-primary font-bold hover:text-secondary transition"
            >
              View All FAQs →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
