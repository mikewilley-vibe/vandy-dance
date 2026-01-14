import { instructors } from '@/data/studio'
import Link from 'next/link'
import { Award, Users, Star } from 'lucide-react'

export default function InstructorsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Instructors</h1>
          <p className="text-xl text-white/90">Experienced educators passionate about dance and student growth</p>
        </div>
      </section>

      {/* Instructors Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 animate-stagger">
            {instructors.map((instructor) => (
              <div key={instructor.id} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition hover-lift flex flex-col">
                {/* Image */}
                <img 
                  src={instructor.image} 
                  alt={instructor.name}
                  className="w-full aspect-[4/3] object-cover object-top"
                />

                {/* Content */}
                <div className="p-8">
                  <h2 className="text-2xl font-bold text-primary mb-1">{instructor.name}</h2>
                  <p className="text-lg text-gray-600 font-semibold mb-4">{instructor.title}</p>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h3 className="font-bold text-sm text-gray-700 mb-2">Specialties</h3>
                      <div className="flex flex-wrap gap-2">
                        {instructor.specialties.map((spec) => (
                          <span
                            key={spec}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-sm text-gray-700 mb-2">Experience</h3>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Award size={16} className="text-primary" />
                        <span>{instructor.experience}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6 pb-6 border-b border-gray-200">
                    <h3 className="font-bold text-sm text-gray-700 mb-2">Background</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{instructor.bio}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-bold text-sm text-gray-700 mb-2 flex items-center gap-2">
                      <Star size={16} className="text-yellow-400" />
                      Teaching Philosophy
                    </h3>
                    <p className="text-gray-600 text-sm italic">"{instructor.philosophy}"</p>
                  </div>

                  <div className="flex gap-3">
                    <Link
                      href="/trial"
                      className="flex-1 text-center px-4 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition font-bold text-sm"
                    >
                      Book Trial
                    </Link>
                    <Link
                      href="/contact"
                      className="flex-1 text-center px-4 py-3 bg-primary text-white rounded-lg hover:bg-secondary transition font-bold text-sm"
                    >
                      Ask a Question
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in">Why Parents Trust Our Instructors</h2>
          <div className="grid md:grid-cols-3 gap-8 animate-stagger">
            {[
              {
                icon: <Award className="w-8 h-8" />,
                title: 'Professionally Trained',
                desc: 'All instructors have formal dance training and ongoing professional development',
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Student-Focused',
                desc: 'We prioritize individual growth, confidence, and creating a supportive environment',
              },
              {
                icon: <Star className="w-8 h-8" />,
                title: 'Passionate Educators',
                desc: 'Our team loves dance and genuinely care about inspiring the next generation',
              },
            ].map((item, i) => (
              <div key={i} className="text-center hover-lift transition p-6 bg-white rounded-lg">
                <div className="flex justify-center mb-4 text-primary">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Find Your Perfect Instructor</h2>
          <p className="text-xl mb-8 text-white/90">
            Start with a free trial class and experience our teaching style
          </p>
          <Link
            href="/trial"
            className="inline-block px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition text-lg"
          >
            Book Free Trial →
          </Link>
        </div>
      </section>
    </div>
  )
}
