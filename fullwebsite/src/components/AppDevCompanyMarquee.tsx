import { useState, useEffect } from 'react';

const logos = [
    "slack",
    "framer",
    "netflix",
    "google",
    "linkedin",
    "instagram",
    "facebook",
];

// We duplicate the logos array once. The CSS animation will translate exactly -50% of the total width.
// By making the array exactly double the original, -50% translation puts it exactly at the start of the second half.
const allLogos = [...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos];

export default function AppDevCompanyMarquee() {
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

    // No need to create a double array here, we'll duplicate the container below for seamless loop

    return (
        <div id="company-marquee" className={`py-4 md:py-8 border-y overflow-hidden w-full relative select-none transition-colors duration-300 ${isLight ? 'bg-[#f5f0e8] border-black/5' : 'bg-[#0a0a0a] border-white/5'}`}>
            <div className="w-full relative">
                {/* Left Gradient Fade */}
                <div
                    className="absolute left-0 top-0 h-full w-16 md:w-32 z-10 pointer-events-none"
                    style={{
                        background: isLight
                            ? 'linear-gradient(to right, rgba(245, 240, 232, 1) 0%, rgba(245, 240, 232, 0) 100%)' // Matches cream
                            : 'linear-gradient(to right, rgba(10, 10, 10, 1) 0%, rgba(10, 10, 10, 0) 100%)'     // Matches #0a0a0a
                    }}
                />

                {/* Marquee Track Container */}
                <div className="flex overflow-hidden w-full">
                    <div className="flex min-w-max animate-[marqueeScroll_30s_linear_infinite]">
                        <div className="flex items-center px-4">
                            {allLogos.map((name, index) => (
                                <img
                                    key={`logo-${name}-${index}`}
                                    src={`https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/companyLogo/${name}.svg`}
                                    alt={name}
                                    className={`h-5 md:h-8 mx-6 md:mx-10 object-contain transition-transform duration-300 hover:scale-110 cursor-pointer drop-shadow-sm ${isLight ? 'opacity-90' : 'opacity-100'} ${!isLight && name === 'instagram' ? 'bg-white/90 p-1 rounded-md' : ''}`}
                                    draggable="false"
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Gradient Fade */}
                <div
                    className="absolute right-0 top-0 h-full w-16 md:w-32 z-10 pointer-events-none"
                    style={{
                        background: isLight
                            ? 'linear-gradient(to left, rgba(245, 240, 232, 1) 0%, rgba(245, 240, 232, 0) 100%)' // Matches cream
                            : 'linear-gradient(to left, rgba(10, 10, 10, 1) 0%, rgba(10, 10, 10, 0) 100%)'     // Matches #0a0a0a
                    }}
                />
            </div>
        </div>
    );
}
