'use client'

import { Star, ArrowLeft, Share2 } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface Product {
  id: number
  name: string
  category: string
  rating: number
  image: string
  fallbackImage: string
  description: string
  badge?: string
  fullDetails: string
  specifications: string[]
}

interface ProductDetailClientProps {
  product: Product | undefined
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [copied, setCopied] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Product Not Found</h1>
          <Link href="/" className="text-yellow-500 hover:text-yellow-400">
            Return to Home
          </Link>
        </div>
      </div>
    )
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-black text-white pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center gap-2 text-yellow-500 hover:text-yellow-400 mb-8 transition-colors">
          <ArrowLeft size={20} />
          <span>Back to Products</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-gradient-to-b from-gray-900 to-black rounded-xl border border-yellow-600/20 p-8 min-h-96">
            <img
              src={product.image}
              alt={product.name}
              onError={(event) => { event.currentTarget.src = product.fallbackImage }}
              className="w-full h-full object-contain max-h-96"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between">
            {/* Badge & Category */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                {product.badge && (
                  <span className="bg-yellow-600 text-black px-3 py-1 rounded-full text-xs font-bold">
                    {product.badge}
                  </span>
                )}
                <p className="text-xs font-semibold text-yellow-500 uppercase tracking-wider">
                  {product.category}
                </p>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={24}
                      className={i < Math.floor(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-600'}
                    />
                  ))}
                </div>
                <span className="text-white/60">({product.rating} out of 5)</span>
              </div>

              {/* Description */}
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Share Button */}
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-black font-semibold rounded-lg transition-colors mb-8"
              >
                <Share2 size={20} />
                {copied ? 'Link Copied!' : 'Share Product'}
              </button>
            </div>

            {/* CTA */}
            <Link
              href="/contact"
              className="w-full py-4 px-6 text-center font-bold text-black bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-yellow-600/50 text-lg"
            >
              Get Price Quote
            </Link>
          </div>
        </div>

        {/* Full Details Section */}
        <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl border border-yellow-600/20 p-8 mb-16">
          <h2 className="text-3xl font-black text-white mb-6">Product Details</h2>
          <p className="text-white/80 leading-relaxed text-lg mb-8">
            {product.fullDetails}
          </p>
        </div>

        {/* Specifications */}
        <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl border border-yellow-600/20 p-8">
          <h2 className="text-3xl font-black text-white mb-8">Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.specifications.map((spec, index) => (
              <div key={index} className="flex items-start gap-4 pb-4 border-b border-yellow-600/10">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-white/80 text-lg">{spec}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
