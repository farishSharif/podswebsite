import React from 'react';
import { REVIEWS } from '../data';

const ReviewsPage = () => (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto animate-fadeIn">
        <div className="text-center mb-20 animate-fadeUp">
            <h1 className="text-5xl md:text-7xl font-serif text-gold mb-6">Guest Reviews</h1>
        </div>

        {/* SUMMARY STATS BAR */}
        <div className="bg-[#111] border border-gold/20 rounded-lg p-8 mb-16 flex flex-wrap justify-between items-center max-w-4xl mx-auto animate-fadeUp delay-100">
            <div className="text-center px-4 py-2 border-r border-white/10 flex-1">
                <div className="text-4xl font-serif text-gold mb-1">4.8</div>
                <div className="text-xs uppercase tracking-widest text-white/50">Overall Rating</div>
            </div>
            <div className="text-center px-4 py-2 border-r border-white/10 flex-1">
                <div className="text-4xl font-serif text-white mb-1">286</div>
                <div className="text-xs uppercase tracking-widest text-white/50">Real Reviews</div>
            </div>
            <div className="text-center px-4 py-2 border-r border-white/10 flex-1">
                <div className="text-4xl font-serif text-gold mb-1">98%</div>
                <div className="text-xs uppercase tracking-widest text-white/50">Recommend</div>
            </div>
            <div className="text-center px-4 py-2 flex-1 hidden md:block">
                <div className="text-4xl font-serif text-white mb-1">4.9</div>
                <div className="text-xs uppercase tracking-widest text-white/50">Cleanliness</div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
                <div key={i} className="bg-[#0a0a0a] p-8 border hover:border-gold/50 border-white/5 transition-colors hover:-translate-y-2 duration-300 animate-fadeUp" style={{animationDelay: (i*100 + 200) + 'ms'}}>
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <div className="font-serif text-xl text-gold">{review.name}</div>
                            <div className="text-xs text-white/40 uppercase font-sans tracking-wider">{review.platform}</div>
                        </div>
                        <div className="text-gold tracking-widest text-lg">
                            {'★'.repeat(Math.floor(review.rating))}
                            {'☆'.repeat(5 - Math.floor(review.rating))}
                        </div>
                    </div>
                    <p className="italic text-white/70 font-serif text-lg leading-relaxed">"{review.text}"</p>
                </div>
            ))}
        </div>
    </div>
);

export default ReviewsPage;
