import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'

const products = [
  { id: 1, name: 'PG A1 Black Short-Sleeve Rash Guard', file: 'pg-a1-rash-guard.jpg', fallback: '/images/apparel.jpg', type: 'Training apparel' },
  { id: 2, name: 'PG A3 Professional Boxing Hand Wraps', file: 'pg-a3-hand-wraps.jpg', fallback: '/images/apparel.jpg', type: 'Hand protection' },
  { id: 3, name: 'PG A5 Black Focus Pads', file: 'pg-a5-focus-pads.jpg', fallback: '/images/focus-pads.jpg', type: 'Training equipment' },
  { id: 4, name: 'PG A7 Black MMA Sparring Gloves', file: 'pg-a7-mma-sparring-gloves.jpg', fallback: '/images/boxing-gloves.jpg', type: 'Combat equipment' },
  { id: 5, name: 'PG A11 Black Leather Boxing Gloves', file: 'pg-a11-boxing-gloves.jpg', fallback: '/images/boxing-gloves.jpg', type: 'Combat equipment' },
  { id: 6, name: 'PG A12 Black MMA Grappling Gloves', file: 'pg-a12-grappling-gloves.jpg', fallback: '/images/heavy-bag-mitts.jpg', type: 'Combat equipment' },
  { id: 7, name: 'PG A16 Black MMA Sparring Gloves', file: 'pg-a16-sparring-gloves.jpg', fallback: '/images/boxing-gloves.jpg', type: 'Combat equipment' },
  { id: 8, name: 'PG A18 Black Focus Pads', file: 'pg-a18-focus-pads.jpg', fallback: '/images/focus-pads.jpg', type: 'Training equipment' },
  { id: 9, name: 'PG A19 Black Boxing Training Gloves', file: 'pg-a19-training-gloves.jpg', fallback: '/images/boxing-gloves.jpg', type: 'Combat equipment' },
  { id: 10, name: 'PG A4 Black Shin & Instep Guards', file: 'pg-a4-shin-guards.jpg', fallback: '/images/shin-guards.jpg', type: 'Protective equipment' },
  { id: 11, name: 'PG A8 White Shin & Instep Guard', file: 'pg-a8-white-shin-guard.jpg', fallback: '/images/shin-guards.jpg', type: 'Protective equipment' },
  { id: 12, name: 'PG A9 Black MMA Shin Guards', file: 'pg-a9-mma-shin-guards.jpg', fallback: '/images/shin-guards.jpg', type: 'Protective equipment' },
  { id: 13, name: 'PG A10 Black Kick Shield', file: 'pg-a10-kick-shield.jpg', fallback: '/images/leg-guards.jpg', type: 'Training equipment' },
  { id: 14, name: 'PG A13 Black Body Protector', file: 'pg-a13-body-protector.jpg', fallback: '/images/leg-guards.jpg', type: 'Protective equipment' },
  { id: 15, name: 'PG A14 Black Head Guard with Nose Bar', file: 'pg-a14-head-guard.jpg', fallback: '/images/knee-pads.jpg', type: 'Protective equipment' },
  { id: 16, name: 'PG A17 Black Head Guard', file: 'pg-a17-head-guard.jpg', fallback: '/images/knee-pads.jpg', type: 'Protective equipment' },
  { id: 17, name: 'PG A21 Black Head Guard', file: 'pg-a21-head-guard.jpg', fallback: '/images/knee-pads.jpg', type: 'Protective equipment' },
  { id: 18, name: 'PG A22 Chest Protector', file: 'pg-a22-chest-protector.jpg', fallback: '/images/leg-guards.jpg', type: 'Protective equipment' },
  { id: 19, name: 'PG A6 Black MMA Fight Shorts', file: 'pg-a6-fight-shorts.jpg', fallback: '/images/shorts.jpg', type: 'Performance apparel' },
]

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#11110f] text-[#f4f0e8]">
      <Header />
      <section className="page-enter mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-10">
        <p className="eyebrow mb-5">The collection</p>
        <div className="flex flex-col justify-between gap-8 border-b border-[#c8a96b]/20 pb-12 md:flex-row md:items-end">
          <h1 className="display-title max-w-3xl text-5xl sm:text-7xl">Equipment for the discipline.</h1>
          <p className="max-w-sm text-[#b9b4aa]">A focused collection of training, protection, and performance essentials. Available for teams, gyms, and athletes.</p>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id} className="group product-reveal">
              <div className="relative aspect-[4/4.5] overflow-hidden bg-[#e8e3d9]">
                <Image
                  src={`/images/products/${product.file}`}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-105"
                  onError={(event) => { event.currentTarget.src = product.fallback }}
                />
              </div>
              <div className="mt-4 flex justify-between gap-3">
                <div><p className="text-xs uppercase tracking-[.18em] text-[#8e897f]">{product.type}</p><h2 className="mt-2 text-xl group-hover:text-[#c8a96b]">{product.name}</h2></div>
                <span aria-hidden="true" className="text-[#c8a96b]">↗</span>
              </div>
            </Link>
          ))}
        </div>
        <details className="mt-14 border-t border-[#c8a96b]/20 pt-6 text-sm text-[#8e897f]">
          <summary className="cursor-pointer text-[#c8a96b]">Product photo upload guide</summary>
          <p className="mt-3">Place each image in <code className="text-[#c8a96b]">public/images/products/</code> and use its matching filename below. Existing site images remain as fallbacks until custom photos are added.</p>
          <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {products.map((product) => <li key={product.file}><span className="text-[#f4f0e8]">{product.name}</span> — <code className="text-[#c8a96b]">{product.file}</code></li>)}
          </ul>
        </details>
      </section>
      <Footer />
    </main>
  )
}
