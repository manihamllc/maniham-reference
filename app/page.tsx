import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import StatsBar from '@/components/StatsBar'
import About from '@/components/About'
import Categories from '@/components/Categories'
import WhyUs from '@/components/WhyUs'
import HowWeWork from '@/components/HowWeWork'
import Trust from '@/components/Trust'
import SupplierForm from '@/components/SupplierForm'
import Footer from '@/components/Footer'
import SMSPopup from '@/components/SMSPopup'

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <Categories />
      <WhyUs />
      <HowWeWork />
      <Trust />
      <SupplierForm />
      <Footer />
      <SMSPopup />
    </main>
  )
}
