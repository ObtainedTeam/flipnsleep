import { c } from './theme';
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Cart from './components/Cart';
import ExitPopup from './components/ExitPopup';
import NewsletterPopup from './components/NewsletterPopup';
import ScrollToTop from './components/ScrollToTop';
import { CurrencyProvider } from './currency';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Legal from './pages/Legal';
import WhyChooseUs from './pages/WhyChooseUs';
import Quiz from './pages/Quiz';
import Reviews from './pages/Reviews';
import NotFound from './pages/NotFound';

export function AppShell() {
  const [cartOpen, setCartOpen] = useState(false);
  const { pathname } = useLocation();
  const isQuiz = pathname.startsWith('/quiz');
  useEffect(() => {
    const open = () => setCartOpen(true);
    window.addEventListener('fns:cart-open', open);
    return () => window.removeEventListener('fns:cart-open', open);
  }, []);

  return (
      <CurrencyProvider>
        <ScrollToTop />
        <style>{`
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { font-family: 'Poppins', 'Poppins Fallback', sans-serif; background: ${c.white}; color: ${c.ink}; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
          a { color: inherit; }
          img { max-width: 100%; }
          summary::-webkit-details-marker { display: none; }
          .fns-scroll{scrollbar-width:none;-ms-overflow-style:none} .fns-scroll::-webkit-scrollbar{display:none}
        `}</style>
        {!isQuiz && <Nav onCartOpen={() => setCartOpen(true)} />}
        <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        {!isQuiz && <ExitPopup />}
        {!isQuiz && <NewsletterPopup />}
        <main>
          <Routes>
            <Route path="/" element={<Home onCartOpen={() => setCartOpen(true)} />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<Product onCartOpen={() => setCartOpen(true)} />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/why-flipnsleep" element={<WhyChooseUs />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/privacy" element={<Legal />} />
            <Route path="/returns" element={<Legal />} />
            <Route path="/terms" element={<Legal />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        {!isQuiz && <Footer />}
      </CurrencyProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
