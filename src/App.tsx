import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Journal from './pages/Journal';
import Events from './pages/Events';
import Contact from './pages/Contact';
import Reservation from './pages/Reservation';
import JournalDetail from './pages/JournalDetail';
import EventDetail from './pages/EventDetail';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <Nav />
      <ScrollToTop />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ minHeight: '60vh' }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/journal/:slug" element={<JournalDetailWrapper />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:slug" element={<EventDetailWrapper />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/reservation" element={<Reservation />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}

function JournalDetailWrapper() {
  const { slug } = useParams();
  return <JournalDetail slug={slug ?? ''} />;
}

function EventDetailWrapper() {
  const { slug } = useParams();
  return <EventDetail slug={slug ?? ''} />;
}
