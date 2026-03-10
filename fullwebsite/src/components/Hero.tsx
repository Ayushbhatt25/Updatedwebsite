import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDown, Star } from 'lucide-react';

const typewriterWords = ['EXPERIENCES', 'BRANDS', 'PLATFORMS', 'PRODUCTS'];

/* ─── Avatar IMAGES ──────────────────────────────────────── */
const avatarImages = [
    'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/ins5.jpg',
    'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/ins4.jpg',
    'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/ins3.jpg',
    'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/ins2.jpg',
    'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/ins1.jpg',
];

/* ─── Collage ─────────────────────────────────────────────── */
function HeroCollage({ isLight }: { isLight: boolean }) {
    const accent = isLight ? '#ef4444' : '#c8ff00';
    const accentGlow = isLight ? 'rgba(239,68,68,0.55)' : 'rgba(200,255,0,0.55)';
    const accentRing = isLight ? 'rgba(239,68,68,0.3)' : 'rgba(200,255,0,0.3)';
    const cardBg = isLight ? 'rgba(255,255,255,0.94)' : 'rgba(14,14,14,0.88)';
    const cardBorder = isLight ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.10)';
    const textPrimary = isLight ? '#0a0a0a' : '#f5f0e8';

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>

            {/* ── Ambient glow blob ─────────────────────────── */}
            <div style={{
                position: 'absolute',
                width: 320, height: 320,
                borderRadius: '50%',
                background: isLight
                    ? 'radial-gradient(circle, rgba(239,68,68,0.18) 0%, transparent 70%)'
                    : 'radial-gradient(circle, rgba(200,255,0,0.14) 0%, transparent 70%)',
                top: '20%', left: '20%',
                transform: 'translate(-50%,-50%)',
                pointerEvents: 'none',
                filter: 'blur(40px)',
                zIndex: 0,
            }} />

            {/* ── Arch 1 — left / top (team photo) ─────────── */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                style={{
                    position: 'absolute',
                    left: '2%',
                    top: '2%',
                    width: '52%',
                    aspectRatio: '3/4.2',
                    borderRadius: '50% 50% 16px 16px / 44% 44% 16px 16px',
                    overflow: 'hidden',
                    border: `1.5px solid ${accentRing}`,
                    boxShadow: isLight
                        ? `0 20px 60px rgba(0,0,0,0.22), 0 0 0 4px rgba(239,68,68,0.10)`
                        : `0 20px 60px rgba(0,0,0,0.65), 0 0 0 4px rgba(200,255,0,0.08), 0 0 80px rgba(200,255,0,0.05)`,
                    zIndex: 2,
                }}
            >
                <img
                    src="https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/bn-img1.jpg"
                    alt="Team meeting"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }}
                />
                {/* Gradient polish overlay */}
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 55%, rgba(0,0,0,0.45) 100%)',
                }} />
                {/* Neon edge shimmer */}
                <div style={{
                    position: 'absolute', inset: 0,
                    boxShadow: `inset 0 0 24px ${accentGlow}22`,
                    borderRadius: 'inherit',
                    pointerEvents: 'none',
                }} />
            </motion.div>

            {/* ── Arch 2 — right / bottom (dev photo) ──────── */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                style={{
                    position: 'absolute',
                    right: '2%',
                    bottom: '2%',
                    width: '48%',
                    aspectRatio: '3/4.2',
                    borderRadius: '50% 50% 16px 16px / 44% 44% 16px 16px',
                    overflow: 'hidden',
                    border: `1.5px solid ${accentRing}`,
                    boxShadow: isLight
                        ? `0 20px 60px rgba(0,0,0,0.22), 0 0 0 4px rgba(239,68,68,0.10)`
                        : `0 20px 60px rgba(0,0,0,0.65), 0 0 0 4px rgba(200,255,0,0.08), 0 0 80px rgba(200,255,0,0.05)`,
                    zIndex: 3,
                }}
            >
                <img
                    src="https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/bn-img2.jpg"
                    alt="Developer at work"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 10%' }}
                />
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 55%, rgba(0,0,0,0.45) 100%)',
                }} />
                <div style={{
                    position: 'absolute', inset: 0,
                    boxShadow: `inset 0 0 24px ${accentGlow}22`,
                    borderRadius: 'inherit',
                    pointerEvents: 'none',
                }} />
            </motion.div>

            {/* ── HIGH QUALITY badge ────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.7, ease: 'backOut', delay: 0.75 }}
                style={{
                    position: 'absolute',
                    left: '40%',
                    top: '38%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 10,
                    width: 92,
                    height: 92,
                    borderRadius: '50%',
                    background: `conic-gradient(${accent}, ${isLight ? '#ff6b6b' : '#aaff00'}, ${accent})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 0 0 5px ${isLight ? 'rgba(239,68,68,0.15)' : 'rgba(200,255,0,0.15)'}, 0 8px 40px ${accentGlow}55`,
                }}
            >
                {/* Spinning dashes ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                    style={{
                        position: 'absolute',
                        width: 108, height: 108,
                        borderRadius: '50%',
                        border: `2px dashed ${isLight ? 'rgba(239,68,68,0.5)' : 'rgba(200,255,0,0.5)'}`,
                    }}
                />
                {/* Inner circle */}
                <div style={{
                    width: 74, height: 74,
                    borderRadius: '50%',
                    background: isLight ? '#ef4444' : '#c8ff00',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                    boxShadow: `inset 0 2px 8px rgba(0,0,0,0.2)`,
                }}>
                    <Star style={{ width: 18, height: 18, color: isLight ? '#fff' : '#0a0a0a' }} fill={isLight ? '#fff' : '#0a0a0a'} />
                    <div style={{
                        fontSize: 8.5,
                        fontWeight: 900,
                        color: isLight ? '#fff' : '#0a0a0a',
                        letterSpacing: 0.5,
                        textTransform: 'uppercase',
                        textAlign: 'center',
                        lineHeight: 1.25,
                    }}>High<br />Quality</div>
                </div>
            </motion.div>

            {/* ── Certified experts card ────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    position: 'absolute',
                    right: '4%',
                    top: '4%',
                    zIndex: 10,
                    padding: '12px 16px',
                    borderRadius: 16,
                    background: cardBg,
                    border: `1px solid ${cardBorder}`,
                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',
                    boxShadow: `0 8px 32px rgba(0,0,0,0.25), 0 0 0 1px ${isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)'}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 7,
                }}
            >
                {/* Avatar row */}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    {avatarImages.map((src, i) => (
                        <div
                            key={i}
                            style={{
                                width: 32,
                                height: 32,
                                borderRadius: '50%',
                                backgroundImage: `url(${src})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                border: `2.5px solid ${cardBg}`,
                                marginLeft: i === 0 ? 0 : -10,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                            }}
                        />
                    ))}
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: textPrimary }}>15+ certified experts</div>
                <div style={{ display: 'flex', gap: 2 }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} style={{ width: 11, height: 11, color: accent }} fill={accent} />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

/* ─── Main Hero Component ─────────────────────────────────── */
export default function Hero() {
    const [wordIndex, setWordIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [isLight, setIsLight] = useState(() => {
        if (typeof window !== 'undefined') {
            return document.documentElement.classList.contains('theme-light');
        }
        return false;
    });

    useEffect(() => {
        const root = document.documentElement;
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((m) => {
                if (m.attributeName === 'class') setIsLight(root.classList.contains('theme-light'));
            });
        });
        observer.observe(root, { attributes: true });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const currentWord = typewriterWords[wordIndex];
        const done = displayText === currentWord && !isDeleting;
        const timeout = setTimeout(() => {
            if (!isDeleting) {
                if (displayText.length < currentWord.length) {
                    setDisplayText(currentWord.slice(0, displayText.length + 1));
                } else { setIsDeleting(true); }
            } else {
                if (displayText.length > 0) {
                    setDisplayText(currentWord.slice(0, displayText.length - 1));
                } else {
                    setIsDeleting(false);
                    setWordIndex((p) => (p + 1) % typewriterWords.length);
                }
            }
        }, done ? 1000 : isDeleting ? 60 : 120);
        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, wordIndex]);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const spring = { stiffness: 60, damping: 20 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), spring);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), spring);

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

    return (
        <section
            className="hero-shell relative min-h-screen flex flex-col justify-end pb-16 pt-28 overflow-hidden bg-ink"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Hero bg image (light mode only) */}
            <div className="hero-bg-image absolute inset-0 z-0">
                <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}>
                    <img src="https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/banner-bg-scaled.jpg" alt="" className="w-full h-full object-cover" />
                </motion.div>
                <div className="absolute inset-0 bg-black/65" />
                <div className="absolute bottom-0 left-0 right-0 h-48 bg-linear-to-t from-black/80 to-transparent" />
            </div>

            {/* ── Collage — right 50% ──────────────────────── */}
            <motion.div
                className="absolute right-0 top-0 bottom-0 z-1 pointer-events-none hidden md:block"
                style={{ width: '50%', paddingTop: 72, paddingBottom: 60, paddingRight: 24, paddingLeft: 16 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <HeroCollage isLight={isLight} />
            </motion.div>

            {/* Content — left 50% on desktop */}
            <div className="relative z-10 w-full md:w-1/2 px-6 md:px-12">

                {/* Tagline */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-px bg-accent" />
                    <span className="text-accent text-xs font-bold uppercase tracking-[0.3em]">Web Development Agency</span>
                </motion.div>

                {/* Headline */}
                <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
                    <h1 className="text-[clamp(2rem,5vw,5.5rem)] font-black leading-[0.92] tracking-tight text-cream">
                        {[
                            { text: 'WE BUILD', cls: '' },
                            { text: 'DIGITAL', cls: 'text-accent italic' },
                            { text: displayText, cls: '' },
                            { text: 'THAT SCALE', cls: 'text-cream/30' },
                        ].map((line, i) => (
                            <div key={i} className="overflow-hidden">
                                <motion.span
                                    className={`block ${line.cls} ${i === 2 ? 'min-h-[1.1em]' : ''}`}
                                    initial={{ y: '110%', opacity: 0 }}
                                    animate={{ y: '0%', opacity: 1 }}
                                    transition={{ delay: 0.35 + i * 0.13, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    {line.text}
                                </motion.span>
                            </div>
                        ))}
                    </h1>
                </motion.div>

                {/* Description + Buttons */}
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }} className="mt-10">
                    <p className="text-cream/50 text-base leading-relaxed max-w-sm mb-8">
                        High-performance websites and web applications tailored to your business goals. Stunning design, flawless function.
                    </p>
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                        <motion.a
                            animate={{ backgroundColor: isLight ? '#ef4444' : '#c8ff00' }}
                            whileHover={{ scale: 1.03, backgroundColor: isLight ? '#dc2626' : '#b3e600' }}
                            whileTap={{ scale: 0.97 }}
                            href="#services"
                            className="px-8 py-4 text-ink font-black text-sm uppercase tracking-wider flex items-center gap-2 rounded-sm transition-colors"
                        >
                            Explore Services <ArrowRight className="w-4 h-4" />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.03, borderColor: isLight ? '#ef4444' : '#c8ff00', backgroundColor: isLight ? 'rgba(239,68,68,0.05)' : 'rgba(200,255,0,0.05)' }}
                            whileTap={{ scale: 0.97 }}
                            href="#portfolio"
                            className="px-8 py-4 border border-cream/20 text-cream font-semibold text-sm uppercase tracking-wider transition-colors rounded-sm"
                        >
                            View Work
                        </motion.a>
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1, duration: 0.8 }}
                    className="flex flex-wrap gap-8 mt-12 pt-8"
                    style={{ borderTop: '1px solid rgba(245,240,232,0.10)' }}
                >
                    {[
                        { value: '150+', label: 'Projects' },
                        { value: '98%', label: 'Satisfaction' },
                        { value: '3yrs', label: 'Experience' },
                    ].map((stat, i) => (
                        <div key={i}>
                            <div className="text-xl md:text-3xl font-black text-cream">{stat.value}</div>
                            <div className="text-xs text-cream/40 uppercase tracking-widest mt-1">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-6 md:left-12 flex flex-col items-center gap-2 z-10"
            >
                <span className="text-cream/30 text-xs uppercase tracking-[0.3em] rotate-90 ml-2">Scroll</span>
                <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                    <ArrowDown className="w-4 h-4 text-cream/30" />
                </motion.div>
            </motion.div>
        </section>
    );
}
