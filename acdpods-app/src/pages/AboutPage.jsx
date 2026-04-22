import React from 'react';

const AboutPage = () => (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto animate-fadeIn">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <div className="animate-fadeUp">
                <h2 className="text-gold text-sm uppercase tracking-widest mb-4">Our Story</h2>
                <h1 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">Elevating the Capsule Experience in Chennai.</h1>
                <p className="text-white/70 text-lg mb-6 leading-relaxed">
                    ACD Hotels was born out of a desire to provide travelers with an affordable, yet fiercely luxurious accommodation option. Located in the bustling heart of T. Nagar, Chennai, we merge smart space utilization with premium aesthetics.
                </p>
                <p className="text-white/70 text-lg leading-relaxed">
                    Whether you are a solo backpacker, a business traveler, or someone looking for a unique staycation, our pods provide the perfect retreat. Deep blacks, soothing gold accents, and a focus on uncompromising cleanliness define the ACD experience.
                </p>
            </div>
            <div className="grid grid-cols-1 gap-6 animate-fadeUp delay-200">
                <div className="border-l-4 border-gold bg-[#111] p-8 hover:bg-[#151515] transition-colors">
                    <h3 className="font-serif text-2xl mb-3 text-gold">Our Mission</h3>
                    <p className="text-white/70">To democratize luxury stays by offering compact, premium, and highly functional pod accommodations to modern travelers.</p>
                </div>
                <div className="border-l-4 border-gold bg-[#111] p-8 hover:bg-[#151515] transition-colors">
                    <h3 className="font-serif text-2xl mb-3 text-gold">Our Values</h3>
                    <p className="text-white/70">Impeccable Hygiene, Guest Security, Unmatched Comfort, and Elegant Design.</p>
                </div>
            </div>
        </div>

        <div className="animate-fadeUp delay-300">
            <h2 className="text-4xl font-serif text-center mb-12 text-gold">Prime Location Proximity</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Pondy Bazaar', dist: '0.5 km' },
                    { label: 'US Consulate', dist: '1.0 km' },
                    { label: 'Marina Beach', dist: '8.0 km' },
                    { label: 'Chennai Airport', dist: '20.0 km' }
                ].map((loc) => (
                    <div key={loc.label} className="bg-[#0a0a0a] p-6 text-center border border-white/5 hover:border-gold/50 transition-colors">
                        <div className="text-lg font-serif text-white mb-2">{loc.label}</div>
                        <div className="text-gold text-sm uppercase tracking-widest">{loc.dist}</div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default AboutPage;
