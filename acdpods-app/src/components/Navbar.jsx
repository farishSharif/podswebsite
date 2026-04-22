import React, { useState, useEffect } from 'react';

const Navbar = ({ currentPage, setCurrentPage, scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = ['Home', 'Rooms & Pricing', 'Amenities', 'Gallery', 'Reviews', 'About Us', 'Contact'];

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  return (
    <nav className={'fixed w-full z-50 transition-all duration-300 py-6 px-6 md:px-12 flex items-center justify-between ' + (scrolled ? 'nav-scrolled' : '')}>
      <div className="cursor-pointer flex items-center gap-3" onClick={() => setCurrentPage('Home')}>
        <img src="/favicone.png" alt="ACD Hotels Icon" className="h-8 w-8 md:h-10 md:w-10 object-contain" />
        <div className="text-2xl md:text-3xl font-serif font-bold text-gold tracking-widest uppercase flex flex-col items-start">
          <span>ACD</span>
          <span className="text-[9px] tracking-[0.4em] font-sans text-white/70">Hotels</span>
        </div>
      </div>
          
      <div className="hidden lg:flex items-center gap-8">
        {navLinks.map(link => (
          <button 
            key={link} 
            onClick={() => setCurrentPage(link)} 
            className={'uppercase text-[13px] font-medium tracking-widest transition-all ' + (currentPage === link ? 'text-gold border-b border-gold pb-1' : 'text-cream/70 hover:text-gold pb-1 border-b border-transparent')}
          >
             {link}
          </button>
        ))}
      </div>
      
      <div className="hidden lg:block">
        <button 
          onClick={() => setCurrentPage('Booking')} 
          className="bg-gold text-dark px-7 py-2.5 uppercase text-[13px] tracking-widest font-semibold hover:bg-white transition-colors border border-gold"
        >
          Book Now
        </button>
      </div>

      <button 
        className="lg:hidden text-gold text-3xl" 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? '✕' : '☰'}
      </button>

      {/* MOBILE OVERLAY MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-dark z-40 flex flex-col items-center justify-center gap-8 animate-fadeIn top-0 left-0 w-full min-h-screen">
          <button className="absolute top-6 right-6 text-gold text-3xl" onClick={() => setMobileMenuOpen(false)}>✕</button>
          {navLinks.map((link, i) => (
            <button 
              key={link} 
              onClick={() => setCurrentPage(link)} 
              className={'uppercase text-2xl font-serif tracking-wider animate-fadeUp ' + (currentPage === link ? 'text-gold' : 'text-cream/80')} 
              style={{animationDelay: (i*50) + 'ms'}}
            >
               {link}
            </button>
          ))}
          <button 
            onClick={() => setCurrentPage('Booking')} 
            className="mt-8 bg-gold text-dark px-10 py-4 uppercase tracking-widest text-sm font-semibold animate-fadeUp" 
            style={{animationDelay: '400ms'}}
          >
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
