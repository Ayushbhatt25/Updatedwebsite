import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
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
        <div className={`pointer-events-none fixed inset-0 z-[9999] ${isHover ? 'cursor-hover' : ''}`}>
            <div ref={dotRef} className="cursor-dot" />
            <div ref={ringRef} className="cursor-ring" />
        </div>
    );
}
