import React, { useState } from 'react';

const ContactPage = () => {
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('Message Sent Successfully!');
        e.target.reset();
        setTimeout(() => setStatus(''), 3000);
    }

    return (
        <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto animate-fadeIn">
            <div className="text-center mb-20 animate-fadeUp">
                <h1 className="text-5xl md:text-7xl font-serif text-gold mb-6">Get in Touch</h1>
                <p className="text-lg text-white/60 max-w-2xl mx-auto">We are here to help you plan your perfect stay.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Contact Details & Map */}
                <div className="animate-fadeUp delay-100 flex flex-col gap-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="bg-[#111] p-6 border border-white/5 hover:border-gold/50 transition-colors">
                            <div className="text-2xl mb-4 grayscale">📍</div>
                            <h3 className="font-serif text-xl mb-2 text-gold">Address</h3>
                            <p className="text-white/70 text-sm leading-relaxed">2/23, Chinnaya Street,<br/>T. Nagar, Chennai 600017</p>
                        </div>
                        <div className="bg-[#111] p-6 border border-white/5 hover:border-gold/50 transition-colors">
                            <div className="text-2xl mb-4 grayscale">📞</div>
                            <h3 className="font-serif text-xl mb-2 text-gold">Contact</h3>
                            <p className="text-white/70 text-sm leading-relaxed mb-2">07397 260 932</p>
                            <a href="https://instagram.com/acdhotels_pod_chennai" target="_blank" rel="noreferrer" className="text-gold text-sm hover:text-white transition-colors">@acdhotels_pod_chennai</a>
                        </div>
                    </div>
                    <div className="w-full h-64 border border-white/5 overflow-hidden">
                        <iframe
                            title="ACD Hotels Pod Chennai"
                            src="https://www.google.com/maps?q=2%2F23%2C%20Chinnaya%20Street%2C%20T.%20Nagar%2C%20Chennai%20600017&output=embed"
                            className="w-full h-full"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-[#0a0a0a] p-8 md:p-12 border border-white/5 animate-fadeUp delay-200">
                    <h2 className="text-3xl font-serif mb-8 text-gold">Send an Enquiry</h2>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <input required type="text" placeholder="Your Name" className="input-gold w-full" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input required type="email" placeholder="Email Address" className="input-gold w-full" />
                            <input type="tel" placeholder="Phone Number" className="input-gold w-full" />
                        </div>
                        <textarea required placeholder="Your Message" rows="5" className="input-gold w-full resize-none"></textarea>
                        <button type="submit" className="bg-gold text-dark py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white transition-colors mt-2">
                            Send Message
                        </button>
                        {status && <p className="text-gold text-center text-sm font-serif mt-2 animate-fadeIn">{status}</p>}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
