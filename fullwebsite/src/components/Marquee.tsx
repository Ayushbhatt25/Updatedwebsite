import { useState, useEffect } from 'react';
import {
    HeartHandshake, Hash, LayoutTemplate, PawPrint, Leaf,
    PenTool, Network, Video, Building2, Droplet
} from 'lucide-react';

const logos = [
    { icon: HeartHandshake, text: "PARTNER" },
    { icon: Hash, text: "slack" },
    { icon: LayoutTemplate, text: "BRANDS" },
    { icon: PawPrint, text: "BEARBRAND" },
    { icon: Leaf, text: "envato" },
    { icon: PenTool, text: "DESIGN" },
    { icon: Network, text: "ARCHITECT" },
    { icon: Video, text: "videohive" },
    { icon: Building2, text: "RIDGE" },
    { icon: Droplet, text: "PERFUMES" },
];

export default function Marquee() {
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

    const logoColor = isLight ? '#000000' : '#888';

    return (
        <div id="company-marquee" className={`py-6 md:py-8 border-y overflow-hidden w-full relative select-none transition-colors duration-300 ${isLight ? 'bg-[#f5f0e8] border-black/5' : 'bg-[#0a0a0a] border-white/5'}`}>
            <div className="w-full relative">
                {/* Left Gradient Fade */}
                <div
                    className="absolute left-0 top-0 h-full w-16 md:w-32 z-10 pointer-events-none"
                    style={{
                        background: isLight
                            ? 'linear-gradient(to right, rgba(245, 240, 232, 1) 0%, rgba(245, 240, 232, 0) 100%)'
                            : 'linear-gradient(to right, rgba(10, 10, 10, 1) 0%, rgba(10, 10, 10, 0) 100%)'
                    }}
                />

                {/* Marquee Track Container */}
                <div className="flex overflow-hidden w-full">
                    <div className="flex min-w-max animate-[marqueeScroll_30s_linear_infinite]">
                        {/* Duplicate the long list of logos to ensure infinite scroll fills the screen */}
                        {[...Array(6)].map((_, i) => (
                            <div key={`logo-group-${i}`} className="flex items-center px-4">
                                {logos.map((item, j) => (
                                    <div
                                        key={`logo-item-${j}`}
                                        className="flex items-center gap-2 mx-6 md:mx-10 shrink-0 transition-opacity hover:opacity-100 opacity-60 cursor-pointer"
                                    >
                                        <item.icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} style={{ color: logoColor }} />
                                        <span className="text-base md:text-xl font-black tracking-tight" style={{ color: logoColor, fontFamily: 'system-ui, sans-serif' }}>
                                            {item.text}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Gradient Fade */}
                <div
                    className="absolute right-0 top-0 h-full w-16 md:w-32 z-10 pointer-events-none"
                    style={{
                        background: isLight
                            ? 'linear-gradient(to left, rgba(245, 240, 232, 1) 0%, rgba(245, 240, 232, 0) 100%)'
                            : 'linear-gradient(to left, rgba(10, 10, 10, 1) 0%, rgba(10, 10, 10, 0) 100%)'
                    }}
                />
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes marqueeScroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); } 
                }
                .marquee-track {
                    animation: marqueeScroll 40s linear infinite;
                    width: max-content;
                }
                .marquee-track:hover {
                    animation-play-state: paused;
                }
            `}} />
        </div>
    );
}
