import React from 'react';
import { ROOMS } from '../data';

const RoomsPage = ({ setPage }) => (
  <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto animate-fadeIn">
      <div className="text-center mb-20 animate-fadeUp">
          <h1 className="text-5xl md:text-7xl font-serif text-gold mb-6">Rooms & Pricing</h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">Find the perfect sanctuary tailored to your needs. All our pods offer a luxurious private feel.</p>
      </div>

      <div className="flex flex-col gap-12">
          {ROOMS.map((room, i) => (
              <div key={room.id} className="flex flex-col md:flex-row bg-[#111] border border-white/5 hover:border-gold/30 transition-colors animate-fadeUp" style={{animationDelay: (i*100) + 'ms'}}>
                  <div
                      className="w-full md:w-2/5 aspect-[4/3] bg-[#1a1a1a] relative overflow-hidden bg-cover bg-center"
                      style={room.image ? { backgroundImage: `url(${room.image})` } : undefined}
                  >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>
                  </div>
                  <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                      <div className="flex justify-between items-start mb-4">
                          <div>
                              <h2 className="text-3xl font-serif text-gold mb-2">{room.name}</h2>
                              <p className="text-sm text-white/50 uppercase tracking-widest">{room.id === 'deluxe' ? 'Premium Comfort' : 'Smart Choice'}</p>
                          </div>
                          <div className="text-right">
                              <p className="text-3xl font-light">₹{room.price.toLocaleString('en-IN')}</p>
                              <p className="text-xs text-white/50 uppercase tracking-wide">Per Night</p>
                          </div>
                      </div>
                      <div className="h-[1px] bg-white/10 w-full my-6"></div>
                      <ul className="grid grid-cols-2 gap-y-3 gap-x-6 mb-8">
                          {room.features.map(f => (
                              <li key={f} className="text-white/70 flex items-center gap-2 text-sm"><span className="text-gold text-xs">◆</span> {f}</li>
                          ))}
                      </ul>
                      <div>
                          <button onClick={() => setPage('Booking')} className="bg-transparent border border-gold text-gold px-8 py-3 uppercase tracking-wider text-sm hover:bg-gold hover:text-dark transition-colors">
                              Book Now
                          </button>
                      </div>
                  </div>
              </div>
          ))}
      </div>

      <section className="mt-20">
          <div className="max-w-5xl mx-auto bg-[#0a0a0a] border border-white/5 rounded-3xl overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 px-8 py-10 border-b border-white/10">
                  <div className="h-16 w-16 rounded-2xl bg-gold/10 border border-gold/40 flex items-center justify-center text-gold text-2xl font-serif">
                      HR
                  </div>
                  <div>
                      <h3 className="text-3xl md:text-4xl font-serif text-gold">Hourly Rates</h3>
                      <p className="text-white/60 uppercase tracking-widest text-xs mt-2">Single | Twin Pods</p>
                  </div>
              </div>
              <div className="px-8 py-8">
                  <div className="grid grid-cols-3 text-xs md:text-sm uppercase tracking-widest text-white/60 border-b border-white/10 pb-4">
                      <div>Duration</div>
                      <div className="text-center">Single</div>
                      <div className="text-right">Twin</div>
                  </div>
                  <div className="pt-5 space-y-4">
                      {[
                          { label: '3 Hours', single: '₹299', twin: '₹999' },
                          { label: '6 Hours', single: '₹499', twin: '₹1,099' },
                          { label: '12 Hours', single: '₹899', twin: '₹1,199' },
                          { label: '24 Hours', single: '₹999', twin: '₹1,499' }
                      ].map((row) => (
                          <div key={row.label} className="grid grid-cols-3 text-lg md:text-xl">
                              <div className="font-serif text-white">{row.label}</div>
                              <div className="text-center text-white/80">{row.single}</div>
                              <div className="text-right text-white/80">{row.twin}</div>
                          </div>
                      ))}
                  </div>
                  <p className="mt-6 text-xs text-white/50">* Taxes applicable as per government regulations.</p>
                  <p className="mt-3 text-sm text-white/60 uppercase tracking-widest">24/7 Availability • Free WiFi • Secure</p>
              </div>
          </div>
      </section>

      <div className="mt-20 bg-[#0a0a0a] p-8 text-center border border-gold/20 animate-fadeUp delay-300">
          <p className="uppercase tracking-widest text-sm text-gold">Important Information</p>
          <div className="flex flex-col md:flex-row justify-center gap-8 mt-4 text-white/80">
              <span>Check-in: <b>12:00 PM</b></span>
              <span className="hidden md:inline text-gold">•</span>
              <span>Check-out: <b>11:00 AM</b></span>
              <span className="hidden md:inline text-gold">•</span>
              <span>Valid Government ID required</span>
          </div>
      </div>
  </div>
);

export default RoomsPage;
