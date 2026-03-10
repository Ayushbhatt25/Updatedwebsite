import { useState, useEffect } from 'react';

const cardsData = [
    {
        image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
        name: 'Alex Mercer',
        handle: '@alexm_tech',
        date: 'March 12, 2025',
        text: 'Codex completely transformed our mobile strategy. The React Native app they delivered is lightning fast and flawlessly designed.'
    },
    {
        image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200',
        name: 'Sarah Jenkins',
        handle: '@sjenkins_ux',
        date: 'April 05, 2025',
        text: 'Working with Codex was a breeze. They nailed the UI/UX perfectly and the cross-platform performance feels entirely native.'
    },
    {
        image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60',
        name: 'David Chen',
        handle: '@davidchen_dev',
        date: 'June 22, 2025',
        text: 'Their technical expertise in Kotlin and Swift is unmatched. Codex scaled our app architecture to handle millions of active users.'
    },
    {
        image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60',
        name: 'Emily Stanton',
        handle: '@emilystanton',
        date: 'February 18, 2025',
        text: 'From concept to deployment, Codex was incredibly professional. Our E-commerce app conversion rates doubled after their redesign.'
    },
];

// Duplicate the array sufficiently to create a seamless infinite loop
const loopData = [...cardsData, ...cardsData, ...cardsData];

export default function AppDevTestimonials() {
    const [isLight, setIsLight] = useState(() => {
        if (typeof window !== 'undefined') {
            return document.documentElement.classList.contains('theme-light');
        }
        return false;
    });

    useEffect(() => {
        const root = document.documentElement;
        const observer = new MutationObserver(() => {
            setIsLight(root.classList.contains('theme-light'));
        });
        observer.observe(root, { attributes: true });
        return () => observer.disconnect();
    }, []);

    // Function to render a single testimonial card
    const renderCard = (card: { image: string; name: string; handle: string; date: string; text: string }, index: number, rowId: string) => (
        <div key={`${rowId}-${index}`} className={`p-4 rounded-xl mx-4 shadow-sm hover:shadow-md transition-all duration-300 w-72 shrink-0 border ${isLight ? 'bg-white border-black/5' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}>
            <div className="flex gap-3">
                <img className="size-12 rounded-full object-cover" src={card.image} alt={card.name} />
                <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-1">
                        <p className={`font-semibold text-sm ${isLight ? 'text-slate-800' : 'text-cream'}`}>{card.name}</p>
                        <svg className="mt-0.5" width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z" fill="#2196F3" />
                        </svg>
                    </div>
                    <span className="text-xs text-slate-500">{card.handle}</span>
                </div>
            </div>
            <p className={`text-sm py-4 ${isLight ? 'text-gray-700' : 'text-cream/80'}`}>
                {card.text}
            </p>
            <div className="flex items-center justify-between text-slate-500 text-xs">
                <div className="flex items-center gap-1">
                    <span>Posted on</span>
                    <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors">
                        <svg width="12" height="12" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="m.027 0 4.247 5.516L0 10h.962l3.742-3.926L7.727 10H11L6.514 4.174 10.492 0H9.53L6.084 3.616 3.3 0zM1.44.688h1.504l6.64 8.624H8.082z" fill="currentColor" />
                        </svg>
                    </a>
                </div>
                <p>{card.date}</p>
            </div>
        </div>
    );

    return (
        <div id="app-testimonials" className={`py-16 md:py-24 border-t overflow-hidden w-full relative transition-colors duration-300 ${isLight ? 'bg-white border-black/5' : 'bg-black border-white/5'}`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-sm/6 font-semibold text-accent tracking-widest uppercase">CodexConquer</h2>
                    <p className={`mt-2 text-4xl font-bold tracking-tight sm:text-5xl ${isLight ? 'text-ink' : 'text-cream'}`}>
                        Loved by thousands.
                    </p>
                </div>
            </div>

            <div className="w-full relative flex flex-col gap-6">

                {/* Row 1 (Scrolling Left) */}
                <div className="relative overflow-hidden w-full h-full">
                    {/* Left Gradient Fade */}
                    <div
                        className="absolute left-0 top-0 h-full w-24 md:w-32 z-10 pointer-events-none"
                        style={{
                            background: isLight
                                ? 'linear-gradient(to right, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)'
                                : 'linear-gradient(to right, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)'
                        }}
                    />

                    <div className="flex min-w-max animate-[marqueeScroll_30s_linear_infinite]">
                        <div className="flex px-4 items-center">
                            {loopData.map((card, idx) => renderCard(card, idx, 'row1'))}
                        </div>
                    </div>

                    {/* Right Gradient Fade */}
                    <div
                        className="absolute right-0 top-0 h-full w-24 md:w-32 z-10 pointer-events-none"
                        style={{
                            background: isLight
                                ? 'linear-gradient(to left, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)'
                                : 'linear-gradient(to left, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)'
                        }}
                    />
                </div>

                {/* Row 2 (Scrolling Right, Requires reverse animation override) */}
                <div className="relative overflow-hidden w-full h-full">
                    {/* Left Gradient Fade */}
                    <div
                        className="absolute left-0 top-0 h-full w-24 md:w-32 z-10 pointer-events-none"
                        style={{
                            background: isLight
                                ? 'linear-gradient(to right, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)'
                                : 'linear-gradient(to right, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)'
                        }}
                    />

                    {/* Notice the custom style for animation-direction: reverse */}
                    <div className="flex min-w-max animate-[marqueeScroll_35s_linear_infinite]" style={{ animationDirection: 'reverse' }}>
                        <div className="flex px-4 items-center">
                            {loopData.map((card, idx) => renderCard(card, idx, 'row2'))}
                        </div>
                    </div>

                    {/* Right Gradient Fade */}
                    <div
                        className="absolute right-0 top-0 h-full w-24 md:w-32 z-10 pointer-events-none"
                        style={{
                            background: isLight
                                ? 'linear-gradient(to left, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)'
                                : 'linear-gradient(to left, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)'
                        }}
                    />
                </div>

            </div>
        </div>
    );
}
