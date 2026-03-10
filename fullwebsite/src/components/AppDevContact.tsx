import React, { useState, useEffect } from 'react';
import { Send } from 'lucide-react';

export default function AppDevContact() {
    const [isLight, setIsLight] = useState(() => {
        if (typeof window !== 'undefined') {
            return document.documentElement.classList.contains('theme-light');
        }
        return false;
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        const observer = new MutationObserver(() => {
            setIsLight(root.classList.contains('theme-light'));
        });
        observer.observe(root, { attributes: true });
        return () => observer.disconnect();
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => setIsSubmitting(false), 1500); // Simulate network request
    };

    return (
        <section id="app-contact" className={`py-16 md:py-24 relative transition-colors duration-300 ${isLight ? 'bg-cream' : 'bg-ink'}`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">

                    {/* Contact Info / Copy */}
                    <div className="max-w-xl">
                        <h2 className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
                            Start a Project
                        </h2>
                        <h3 className={`text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6 ${isLight ? 'text-ink' : 'text-cream'}`}>
                            Let's build your next big idea.
                        </h3>
                        <p className={`text-base md:text-lg mb-8 leading-relaxed ${isLight ? 'text-ink/70' : 'text-cream/70'}`}>
                            Whether you need a polished MVP or a scalable enterprise application, our engineering team is ready to deliver. Reach out and we'll get back to you within 24 hours.
                        </p>

                        <div className={`p-6 rounded-2xl border ${isLight ? 'bg-white border-black/5' : 'bg-white/5 border-white/10'}`}>
                            <div className="flex flex-col gap-4">
                                <div>
                                    <p className={`text-sm font-semibold uppercase tracking-widest mb-1 ${isLight ? 'text-ink/50' : 'text-cream/50'}`}>Email Us</p>
                                    <p className={`font-medium ${isLight ? 'text-ink' : 'text-cream'}`}>hello@codexconquer.com</p>
                                </div>
                                <div className={`w-full h-px ${isLight ? 'bg-black/5' : 'bg-white/10'}`} />
                                <div>
                                    <p className={`text-sm font-semibold uppercase tracking-widest mb-1 ${isLight ? 'text-ink/50' : 'text-cream/50'}`}>Location</p>
                                    <p className={`font-medium ${isLight ? 'text-ink' : 'text-cream'}`}>Global Remote</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form
                        onSubmit={handleSubmit}
                        className={`p-6 md:p-8 rounded-3xl border shadow-xl backdrop-blur-md ${isLight ? 'bg-white/80 border-black/5' : 'bg-inkMid/90 border-white/5'}`}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className={`text-sm font-medium ${isLight ? 'text-ink' : 'text-cream'}`}>Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className={`w-full px-4 py-3 rounded-xl border outline-none transition-all duration-300 ${isLight
                                        ? 'bg-transparent border-black/10 text-ink focus:border-red-500 focus:ring-1 focus:ring-red-500/50 placeholder:text-ink/30'
                                        : 'bg-black/30 border-white/10 text-cream focus:border-[#c8ff00] focus:ring-1 focus:ring-[#c8ff00]/50 placeholder:text-cream/30'
                                        }`}
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className={`text-sm font-medium ${isLight ? 'text-ink' : 'text-cream'}`}>Work Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    className={`w-full px-4 py-3 rounded-xl border outline-none transition-all duration-300 ${isLight
                                        ? 'bg-transparent border-black/10 text-ink focus:border-red-500 focus:ring-1 focus:ring-red-500/50 placeholder:text-ink/30'
                                        : 'bg-black/30 border-white/10 text-cream focus:border-[#c8ff00] focus:ring-1 focus:ring-[#c8ff00]/50 placeholder:text-cream/30'
                                        }`}
                                    placeholder="john@company.com"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 mb-6">
                            <label htmlFor="company" className={`text-sm font-medium ${isLight ? 'text-ink' : 'text-cream'}`}>Company Name <span className="text-xs opacity-50 font-normal">(Optional)</span></label>
                            <input
                                type="text"
                                id="company"
                                className={`w-full px-4 py-3 rounded-xl border outline-none transition-all duration-300 ${isLight
                                    ? 'bg-transparent border-black/10 text-ink focus:border-red-500 focus:ring-1 focus:ring-red-500/50 placeholder:text-ink/30'
                                    : 'bg-black/30 border-white/10 text-cream focus:border-[#c8ff00] focus:ring-1 focus:ring-[#c8ff00]/50 placeholder:text-cream/30'
                                    }`}
                                placeholder="Your Company Ltd."
                            />
                        </div>

                        <div className="flex flex-col gap-2 mb-8">
                            <label htmlFor="message" className={`text-sm font-medium ${isLight ? 'text-ink' : 'text-cream'}`}>Project Details</label>
                            <textarea
                                id="message"
                                rows={4}
                                required
                                className={`w-full px-4 py-3 rounded-xl border outline-none resize-none transition-all duration-300 ${isLight
                                    ? 'bg-transparent border-black/10 text-ink focus:border-red-500 focus:ring-1 focus:ring-red-500/50 placeholder:text-ink/30'
                                    : 'bg-black/30 border-white/10 text-cream focus:border-[#c8ff00] focus:ring-1 focus:ring-[#c8ff00]/50 placeholder:text-cream/30'
                                    }`}
                                placeholder="Tell us about the app you want to build..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-4 px-6 rounded-xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all duration-300 ${isLight
                                ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30 active:scale-[0.98]'
                                : 'bg-[#c8ff00] hover:bg-[#d4ff33] text-black shadow-lg shadow-[#c8ff00]/20 hover:shadow-[#c8ff00]/40 active:scale-[0.98]'
                                } disabled:opacity-70 disabled:cursor-not-allowed`}
                        >
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                            {!isSubmitting && <Send className="w-4 h-4 ml-1" />}
                        </button>
                    </form>

                </div>
            </div>
        </section>
    );
}
