import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BeforeAfter from './components/BeforeAfter';
import Services from './components/Services';
import Trust from './components/Trust';
import Quote from './components/Quote';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Trust />
        <Quote />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
