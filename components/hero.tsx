'use client'

export default function Hero() {
  return (
    <section className="relative w-full bg-gradient-to-b from-gray-950 via-black to-black overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white text-balance mb-6">
          Premium Combat Sports{' '}
          <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
            Gear & Equipment
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-white/70 text-balance max-w-2xl mb-8">
          Professional-grade equipment designed for fighters, athletes, and fitness enthusiasts. Unleash your potential with Progear.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-yellow-600 hover:bg-yellow-700 text-black font-bold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-yellow-600/50">
            Shop All Products
          </button>
          <button className="px-8 py-4 border-2 border-yellow-600 text-yellow-500 hover:bg-yellow-600/10 font-bold rounded-lg transition-all duration-200">
            View Categories
          </button>
        </div>

        {/* Featured Product Showcase */}
        <div className="mt-16 w-full">
          <p className="text-sm font-semibold text-yellow-500 mb-6 tracking-widest">FEATURED COLLECTION</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* MMA Gloves */}
            <div className="group relative bg-gradient-to-b from-gray-900 to-black rounded-2xl overflow-hidden border border-yellow-600/20 hover:border-yellow-600/60 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-600/20">
              <div className="relative h-64 bg-gradient-to-b from-gray-800 to-black flex items-center justify-center overflow-hidden">
                <img
                  src="/images/mma-gloves.jpg"
                  alt="Elite MMA Gloves"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">Elite MMA Gloves</h3>
                <p className="text-white/60 text-sm">Professional combat sports gloves</p>
              </div>
            </div>

            {/* Shin Guards */}
            <div className="group relative bg-gradient-to-b from-gray-900 to-black rounded-2xl overflow-hidden border border-yellow-600/20 hover:border-yellow-600/60 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-600/20">
              <div className="relative h-64 bg-gradient-to-b from-gray-800 to-black flex items-center justify-center overflow-hidden">
                <img
                  src="/images/shin-guards.jpg"
                  alt="Combat Shin Guards"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">Combat Shin Guards</h3>
                <p className="text-white/60 text-sm">Professional protective leg gear</p>
              </div>
            </div>

            {/* Heavy Bag Mitts */}
            <div className="group relative bg-gradient-to-b from-gray-900 to-black rounded-2xl overflow-hidden border border-yellow-600/20 hover:border-yellow-600/60 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-600/20">
              <div className="relative h-64 bg-gradient-to-b from-gray-800 to-black flex items-center justify-center overflow-hidden">
                <img
                  src="/images/leg-protection.jpg"
                  alt="Heavy Bag Mitts"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">Heavy Bag Mitts</h3>
                <p className="text-white/60 text-sm">Impact training mitts for maximum protection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
