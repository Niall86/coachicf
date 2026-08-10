import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { BookingModal } from './components/BookingModal';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Requests } from './sections/Requests';
import { Pricing } from './sections/Pricing';
import { Process } from './sections/Process';
import { Testimonials } from './sections/Testimonials';
import { CallToAction } from './sections/CallToAction';
import { Footer } from './sections/Footer';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const openBooking = useCallback(() => setBookingOpen(true), []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  return (
    <>
      <a className="skipLink" href="#main">
        Перейти к содержимому
      </a>

      <div id="top" />
      <Header onBook={openBooking} />

      <main id="main">
        <Hero onBook={openBooking} />
        <About />
        <Requests />
        <Pricing onBook={openBooking} />
        <Process />
        <Testimonials />
        <CallToAction onBook={openBooking} />
      </main>

      <Footer />

      <BookingModal open={bookingOpen} onClose={closeBooking} />
    </>
  );
}
