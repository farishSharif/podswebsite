import React from 'react';
import { ROOMS } from '../data';

const HomePage = ({ setPage }) => (
  <div className="animate-fadeIn">
    {/* HERO SECTION */}
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 pt-20 overflow-hidden">
            <div
                className="absolute inset-0 bg-center bg-no-repeat bg-fixed pointer-events-none"
                style={{
                    backgroundImage: 'url(/favicone.png)',
                    backgroundSize: 'min(85vmin, 820px)',
                    opacity: 0.32,
                }}
                aria-hidden="true"
            ></div>
            <div className="absolute inset-0 bg-black/45" aria-hidden="true"></div>
            <div className="relative z-10 flex flex-col items-center justify-center pt-20 pointer-events-none">
                <h2 className="text-4xl md:text-7xl font-serif text-cream/90 animate-fadeUp delay-100 px-4">Sleep in Luxury.<br/>Wake in Chennai.</h2>
                <p className="mt-6 text-lg md:text-xl text-white/55 animate-fadeUp delay-200 uppercase tracking-[0.2em]">Premium Pod Hotel</p>
                <button onClick={() => setPage('Booking')} className="pointer-events-auto mt-10 border border-gold text-gold px-8 py-3 uppercase tracking-wider hover:bg-gold hover:text-dark transition-all animate-fadeUp delay-300">
                    Reserve Your Pod
                </button>
            </div>
    </section>

    {/* STAT BAR */}
    <section className="border-y border-gold/20 bg-[#0a0a0a]">
       <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center py-6 px-4 md:px-0 text-sm md:text-base uppercase tracking-wider text-white/70">
           <div className="w-1/2 md:w-auto text-center py-2 flex justify-center items-center gap-2"><span className="text-gold">★</span> 4.8 Reviews</div>
           <div className="w-1/2 md:w-auto text-center py-2">18 Premium Pods</div>
           <div className="w-1/2 md:w-auto text-center py-2">From <span className="text-gold">₹1,169</span> / Night</div>
           <div className="w-1/2 md:w-auto text-center py-2">Heart of T. Nagar</div>
       </div>
    </section>

    {/* ABOUT & ROOMS */}
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fadeUp">
            <h3 className="text-gold text-sm uppercase tracking-widest mb-4">Welcome to ACD</h3>
            <p className="text-2xl md:text-4xl font-serif leading-relaxed">Redefining the budget stay with a touch of unmatched elegance. Experience a sanctuary of calm amidst the bustling energy of Chennai.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {ROOMS.slice(0,3).map((room, i) => (
                <div key={room.id} className="bg-[#111] p-8 border border-white/5 hover-lift relative group overflow-hidden animate-fadeUp" style={{animationDelay: ((i+1) * 100) + 'ms'}}>
                    <div className="w-12 h-1 bg-gold mb-6 transition-all group-hover:w-full absolute top-0 left-0"></div>
                    <h4 className="text-2xl font-serif text-gold mb-2 pt-4">{room.name}</h4>
                    <p className="text-3xl font-light mb-6">₹{room.price.toLocaleString('en-IN')}<span className="text-sm text-white/50 ml-2">/ night</span></p>
                    <ul className="space-y-3 mb-8">
                        {room.features.slice(0,3).map(f => <li key={f} className="text-white/70 flex items-center gap-2"><span className="text-gold text-xs">◆</span> {f}</li>)}
                    </ul>
                    <button onClick={() => setPage('Rooms & Pricing')} className="text-sm uppercase tracking-wider text-gold border-b border-gold pb-1 hover:text-white transition-colors">View Details</button>
                </div>
            ))}
            <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 px-6 py-8 border-b border-white/10">
                    <div>
                        <h3 className="text-2xl font-serif text-gold">Hourly Rates</h3>
                        <p className="text-white/60 uppercase tracking-widest text-[10px] mt-2">Single | Twin Pods</p>
                    </div>
                </div>
                <div className="px-6 py-6">
                    <div className="grid grid-cols-3 text-[10px] uppercase tracking-widest text-white/60 border-b border-white/10 pb-3">
                        <div>Duration</div>
                        <div className="text-center">Single</div>
                        <div className="text-right">Twin</div>
                    </div>
                    <div className="pt-4 space-y-3 text-sm">
                        {[
                            { label: '3 Hours', single: '₹299', twin: '₹999' },
                            { label: '6 Hours', single: '₹499', twin: '₹1,099' },
                            { label: '12 Hours', single: '₹899', twin: '₹1,199' },
                            { label: '24 Hours', single: '₹999', twin: '₹1,499' }
                        ].map((row) => (
                            <div key={row.label} className="grid grid-cols-3">
                                <div className="font-serif text-white">{row.label}</div>
                                <div className="text-center text-white/80">{row.single}</div>
                                <div className="text-right text-white/80">{row.twin}</div>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-[10px] text-white/50">* Taxes applicable as per government regulations.</p>
                    <p className="mt-2 text-[10px] text-white/60 uppercase tracking-widest">24/7 Availability • Free WiFi • Secure</p>
                </div>
            </div>
        </div>
    </section>

    {/* TESTIMONIAL PULL QUOTE */}
    <section className="py-24 bg-[#0a0a0a] text-center px-6">
        <div className="max-w-4xl mx-auto">
            <div className="text-6xl text-gold mb-6 font-serif">"</div>
            <p className="text-2xl md:text-4xl font-serif italic mb-8 leading-snug">Absolutely brilliant concept for Chennai. Never thought a pod hotel could feel so luxurious. The gold accents and dark theme give it a premium vibe.</p>
            <p className="text-gold uppercase tracking-widest text-sm">— Rahul M. / Google Review</p>
        </div>
    </section>
  </div>
);

export default HomePage;
