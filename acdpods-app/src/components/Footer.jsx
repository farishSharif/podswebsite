import React from 'react';

const Footer = ({ setCurrentPage }) => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-gold/20 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6 cursor-pointer" onClick={() => setCurrentPage('Home')}>
              <img src="/favicone.png" alt="ACD Hotels Icon" className="h-10 w-10 object-contain" />
              <div className="text-3xl font-serif font-bold text-gold tracking-widest uppercase flex flex-col">
                <span>ACD</span>
                <span className="text-cream text-[10px] tracking-[0.4em] font-sans">Hotels</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">Sleep in luxury. Wake in Chennai. Redefining pod stays with premium aesthetics and unmatched comfort.</p>
            <div className="flex gap-6 text-gold text-lg font-serif">
              <a href="https://instagram.com/acdhotels_pod_chennai" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
                
          <div>
            <h4 className="font-serif text-2xl mb-6 text-white tracking-wide">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60">
              {['Home', 'Rooms & Pricing', 'Amenities', 'Gallery'].map(l => (
                <li key={l}><button onClick={() => setCurrentPage(l)} className="hover:text-gold transition-colors text-left uppercase tracking-widest">{l}</button></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-2xl mb-6 text-white tracking-wide">Guest Info</h4>
            <ul className="space-y-4 text-sm text-white/60">
              {['Reviews', 'About Us', 'Contact', 'Booking'].map(l => (
                  <li key={l}><button onClick={() => setCurrentPage(l)} className="hover:text-gold transition-colors text-left uppercase tracking-widest">{l}</button></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-2xl mb-6 text-white tracking-wide">Property</h4>
            <ul className="space-y-4 text-sm text-white/60 tracking-wide">
              <li className="flex items-start gap-3"><span className="text-gold">📍</span> 2/23, Chinnaya St, T. Nagar, Chennai 600017</li>
              <li className="flex items-start gap-3"><span className="text-gold">📞</span> 07397 260 932</li>
              <li className="flex items-start gap-3"><span className="text-gold">✉️</span> bookings@acdhotels.in</li>
              <li className="mt-6 pt-6 border-t border-white/10 text-xs uppercase tracking-widest text-gold bg-transparent">
                Check-in: 12PM | Check-out: 11AM
              </li>
            </ul>
          </div>
        </div>
            
        <div className="mt-20 pt-8 border-t border-gold/20 text-center flex flex-col md:flex-row justify-between text-xs text-white/40 uppercase tracking-widest gap-4">
          <span>© 2026 ACD Hotels. All Rights Reserved.</span>
          <span className="flex gap-6 justify-center">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
