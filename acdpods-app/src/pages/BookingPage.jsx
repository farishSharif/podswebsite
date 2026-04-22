import React, { useState } from 'react';
import { ROOMS } from '../data';

const BookingPage = ({ setPage }) => {
    const [step, setStep] = useState(1);
    const [bookingData, setBookingData] = useState({ pod: null, checkIn: '', checkOut: '', nights: 0, name: '', email: '', phone: '' });

    const calculateNights = (inDate, outDate) => {
        if(!inDate || !outDate) return 0;
        const diffTime = new Date(outDate) - new Date(inDate);
        return Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    };

    const handleDateChange = (e) => {
        const { id, value } = e.target;
        setBookingData(prev => {
            const nextData = { ...prev, [id === 'b-checkin' ? 'checkIn' : 'checkOut']: value };
            nextData.nights = calculateNights(nextData.checkIn, nextData.checkOut);
            return nextData;
        });
    };

    const totalPrice = bookingData.pod ? bookingData.pod.price * Math.max(1, bookingData.nights) : 0;

    return (
        <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto animate-fadeIn min-h-[80vh]">
            <h1 className="text-4xl md:text-5xl font-serif text-gold mb-12 text-center">Secure Your Reservation</h1>
            
            <div className="flex flex-col lg:flex-row gap-12">
                {/* WIZARD */}
                <div className="w-full lg:w-2/3">
                    <div className="flex justify-between mb-12 relative px-4">
                        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -z-10"></div>
                        {[1, 2, 3].map(num => (
                            <div key={num} className={'w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg ' + (step >= num ? 'bg-gold text-black shadow-[0_0_15px_rgba(201,169,110,0.5)]' : 'bg-[#111] text-white/50 border border-white/20')}>
                                {num}
                            </div>
                        ))}
                    </div>

                    {step === 1 && (
                        <div className="animate-fadeIn">
                            <h2 className="text-2xl font-serif mb-6 text-gold">Step 1: Your Dates & Pod</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div>
                                    <label className="block text-xs uppercase text-white/50 mb-2 tracking-wider">Check In Date</label>
                                    <input type="date" id="b-checkin" onChange={handleDateChange} className="input-gold w-full bg-[#111]" value={bookingData.checkIn} />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase text-white/50 mb-2 tracking-wider">Check Out Date</label>
                                    <input type="date" id="b-checkout" onChange={handleDateChange} className="input-gold w-full bg-[#111]" value={bookingData.checkOut} />
                                </div>
                            </div>
                            <div className="space-y-4">
                                {ROOMS.map(room => (
                                    <div key={room.id} onClick={() => setBookingData({...bookingData, pod: room})} className={'p-6 border cursor-pointer transition-all flex justify-between items-center ' + (bookingData.pod?.id === room.id ? 'border-gold bg-gold/5' : 'border-white/5 bg-[#111] hover:border-gold/30')}>
                                        <div>
                                            <h3 className="font-serif text-xl text-white">{room.name}</h3>
                                            <p className="text-sm text-white/50 mt-1 hidden sm:block">{room.features.slice(0,3).join(' • ')}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xl text-gold">₹{room.price}</div>
                                            <p className="text-xs text-white/30 uppercase mt-1">Per Night</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 flex justify-end">
                                <button disabled={!bookingData.pod || bookingData.nights <= 0} onClick={() => setStep(2)} className="bg-gold text-dark px-8 py-3 uppercase tracking-wider text-sm font-semibold disabled:opacity-20 disabled:cursor-not-allowed transition-all">
                                    Next Step
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-fadeIn">
                            <h2 className="text-2xl font-serif mb-6 text-gold">Step 2: Guest Details</h2>
                            <div className="space-y-6">
                                <input type="text" placeholder="Full Legal Name" className="input-gold w-full bg-[#111]" value={bookingData.name} onChange={e => setBookingData({...bookingData, name: e.target.value})} />
                                <input type="email" placeholder="Email Address" className="input-gold w-full bg-[#111]" value={bookingData.email} onChange={e => setBookingData({...bookingData, email: e.target.value})} />
                                <input type="tel" placeholder="Mobile Number" className="input-gold w-full bg-[#111]" value={bookingData.phone} onChange={e => setBookingData({...bookingData, phone: e.target.value})} />
                            </div>
                            <div className="mt-12 flex justify-between">
                                <button onClick={() => setStep(1)} className="text-gold text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">← Back</button>
                                <button disabled={!bookingData.name || !bookingData.email || !bookingData.phone} onClick={() => setStep(3)} className="bg-gold text-dark px-8 py-3 uppercase tracking-wider text-sm font-semibold disabled:opacity-20 disabled:cursor-not-allowed transition-all">
                                    Confirm Details
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="animate-fadeIn text-center py-16 bg-[#111] border border-gold/20 mt-8">
                            <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center text-dark text-5xl mx-auto mb-8 shadow-[0_0_30px_rgba(201,169,110,0.4)] animate-fadeUp">✓</div>
                            <h2 className="text-4xl font-serif mb-4 text-white animate-fadeUp delay-100">Booking Confirmed!</h2>
                            <p className="text-lg text-white/70 mb-8 max-w-md mx-auto animate-fadeUp delay-200">Thank you, {bookingData.name}. Your details have been secured. We eagerly await your arrival at ACD Hotels.</p>
                            <button onClick={() => { setPage('Home'); }} className="border border-gold text-gold px-8 py-3 uppercase tracking-wider hover:bg-gold hover:text-dark transition-colors animate-fadeUp delay-300">
                                Return to Homepage
                            </button>
                        </div>
                    )}
                </div>

                {/* SIDEBAR SUMMARY */}
                {step < 3 && (
                    <div className="w-full lg:w-1/3">
                        <div className="bg-[#0a0a0a] border border-gold/20 p-8 sticky top-32 animate-fadeIn">
                            <h3 className="font-serif text-2xl mb-6 border-b border-white/10 pb-4 text-gold">Your Stay</h3>
                            
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-white/50">Pod Tier</span>
                                    <span className="text-white">{bookingData.pod ? bookingData.pod.name : 'Pending'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-white/50">Check-in</span>
                                    <span className="text-white">{bookingData.checkIn || 'Not Selected'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-white/50">Check-out</span>
                                    <span className="text-white">{bookingData.checkOut || 'Not Selected'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-white/50">Duration</span>
                                    <span className="text-white">{bookingData.nights} Night(s)</span>
                                </div>
                            </div>

                            <div className="border-t border-gold/20 pt-6">
                                <div className="flex justify-between items-end">
                                    <span className="text-lg font-serif">Estimated Total</span>
                                    <span className="text-3xl font-light text-gold">₹{totalPrice.toLocaleString('en-IN')}</span>
                                </div>
                                <p className="text-right text-xs text-white/30 mt-2 uppercase tracking-wide">Taxes incl. Pay at property.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingPage;
