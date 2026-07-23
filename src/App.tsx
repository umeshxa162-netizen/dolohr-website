import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Leadership from './sections/Leadership';
import Process from './sections/Process';
import Testimonials from './sections/Testimonials';
import GetInTouch from './sections/GetInTouch';
import RegistrationPayment from './sections/RegistrationPayment';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Leadership />
        <Process />
        <Testimonials />
        <GetInTouch />
        <RegistrationPayment />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
