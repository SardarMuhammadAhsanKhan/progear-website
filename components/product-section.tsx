'use client'

import { Star, ShoppingCart } from 'lucide-react'
import ProductCard from './product-card'

interface Product {
  id: number
  name: string
  category: string
  price: number
  rating: number
  image: string
  description: string
  badge?: string
}

interface ProductSectionProps {
  id: string
  title: string
  description: string
  products: Product[]
}

export default function ProductSection({
  id,
  title,
  description,
  products,
}: ProductSectionProps) {
  return (
    <section id={id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-yellow-600/10">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          {title}
        </h2>
        <p className="text-lg text-white/60 max-w-2xl">{description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
