import Link from 'next/link'

export default function TrialPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">Book Your Free Trial Class</h1>
          <p className="text-xl text-white/90 animate-fade-in">No credit card required • Low commitment • Join our community</p>
        </div>
      </section>

      {/* Trial Flow */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8 mb-16 animate-stagger">
            {[
              {
                number: '1',
                title: 'Choose Your Age',
                desc: 'Select the age group that fits your needs',
              },
              {
                number: '2',
                title: 'Pick a Class',
                desc: 'Browse styles and schedules that work for you',
              },
              {
                number: '3',
                title: 'Confirm Your Spot',
                desc: 'Fill out our quick form and you\'re set!',
              },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mb-4 mx-auto hover-lift">
                  {step.number}
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Form Section */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-12 animate-fade-in" id="form">
            <h2 className="text-3xl font-bold mb-8 animate-fade-in">Quick Registration</h2>

            <form className="space-y-6">
              {/* Age Group */}
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-3">
                  What age group? <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['3-5', '6-8', '9-12', '13-17', '18+'].map((age) => (
                    <label key={age} className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition">
                      <input type="radio" name="age" value={age} className="w-4 h-4" />
                      <span className="font-semibold">{age}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Style Preference */}
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-3">
                  What style interests you? <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {['Ballet', 'Jazz', 'Hip Hop', 'Contemporary', 'Zumba', 'Not sure - suggest one!'].map((style) => (
                    <label key={style} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition">
                      <input type="radio" name="style" value={style} className="w-4 h-4" />
                      <span>{style}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Student/Parent Name */}
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">
                  Student Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="First and last name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  required
                />
              </div>

              {/* Parent Email */}
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">
                  Parent/Guardian Email <span className="text-red-500">*</span>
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
                <label className="block text-lg font-bold text-gray-900 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-2">
                  Anything we should know? (Optional)
                </label>
                <textarea
                  placeholder="Any experience, injuries, or questions..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                />
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <input type="checkbox" className="w-4 h-4 mt-1" required />
                <span className="text-sm text-gray-700">
                  I agree to the <Link href="/terms" className="text-primary font-bold hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary font-bold hover:underline">Privacy Policy</Link>
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                className="w-full px-6 py-4 bg-primary text-white font-bold rounded-lg hover:bg-secondary transition text-lg"
              >
                Book My Free Trial Class →
              </button>
            </form>

            <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-900 font-semibold">
                ✓ After booking, we'll email you a confirmation within 2 hours with all the details!
              </p>
            </div>
          </div>

          {/* Info Boxes */}
          <div className="grid md:grid-cols-2 gap-6 mb-12 animate-stagger">
            <div className="bg-white border-2 border-primary rounded-xl p-6 hover-lift">
              <h3 className="font-bold text-lg text-primary mb-3">What to Expect</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Meet our instructor and students</li>
                <li>✓ Learn basic techniques in your style</li>
                <li>✓ Have fun in a supportive environment</li>
                <li>✓ Get info about enrollment options</li>
              </ul>
            </div>

            <div className="bg-white border-2 border-primary rounded-xl p-6 hover-lift">
              <h3 className="font-bold text-lg text-primary mb-3">What to Bring</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Dance clothes (comfortable athletic wear)</li>
                <li>✓ Dance shoes (or we can advise)</li>
                <li>✓ Water bottle</li>
                <li>✓ Enthusiasm & openness to learn!</li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="text-center bg-gray-50 rounded-xl p-8">
            <h3 className="font-bold text-lg mb-3">Questions?</h3>
            <p className="text-gray-600 mb-6">
              Give us a call at <a href="tel:+13176812424" className="text-primary font-bold hover:underline">(317) 681-2424</a> or <a href="mailto:taylor@vandydancecompany.com" className="text-primary font-bold hover:underline">email us</a>
            </p>
            <p className="text-sm text-gray-500">We respond to all inquiries within 2 hours</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-fade-in">Ready to dance?</h2>
          <p className="text-lg text-white/90 mb-8 animate-fade-in">Your first class is completely FREE • No commitment</p>
          <a
            href="#form"
            className="inline-block px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition text-lg hover-lift"
          >
            Book Your Trial Now ↑
          </a>
        </div>
      </section>
    </div>
  )
}
