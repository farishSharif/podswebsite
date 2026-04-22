import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import RoomsPage from './pages/RoomsPage';
import AmenitiesPage from './pages/AmenitiesPage';
import GalleryPage from './pages/GalleryPage';
import ReviewsPage from './pages/ReviewsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BookingPage from './pages/BookingPage';

function App() {
  const [currentPage, setCurrentPage] = useState('Home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'Rooms & Pricing': return <RoomsPage setPage={setCurrentPage} />;
      case 'Amenities': return <AmenitiesPage />;
      case 'Gallery': return <GalleryPage />;
      case 'Reviews': return <ReviewsPage />;
      case 'About Us': return <AboutPage />;
      case 'Contact': return <ContactPage />;
      case 'Booking': return <BookingPage setPage={setCurrentPage} />;
      default: return <HomePage setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark text-cream font-sans flex flex-col relative overflow-hidden">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} scrolled={scrolled} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default App;
