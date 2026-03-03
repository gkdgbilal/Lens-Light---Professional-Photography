import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import BookingForm from '@/components/BookingForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <Navbar />
      <Hero />
      <Gallery />
      <BookingForm />
      <Footer />
    </main>
  );
}
