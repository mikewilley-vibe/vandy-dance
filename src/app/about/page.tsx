import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function AboutPage() {
  return (
    <div>
      <section className="page-hero">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'url(/hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-navy/80" />
        <div className="page-hero-inner text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">About</p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-6xl">
            Our studio family
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            More than classes — a Greenwood home for dancers learning technique, confidence, and joy.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Mission</p>
          <h2 className="display-title mt-3 text-3xl md:text-5xl">Train with heart. Grow with care.</h2>
          <p className="prose-body mt-6 text-lg">
            At Vandy Dance Company, we&apos;re a family of dancers who share a love of movement.
            Our programs promote fitness, artistic expression, and personal growth in a welcoming
            downtown Greenwood studio.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-10 px-4 md:grid-cols-3 sm:px-6 lg:px-8 animate-stagger">
          {[
            {
              title: 'Passionate instructors',
              desc: 'Experienced teachers who have performed professionally and bring patience to every class.',
            },
            {
              title: 'Family-oriented',
              desc: 'Led by the Fab Five cousins — united by dance and committed to making every student feel at home.',
            },
            {
              title: 'Small class sizes',
              desc: 'Room for individual attention and personalized feedback so progress feels personal.',
            },
          ].map((value) => (
            <div key={value.title}>
              <div className="mb-4 h-px w-10 bg-blush" />
              <h3 className="font-display text-2xl font-medium text-navy">{value.title}</h3>
              <p className="prose-body mt-3">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-mist/50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="display-title text-3xl md:text-4xl">Classes & opportunities</h2>
          <div className="prose-body mt-8 space-y-5 text-lg">
            <p>
              We welcome ages 18 months through adults — beginners through pre-professional —
              with ballet, jazz, tap, hip hop, pom, Zumba, and Mommy &amp; Me.
            </p>
            <p>
              Students perform in recitals, competitions, and special events throughout the year —
              chances to share skill, build confidence, and celebrate the art they love.
            </p>
            <p>
              Our studio is also available to rent for rehearsals, auditions, performances,
              birthday parties, and special events.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="display-title text-center text-3xl md:text-4xl">Why families choose us</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 animate-stagger">
            {[
              'Experienced instructors passionate about dance and student success',
              'Wide variety of styles for all ages and levels',
              'Performance opportunities throughout the year',
              'Small class sizes with individual feedback',
              'Family-oriented studio led by the Fab Five cousins',
              'Studio rental available for special events',
              'A supportive community that feels like family',
              'Technique grounded in joy, not pressure',
            ].map((reason) => (
              <div key={reason} className="flex gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-blush" />
                <p className="text-ink">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 text-center sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { number: '18mo', label: 'Youngest age' },
            { number: '7+', label: 'Dance styles' },
            { number: 'All', label: 'Skill levels' },
            { number: 'Family', label: 'At the core' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl font-medium md:text-5xl">{stat.number}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.16em] text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">Leadership</p>
          <h2 className="display-title mt-3 text-3xl md:text-4xl">The Fab Five cousins</h2>
          <p className="prose-body mt-6 text-lg">
            Vandy Dance Company is led and instructed by five cousins united in their love of dance.
            With years of professional training and stage experience, they bring passion, expertise,
            and family values to every class.
          </p>
          <p className="prose-body mt-4 text-lg">
            Each instructor is dedicated to helping every student reach their fullest potential —
            in dance and in life.
          </p>
          <Link href="/instructors" className="btn-primary mt-8">
            Meet the instructors
          </Link>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-mist/40 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="display-title text-3xl">Ready to join our community?</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/trial" className="btn-primary">Book free trial</Link>
            <Link href="/contact" className="btn-secondary">Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
