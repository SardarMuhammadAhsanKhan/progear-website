'use client'

import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-yellow-600/20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center font-bold text-black text-xl mb-4">
              PG
            </div>
            <h3 className="text-xl font-bold text-white mb-2">PROGEAR</h3>
            <p className="text-white/60 text-sm">
              Premium combat sports equipment for athletes and fighters worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Products</h4>
            <ul className="space-y-3">
              {['Combat Sports', 'Protective Gear', 'Fitness Equipment', 'Apparel'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-white/60 hover:text-yellow-500 transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Support</h4>
            <ul className="space-y-3">
              {['Contact Us', 'Shipping Info', 'Returns', 'FAQ'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-yellow-500 transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/60 hover:text-yellow-500 transition-colors cursor-pointer text-sm">
                <Phone size={16} />
                <span>+1(435) 328-1475</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 hover:text-yellow-500 transition-colors cursor-pointer text-sm">
                <Mail size={16} />
                <span>support@progear.com</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 hover:text-yellow-500 transition-colors cursor-pointer text-sm">
                <MapPin size={16} />
                <span>123 Combat Street, NY 10001</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-gradient-to-r from-gray-900 to-black rounded-xl border border-yellow-600/20 p-8 mb-12">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold text-white mb-2">Stay Updated</h3>
            <p className="text-white/60 mb-6">
              Get exclusive deals, new product launches, and training tips delivered to your inbox.
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-black border border-yellow-600/30 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-500 transition-colors"
              />
              <button className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 text-black font-bold rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social & Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-yellow-600/10">
          <div className="flex items-center gap-6 mb-6 md:mb-0">
            {[
              { icon: Facebook, label: 'Facebook' },
              { icon: Twitter, label: 'Twitter' },
              { icon: Instagram, label: 'Instagram' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                className="text-white/60 hover:text-yellow-500 transition-colors"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

          <p className="text-white/40 text-sm text-center md:text-right">
            © 2026 Progear. All rights reserved. Designed for champions.
          </p>
        </div>
      </div>
    </footer>
  )
}
