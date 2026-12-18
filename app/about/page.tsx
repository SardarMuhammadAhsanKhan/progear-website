import Header from '@/components/header'
import Footer from '@/components/footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function About() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />

      {/* Hero Section */}
      <section className="page-enter relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <span className="text-yellow-500 text-sm font-bold tracking-widest uppercase">Our Story</span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-6 text-balance">
              Building Champions, Creating Excellence
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto text-pretty">
              Progear is more than just a brand—it's a mission to empower athletes with professional-grade equipment that matches their passion and dedication.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Journey */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black via-gray-900/30 to-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-16 text-center">Our Journey</h2>

          <div className="space-y-12">
            {/* Timeline Item 1 */}
            <div className="relative flex gap-8">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-yellow-500 mt-2"></div>
                <div className="w-1 h-32 bg-gradient-to-b from-yellow-500/50 to-transparent mt-4"></div>
              </div>
              <div className="pb-8">
                <div className="inline-block bg-yellow-600/20 border border-yellow-600/50 rounded-lg px-4 py-2 mb-4">
                  <span className="text-yellow-500 font-bold text-sm">Foundation</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">The Beginning: Vision Meets Purpose</h3>
                <p className="text-white/70 text-lg leading-relaxed">
                  Progear was born from a simple observation: athletes deserved better. Founded by combat sports enthusiasts who trained daily, we recognized the gap between professional-grade equipment and what was readily available. Our founders decided to change that narrative, investing years in research and development to create gear that matched the intensity of their training sessions.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative flex gap-8">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-yellow-500 mt-2"></div>
                <div className="w-1 h-32 bg-gradient-to-b from-yellow-500/50 to-transparent mt-4"></div>
              </div>
              <div className="pb-8">
                <div className="inline-block bg-yellow-600/20 border border-yellow-600/50 rounded-lg px-4 py-2 mb-4">
                  <span className="text-yellow-500 font-bold text-sm">Innovation Era</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Engineering Excellence</h3>
                <p className="text-white/70 text-lg leading-relaxed">
                  Through rigorous testing and collaboration with professional athletes, we developed our signature materials: Polygonal Fusion Foam, advanced shock-resistant padding, and premium Maya Hide leather. Every product underwent hundreds of hours of real-world testing before reaching the market. Our commitment to quality over quantity became our defining principle.
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative flex gap-8">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-yellow-500 mt-2"></div>
                <div className="w-1 h-32 bg-gradient-to-b from-yellow-500/50 to-transparent mt-4"></div>
              </div>
              <div className="pb-8">
                <div className="inline-block bg-yellow-600/20 border border-yellow-600/50 rounded-lg px-4 py-2 mb-4">
                  <span className="text-yellow-500 font-bold text-sm">Global Recognition</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Building a Community</h3>
                <p className="text-white/70 text-lg leading-relaxed">
                  Athletes and gyms worldwide began choosing Progear, not for marketing, but for proven performance. Trainers recommended our gloves. Fighters trusted our protective gear. Professional fighters started exclusively using Progear equipment in competitions. Our reputation grew because our products delivered results, earning us recognition from leading combat sports organizations.
                </p>
              </div>
            </div>

            {/* Timeline Item 4 */}
            <div className="relative flex gap-8">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-yellow-500 mt-2"></div>
              </div>
              <div>
                <div className="inline-block bg-yellow-600/20 border border-yellow-600/50 rounded-lg px-4 py-2 mb-4">
                  <span className="text-yellow-500 font-bold text-sm">Today & Tomorrow</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Expanding Our Legacy</h3>
                <p className="text-white/70 text-lg leading-relaxed">
                  Today, Progear offers a complete product ecosystem spanning combat sports gear, protective equipment, performance apparel, and training tools. We continue innovating, always listening to feedback from the athletes who depend on our equipment. Our vision remains unchanged: enable every athlete to train with champion-level gear.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-16 text-center">Our Core Values</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="group">
              <div className="bg-gradient-to-br from-yellow-600/20 to-black border border-yellow-600/30 rounded-xl p-8 h-full hover:border-yellow-500/60 transition-all duration-300">
                <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center font-bold text-black text-xl mb-4 group-hover:shadow-lg group-hover:shadow-yellow-600/50 transition-all">
                  ⚡
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Quality First</h3>
                <p className="text-white/70 leading-relaxed">
                  Every product must meet our rigorous standards. We never compromise on materials, craftsmanship, or performance. Quality is non-negotiable.
                </p>
              </div>
            </div>

            {/* Value 2 */}
            <div className="group">
              <div className="bg-gradient-to-br from-yellow-600/20 to-black border border-yellow-600/30 rounded-xl p-8 h-full hover:border-yellow-500/60 transition-all duration-300">
                <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center font-bold text-black text-xl mb-4 group-hover:shadow-lg group-hover:shadow-yellow-600/50 transition-all">
                  🎯
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Athlete Focused</h3>
                <p className="text-white/70 leading-relaxed">
                  We design for athletes, by athletes. Every decision is guided by real-world training needs and feedback from the combat sports community.
                </p>
              </div>
            </div>

            {/* Value 3 */}
            <div className="group">
              <div className="bg-gradient-to-br from-yellow-600/20 to-black border border-yellow-600/30 rounded-xl p-8 h-full hover:border-yellow-500/60 transition-all duration-300">
                <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center font-bold text-black text-xl mb-4 group-hover:shadow-lg group-hover:shadow-yellow-600/50 transition-all">
                  🚀
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Innovation</h3>
                <p className="text-white/70 leading-relaxed">
                  We continuously push boundaries with advanced materials and engineering techniques, staying ahead of the curve in combat sports equipment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-yellow-600/10 to-yellow-600/5 border-y border-yellow-600/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Join the Progear Community</h2>
          <p className="text-lg text-white/70 mb-8 text-pretty">
            Become part of a global community of athletes who refuse to compromise on their training. Experience the difference that professional-grade equipment makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-8 py-3 bg-yellow-600 text-black font-bold rounded-lg hover:bg-yellow-700 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-600/50 flex items-center justify-center gap-2"
            >
              Explore Products <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border-2 border-yellow-600 text-yellow-600 font-bold rounded-lg hover:bg-yellow-600/10 transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
