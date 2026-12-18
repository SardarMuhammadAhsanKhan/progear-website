
'use client'

import { Facebook, Twitter, Instagram, ArrowRight, Mail } from 'lucide-react'

export default function Footer() {
  const supportLinks = [
    {
      title: 'Shipping Info',
      description: 'Delivery options & tracking',
    },
    {
      title: 'Returns',
      description: 'Easy returns & exchanges',
    },
    {
      title: 'FAQ',
      description: 'Answers to common questions',
    },
    {
      title: 'Lead Time',
      description: 'Production & delivery times',
    },
  ]

  return (
    <footer className="bg-black border-t border-yellow-600/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Main Footer */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">

          {/* Brand Section */}
          <div className="lg:pr-10">
            <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center font-bold text-black text-xl mb-5 shadow-lg shadow-yellow-500/10">
              PG
            </div>

            <h3 className="text-2xl font-bold text-white tracking-wide mb-3">
              PROGEAR
            </h3>

            <p className="text-white/50 text-sm leading-6 max-w-sm mb-6">
              Premium combat sports equipment built for athletes,
              fighters, and champions who demand performance.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Instagram, label: 'Instagram' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg border border-yellow-600/20 bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-yellow-500 hover:border-yellow-500/40 hover:bg-yellow-500/5 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Support Section */}
          <div className="lg:col-span-2">
            <div className="flex items-end justify-between mb-6">
              <div>
                <span className="text-yellow-500 text-xs font-bold uppercase tracking-[0.2em]">
                  Need Help?
                </span>

                <h4 className="text-2xl font-bold text-white mt-2">
                  Customer Support
                </h4>

                <p className="text-white/50 text-sm mt-2">
                  Everything you need to know about your Progear order.
                </p>
              </div>
            </div>

            {/* Support Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {supportLinks.map((item) => (
                <a
                  key={item.title}
                  href="#"
                  className="group flex items-center justify-between p-5 rounded-xl border border-yellow-600/15 bg-gradient-to-br from-white/[0.04] to-transparent hover:border-yellow-500/40 hover:bg-yellow-500/[0.04] transition-all duration-300"
                >
                  <div>
                    <h5 className="text-white font-semibold text-sm group-hover:text-yellow-500 transition-colors">
                      {item.title}
                    </h5>

                    <p className="text-white/40 text-xs mt-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center group-hover:border-yellow-500/40 group-hover:bg-yellow-500/10 transition-all">
                    <ArrowRight
                      size={15}
                      className="text-white/40 group-hover:text-yellow-500 group-hover:translate-x-0.5 transition-all"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="relative overflow-hidden bg-gradient-to-r from-gray-900 via-gray-950 to-black rounded-2xl border border-yellow-600/20 p-8 md:p-10 mb-12">

          {/* Decorative Glow */}
          <div className="absolute -right-20 -top-20 w-56 h-56 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-3">
                <Mail size={16} className="text-yellow-500" />
                <span className="text-yellow-500 text-xs font-bold uppercase tracking-[0.2em]">
                  Stay Connected
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Stay Updated
              </h3>

              <p className="text-white/50 text-sm leading-6">
                Get exclusive deals, new product launches, and training
                tips delivered straight to your inbox.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[420px]">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 min-w-0 bg-black/80 border border-yellow-600/20 rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-yellow-500/60 transition-colors"
                />

                <button className="px-6 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold text-sm rounded-lg transition-all duration-300 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-yellow-600/10">

          <p className="text-white/30 text-xs text-center md:text-left">
            © 2026 Progear. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
            <p className="text-white/30 text-xs">
              Designed for champions.
            </p>
          </div>

        </div>
      </div>
    </footer>
  )
}
