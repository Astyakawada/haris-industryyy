import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WaterSource } from './components/WaterSource';
import { Products } from './components/Products';
import { Quality } from './components/Quality';
import { Delivery } from './components/Delivery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <WaterSource />
        <Products />
        <Quality />
        <Delivery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}