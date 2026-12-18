'use client'

import { Star } from 'lucide-react'
import Link from 'next/link'

interface ProductCardProps {
  product: {
    id: number
    name: string
    category: string
    price?: number
    rating: number
    image: string
    description: string
    material?: string
    badge?: string
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="group relative bg-gradient-to-b from-gray-900 to-black rounded-xl overflow-hidden border border-yellow-600/20 hover:border-yellow-600/60 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-600/20 flex flex-col h-full cursor-pointer">
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 right-4 z-10 bg-yellow-600 text-black px-3 py-1 rounded-full text-xs font-bold">
          {product.badge}
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-64 bg-gradient-to-b from-gray-800 to-black overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Product Info */}
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-xs font-semibold text-yellow-500 uppercase tracking-wider mb-2">
          {product.category}
        </p>
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-500 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-white/60 mb-4 flex-1">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < Math.floor(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-600'}
              />
            ))}
          </div>
          <span className="text-sm text-white/60">({product.rating})</span>
        </div>
      </div>
    </div>
    </Link>
  )
}
