'use client'

import React from "react"

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Mail, Phone, MapPin } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', company: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <main className="w-full">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-black via-gray-900 to-black py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 text-balance">
            Get in Touch with <span className="text-yellow-500">Progear</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto text-balance">
            Have questions about our products? Want a price quote? We're here to help. Contact our team today.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl border border-yellow-600/20 p-8 hover:border-yellow-600/60 transition-all duration-300">
              <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
              <p className="text-white/70 mb-4">Call us during business hours</p>
              <a href="tel:+1234567890" className="text-yellow-500 hover:text-yellow-400 font-semibold">
                +1 (234) 567-890
              </a>
            </div>

            <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl border border-yellow-600/20 p-8 hover:border-yellow-600/60 transition-all duration-300">
              <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-white/70 mb-4">We respond within 24 hours</p>
              <a href="mailto:info@progear.com" className="text-yellow-500 hover:text-yellow-400 font-semibold">
                info@progear.com
              </a>
            </div>

            <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl border border-yellow-600/20 p-8 hover:border-yellow-600/60 transition-all duration-300">
              <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Location</h3>
              <p className="text-white/70">Visit our headquarters</p>
              <p className="text-yellow-500 font-semibold mt-2">123 Sports Ave, City, State 12345</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl border border-yellow-600/20 p-8 md:p-12">
              <h2 className="text-3xl font-bold text-white mb-8 text-center">Request a Price Quote</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-600/20 border border-green-600 rounded-lg">
                  <p className="text-green-400 font-semibold">Thank you! We'll get back to you soon.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-yellow-600/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-yellow-600/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black border border-yellow-600/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-white mb-2">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black border border-yellow-600/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-black border border-yellow-600/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-yellow-500 transition-colors resize-none"
                    placeholder="Tell us which products you're interested in and any specific requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 font-bold text-black bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-yellow-600/50"
                >
                  Send Inquiry
                </button>
              </form>

              <p className="text-xs text-white/50 text-center mt-6">
                We respect your privacy. Your information will only be used to respond to your inquiry.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
