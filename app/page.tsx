'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import ProcessVideo from '@/components/process-video'

const featured = [
  { name: 'PG A11 Leather Boxing Gloves', image: '/images/products/pg-a11-boxing-gloves.jpg', fallback: '/images/boxing-gloves.jpg', label: 'Combat essentials' },
  { name: 'PG A4 Shin & Instep Guards', image: '/images/products/pg-a4-shin-guards.jpg', fallback: '/images/shin-guards.jpg', label: 'Protective equipment' },
  { name: 'PG A6 MMA Fight Shorts', image: '/images/products/pg-a6-fight-shorts.jpg', fallback: '/images/shorts.jpg', label: 'Performance apparel' },
]

const processHighlights = [
  { title: 'Material selection', src: '/videos/process-01-material-selection.mp4', poster: '/images/boxing-gloves.jpg' },
  { title: 'Craft and assembly', src: '/videos/process-03-assembly-and-stitching.mp4', poster: '/images/focus-pads.jpg' },
  { title: 'Final inspection', src: '/videos/process-05-quality-inspection.mp4', poster: '/images/shin-guards.jpg' },
]

const heroHeadlines = [
  'Equipment made for the work behind every win.',
  'Custom products for you. You name it, we make it.',
]

export default function Home() {
  const [headlineIndex, setHeadlineIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeadlineIndex((current) => (current + 1) % heroHeadlines.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen bg-[#11110f] text-[#f4f0e8]">
      <Header />
      <section className="relative overflow-hidden border-b border-[#c8a96b]/20">
        <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.05fr_.95fr] lg:px-10">
          <div className="relative z-10 max-w-2xl reveal-up">
            <p className="eyebrow mb-7">Engineered for movement</p>
            <h1 key={heroHeadlines[headlineIndex]} className="display-title text-5xl leading-[.96] sm:text-7xl headline-transition" aria-live="polite">{heroHeadlines[headlineIndex]}</h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#b9b4aa]">Progear creates dependable combat and performance equipment for athletes, coaches, and teams who take preparation seriously.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/products" className="button-gold">Explore our products</Link>
              <Link href="/production-process" className="button-outline">See how it&apos;s made</Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xl reveal-up-delay float-slow">
            <div className="absolute -inset-10 rounded-full bg-[#c8a96b]/10 blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e3d9]">
              <Image src="/images/products/pg-a11-boxing-gloves.jpg" alt="Progear boxing gloves" fill className="object-contain mix-blend-multiply" priority onError={(event) => { event.currentTarget.src = '/images/boxing-gloves.jpg' }} />
            </div>
            <p className="mt-4 text-right text-xs uppercase tracking-[.25em] text-[#8e897f]">Progear / 001</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="eyebrow mb-4">Selected equipment</p><h2 className="section-title">Built to be used.</h2></div>
          <Link href="/products" className="text-sm uppercase tracking-[.18em] text-[#c8a96b] hover:text-white">View all products →</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3 reveal-up-delay-2">
          {featured.map((item) => <Link href="/products" key={item.name} className="group"><div className="relative aspect-[4/4.5] overflow-hidden bg-[#e8e3d9]"><Image src={item.image} alt={item.name} fill className="object-contain transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.src = item.fallback }} /></div><p className="mt-4 text-xs uppercase tracking-[.18em] text-[#8e897f]">{item.label}</p><h3 className="mt-2 text-xl text-[#f4f0e8] group-hover:text-[#c8a96b]">{item.name}</h3></Link>)}
        </div>
      </section>

      <section className="border-y border-[#c8a96b]/20 bg-[#181815]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div><p className="eyebrow mb-5">Our approach</p><h2 className="section-title max-w-lg">Every detail has a job.</h2></div>
          <div className="space-y-7 text-lg leading-8 text-[#b9b4aa]"><p>From the first cut of material to the final stitch, we focus on fit, protection, and the confidence equipment should give an athlete.</p><Link href="/about" className="inline-block text-sm uppercase tracking-[.18em] text-[#c8a96b]">Our story →</Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="eyebrow mb-4">Made by hand, made to perform</p><h2 className="section-title">The work behind every piece.</h2></div>
          <Link href="/production-process" className="text-sm uppercase tracking-[.18em] text-[#c8a96b] hover:text-white">Explore the process →</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {processHighlights.map((item, index) => (
            <article key={item.title} className="process-card border border-[#c8a96b]/20 bg-[#181815] p-3">
              <ProcessVideo src={item.src} poster={item.poster} title={item.title} className="aspect-video" />
              <div className="flex items-center gap-4 px-2 py-4"><span className="text-xs tracking-[.18em] text-[#c8a96b]">0{index === 0 ? 1 : index === 1 ? 3 : 5}</span><h3 className="text-lg">{item.title}</h3></div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#8e897f]">Add your production clips to <code className="text-[#c8a96b]">public/videos/</code> using the stage filenames shown on the Production Process page.</p>
      </section>
      <Footer />
    </main>
  )
}
