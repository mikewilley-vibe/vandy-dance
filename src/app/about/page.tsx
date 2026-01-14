import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="relative">
      {/* Full-page faded background image */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center opacity-8">
        <img 
          src="/hero.jpg" 
          alt="Vandy Dance Studio" 
          className="w-screen h-screen object-cover"
        />
      </div>

      {/* Content wrapper with relative z-index */}
      <div className="relative z-10">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Vandy Dance</h1>
          <p className="text-xl text-white/90">Our story, mission, and passion for dance education</p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 animate-fade-in">Our Mission</h2>
            <p className="text-xl text-gray-600 leading-relaxed animate-fade-in" style={{animationDelay: '0.2s'}}>
              At Vandy Dance Company, we're more than just a dance studio - we're a family of dancers who share a love of dance. Our programs are designed to promote physical fitness, artistic expression, and personal growth. In the heart of downtown Greenwood, our studio provides a welcoming and supportive environment where you can learn, grow, and have fun.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16 animate-stagger">
            {[
              {
                title: 'Passionate Instructors',
                desc: 'Our experienced instructors have years of training and experience in dance and teaching. All have graced professional stages and are dedicated to helping each student reach their fullest potential.',
              },
              {
                title: 'Family-Oriented',
                desc: 'We are a family-oriented dance studio led and instructed by the "Fab Five", five cousins united in their love of dance. Come join our family and feel like family as you learn.',
              },
              {
                title: 'Small Class Sizes',
                desc: 'We keep our class sizes small to ensure that each student receives individual attention and personalized feedback for a more effective and enjoyable experience.',
              },
            ].map((value, i) => (
              <div key={i} className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl hover-lift transition">
                <h3 className="font-bold text-lg text-primary mb-3">{value.title}</h3>
                <p className="text-gray-700">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Classes & Opportunities</h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p>
              At Vandy Dance Company, we offer a variety of dance classes for ages 18 months through to adults with all levels of experience, from beginner to pre-professional. We offer a wide array of types of dance, including ballet, jazz, tap, hip hop, pom, Zumba and Mommy & Me.
            </p>
            <p>
              Whether you're a beginner or an experienced dancer, we have a class that will challenge and inspire you. Our students have the opportunity to perform in recitals, competitions, and other events throughout the year.
            </p>
            <p>
              These performances are a chance to showcase your skills, build your confidence, and share your love of dance with others. Our spacious and well-equipped studio is also available for rent for rehearsals, auditions, performances, birthday parties and special events.
            </p>
          </div>

          
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center animate-fade-in">Why Choose Vandy Dance?</h2>
          <div className="grid md:grid-cols-2 gap-8 animate-stagger">
            {[
              'Experienced instructors passionate about dance and your success',
              'Wide variety of dance styles for all ages and levels',
              'Classes and performance opportunities throughout the year',
              'Small class sizes with individual attention and feedback',
              'Performance opportunities in recitals and competitions',
              'Family-oriented studio led by the "Fab Five" cousins',
              'Studio space available for rent for special events',
              'Supportive community that feels like family',
            ].map((reason, i) => (
              <div key={i} className="flex gap-4 hover-lift transition p-4 rounded-lg">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '18mo', label: 'Youngest Age' },
              { number: '5', label: 'Dance Styles' },
              { number: 'All', label: 'Skill Levels' },
              { number: 'Family', label: 'Oriented' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</p>
                <p className="text-white/90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Leadership</h2>
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-12 rounded-xl">
            <h3 className="text-2xl font-bold text-primary mb-4">The "Fab Five" Cousins</h3>
            <p className="text-lg text-gray-700 mb-4">
              Vandy Dance Company is led and instructed by five cousins united in their love of dance. With years of professional training and stage experience, they bring passion, expertise, and family values to every class and interaction.
            </p>
            <p className="text-lg text-gray-700">
              Each instructor is dedicated to helping every student reach his or her fullest potential in dance and in life. Come join our family and feel like family as you learn the art of dance!
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Join Our Community?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/trial"
              className="px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-secondary transition"
            >
              Book Free Trial
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/5 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
      </div>
    </div>
  )
}
