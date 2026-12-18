import Header from '@/components/header'
import Hero from '@/components/hero'
import ProductCategories from '@/components/product-categories'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <ProductCategories />
      <Footer />
    </main>
  )
}
