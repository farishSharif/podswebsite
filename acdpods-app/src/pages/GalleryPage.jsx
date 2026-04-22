import React from 'react';
import { GALLERY } from '../data';

const GalleryPage = () => (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto animate-fadeIn">
        <div className="text-center mb-20 animate-fadeUp">
            <h1 className="text-5xl md:text-7xl font-serif text-gold mb-6">Gallery</h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">A glimpse into luxury capsule living at ACD Hotels.</p>
        </div>

        <div className="gallery-grid animate-fadeUp delay-200">
            {GALLERY.map((img) => (
                <div
                    key={img.id}
                    className={'bg-[#1a1a1a] relative group overflow-hidden min-h-[300px] bg-center bg-cover ' + (img.class || '')}
                    style={{ backgroundImage: `url(${img.image})` }}
                >
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/15 transition-colors duration-500"></div>
                    <div className="absolute bottom-6 left-6 text-black font-serif text-xl uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0 z-20">
                        {img.label}
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default GalleryPage;
