import React from 'react';
import { AMENITIES } from '../data';

const AmenitiesPage = () => (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto animate-fadeIn">
        <div className="text-center mb-20 animate-fadeUp">
            <h1 className="text-5xl md:text-7xl font-serif text-gold mb-6">Our Amenities</h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">Everything you need for a comfortable, seamless stay in the heart of Chennai.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {AMENITIES.filter(am => !['Tour Desk', 'Accessible', 'Free Parking'].includes(am.name)).slice(0, 9).map((am, i) => (
                <div key={am.name} className="amenity-card bg-[#111] p-8 text-center flex flex-col items-center justify-center gap-4 animate-fadeUp" style={{animationDelay: ((i%3)*100) + 'ms'}}>
                    <div className="text-4xl mb-2 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all">{am.icon}</div>
                    <h3 className="font-serif text-xl tracking-wide">{am.name}</h3>
                </div>
            ))}
        </div>
    </div>
);

export default AmenitiesPage;
