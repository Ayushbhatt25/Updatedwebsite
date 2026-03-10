import '../index.css';
import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AppDevHero from '../components/AppDevHero';
import TechStack from '../components/TechStack';
import AppDevServices from '../components/AppDevServices'
import AppDevCompanyMarquee from '../components/AppDevCompanyMarquee';
import AppDevLifecycle from '../components/AppDevLifecycle';
import AppDevPricing from '../components/AppDevPricing';
import AppDevTestimonials from '../components/AppDevTestimonials';
import AppDevContact from '../components/AppDevContact';


function CustomCursor() {
    // ... (CustomCursor code remains same)
    const [isMobile, setIsMobile] = useState(false);
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const [isHover, setIsHover] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.matchMedia('(pointer: coarse)').matches);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        let dotX = 0, dotY = 0;
        let ringX = 0, ringY = 0;

        const moveDot = (e: MouseEvent) => {
            dotX = e.clientX;
            dotY = e.clientY;
        };

        let raf: number;

        const animate = () => {
            ringX += (dotX - ringX) * 0.12;
            ringY += (dotY - ringY) * 0.12;

            if (dotRef.current) {
                dotRef.current.style.left = dotX + 'px';
                dotRef.current.style.top = dotY + 'px';
            }

            if (ringRef.current) {
                ringRef.current.style.left = ringX + 'px';
                ringRef.current.style.top = ringY + 'px';
            }

            raf = requestAnimationFrame(animate);
        };

        raf = requestAnimationFrame(animate);

        const onMouseover = (e: MouseEvent) => {
            const t = e.target as HTMLElement;
            if (t.matches('a, button, [data-cursor-hover]')) setIsHover(true);
        };

        const onMouseout = () => setIsHover(false);

        window.addEventListener('mousemove', moveDot);
        document.addEventListener('mouseover', onMouseover);
        document.addEventListener('mouseout', onMouseout);

        return () => {
            window.removeEventListener('resize', checkMobile);
            window.removeEventListener('mousemove', moveDot);
            document.removeEventListener('mouseover', onMouseover);
            document.removeEventListener('mouseout', onMouseout);
            cancelAnimationFrame(raf);
        };
    }, []);

    if (isMobile) return null;

    return (
        <div className={isHover ? 'cursor-hover' : ''}>
            <div ref={dotRef} className="cursor-dot" />
            <div ref={ringRef} className="cursor-ring" />
        </div>
    );
}

const marqueeWords = [
    'React Native', '·', 'Flutter', '·', 'Swift', '·', 'Kotlin', '·',
    'Dart', '·', 'iOS Apps', '·', 'Android Apps', '·', 'Cross-Platform', '·',
    'React Native', '·', 'Flutter', '·', 'Swift', '·', 'Kotlin', '·',
    'Dart', '·', 'iOS Apps', '·', 'Android Apps', '·', 'Cross-Platform', '·',
];

function AppDevMarquee() {
    return (
        <div
            className="marquee-shell py-5 border-y overflow-hidden relative bg-accent"
            style={{ borderColor: 'rgba(255,255,255,0.1)' }}
        >
            <div className="marquee-track">
                {marqueeWords.map((w, i) => (
                    <span
                        key={i}
                        className={`px-5 text-sm font-semibold uppercase tracking-widest whitespace-nowrap ${w === '·'
                            ? 'text-ink/40 text-lg'
                            : 'text-ink font-black'
                            }`}
                    >
                        {w}
                    </span>
                ))}
                {marqueeWords.map((w, i) => (
                    <span
                        key={`dup-${i}`}
                        className={`px-5 text-sm font-semibold uppercase tracking-widest whitespace-nowrap ${w === '·'
                            ? 'text-ink/40 text-lg'
                            : 'text-ink font-black'
                            }`}
                    >
                        {w}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function AppDevPage() {
    return (
        <div id="app-shell" className="min-h-screen bg-ink text-cream transition-colors duration-300">
            <div className="relative z-10">
                <CustomCursor />
                <Navbar />

                <AppDevHero />

                {/* Marquee Strip */}
                <AppDevMarquee />

                <AppDevServices />

                <AppDevCompanyMarquee />

                <AppDevLifecycle />

                <AppDevPricing />

                <AppDevTestimonials />

                <TechStack />
                <AppDevContact />




                <Footer />
            </div>
        </div>
    );
}
