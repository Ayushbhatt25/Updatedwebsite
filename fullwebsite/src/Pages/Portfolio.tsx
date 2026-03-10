import '../index.css';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ExternalLink, ArrowRight, Globe, Smartphone, TrendingUp, Layers } from 'lucide-react';

/* ─── Custom Cursor (same as other pages) ─────────────────── */
function CustomCursor() {
    const [isMobile, setIsMobile] = useState(false);
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const [isHover, setIsHover] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.matchMedia('(pointer: coarse)').matches);
        checkMobile();
        window.addEventListener('resize', checkMobile);

        let dotX = 0, dotY = 0, ringX = 0, ringY = 0;
        const moveDot = (e: MouseEvent) => { dotX = e.clientX; dotY = e.clientY; };
        let raf: number;
        const animate = () => {
            ringX += (dotX - ringX) * 0.12;
            ringY += (dotY - ringY) * 0.12;
            if (dotRef.current) { dotRef.current.style.left = dotX + 'px'; dotRef.current.style.top = dotY + 'px'; }
            if (ringRef.current) { ringRef.current.style.left = ringX + 'px'; ringRef.current.style.top = ringY + 'px'; }
            raf = requestAnimationFrame(animate);
        };
        raf = requestAnimationFrame(animate);
        const onMouseover = (e: MouseEvent) => { const t = e.target as HTMLElement; if (t.matches('a, button, [data-cursor-hover]')) setIsHover(true); };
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

/* ─── Project Data ─────────────────────────────────────────── */
const projects = [
    {
        id: 1,
        title: 'Visa Direct',
        category: 'Web Development',
        tag: 'web',
        description: 'Education and immigration consultancy offering study abroad guidance, visa assistance, and global career support.',
        url: 'https://visadirect.lk/',
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=520&fit=crop&crop=center',
        tech: ['WordPress', 'Custom Theme', 'SEO'],
        featured: true,
    },
    {
        id: 2,
        title: 'El Broasteria',
        category: 'Web Development',
        tag: 'web',
        description: 'Crispy broasted chicken and freshly prepared fast food. Burgers, wraps, sandwiches, and flavorful sides — great taste, quick service.',
        url: 'https://elbroasteria.com',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=520&fit=crop&crop=center',
        tech: ['React', 'Tailwind', 'UI/UX'],
        featured: true,
    },
    {
        id: 3,
        title: 'Services Cell Plus',
        category: 'Web Development',
        tag: 'web',
        description: 'Fast, affordable mobile and tablet repair specialists in Montreal — iPhone, Android, iPad screen & battery fixes, water damage repair.',
        url: 'https://servicescellplus.ca',
        image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=520&fit=crop&crop=center',
        tech: ['WordPress', 'WooCommerce', 'SEO'],
        featured: false,
    },
    {
        id: 4,
        title: 'Digital Store Platform',
        category: 'E-Commerce',
        tag: 'ecommerce',
        description: 'Full-featured e-commerce platform with product management, secure payments, and real-time inventory tracking.',
        url: '#',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=520&fit=crop&crop=center',
        tech: ['Next.js', 'Stripe', 'PostgreSQL'],
        featured: false,
    },
    {
        id: 5,
        title: 'HealthTrack App',
        category: 'App Development',
        tag: 'app',
        description: 'A wellness application for tracking fitness goals, nutrition, and mental health with personalized AI-driven insights.',
        url: '#',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=520&fit=crop&crop=center',
        tech: ['React Native', 'Node.js', 'Firebase'],
        featured: true,
    },
    {
        id: 6,
        title: 'Fashion Brand Launch',
        category: 'Digital Marketing',
        tag: 'marketing',
        description: 'End-to-end digital brand launch driving 400% growth in Instagram followers and 3x increase in online conversions.',
        url: '#',
        image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=520&fit=crop&crop=center',
        tech: ['Social Media', 'Google Ads', 'SEO'],
        featured: false,
    },
    {
        id: 7,
        title: 'EduLearn Portal',
        category: 'Web Development',
        tag: 'web',
        description: 'Comprehensive online learning management system with video courses, live sessions, quizzes, and certification.',
        url: '#',
        image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=520&fit=crop&crop=center',
        tech: ['React', 'Node.js', 'AWS'],
        featured: false,
    },
    {
        id: 8,
        title: 'RideGo Transport',
        category: 'App Development',
        tag: 'app',
        description: 'On-demand ride-sharing application with real-time GPS tracking, dynamic pricing, and seamless driver-rider matching.',
        url: '#',
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=520&fit=crop&crop=center',
        tech: ['Flutter', 'Go', 'MongoDB'],
        featured: true,
    },
];

const filterTabs = [
    { label: 'All Projects', value: 'all', icon: <Layers className="w-4 h-4" /> },
    { label: 'Web Dev', value: 'web', icon: <Globe className="w-4 h-4" /> },
    { label: 'App Dev', value: 'app', icon: <Smartphone className="w-4 h-4" /> },
    { label: 'E-Commerce', value: 'ecommerce', icon: <ExternalLink className="w-4 h-4" /> },
    { label: 'Marketing', value: 'marketing', icon: <TrendingUp className="w-4 h-4" /> },
];

const stats = [
    { value: '150+', label: 'Projects Delivered' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '40+', label: 'Industries Served' },
    { value: '3yrs+', label: 'Of Excellence' },
];

/* ─── Project Card ─────────────────────────────────────────── */
function ProjectCard({ project, isLight, accentColor }: {
    project: typeof projects[0];
    isLight: boolean;
    accentColor: string;
}) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            className="group relative rounded-2xl overflow-hidden flex flex-col"
            style={{
                background: isLight ? 'rgba(255,255,255,0.95)' : 'rgba(18,18,18,0.9)',
                border: `1px solid ${hovered ? accentColor + '55' : (isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.06)')}`,
                boxShadow: hovered
                    ? `0 24px 64px ${isLight ? 'rgba(0,0,0,0.14)' : 'rgba(0,0,0,0.55)'}, 0 0 0 1px ${accentColor}33`
                    : `0 4px 20px ${isLight ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.3)'}`,
                transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
                transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
            }}
        >
            {/* Image */}
            <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    style={{ transform: hovered ? 'scale(1.08)' : 'scale(1)' }}
                />
                {/* Overlay on hover */}
                <div
                    className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
                    style={{
                        background: isLight ? 'rgba(15,23,42,0.75)' : 'rgba(0,0,0,0.75)',
                        opacity: hovered ? 1 : 0,
                    }}
                >
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-transform hover:scale-105"
                        style={{ background: accentColor, color: isLight ? '#fff' : '#0a0a0a' }}
                    >
                        Visit Site <ExternalLink className="w-4 h-4" />
                    </a>
                </div>
                {/* Featured badge */}
                {project.featured && (
                    <div
                        className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest"
                        style={{ background: accentColor, color: isLight ? '#fff' : '#0a0a0a' }}
                    >
                        Featured
                    </div>
                )}
                {/* Category tag */}
                <div
                    className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm"
                    style={{
                        background: isLight ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.65)',
                        color: isLight ? '#0f172a' : '#f5f0e8',
                        border: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
                    }}
                >
                    {project.category}
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <h3
                    className="text-lg font-black mb-2 transition-colors duration-300"
                    style={{ color: hovered ? accentColor : (isLight ? '#0f172a' : '#f5f0e8') }}
                >
                    {project.title}
                </h3>
                <p
                    className="text-sm leading-relaxed mb-4 flex-1"
                    style={{ color: isLight ? 'rgba(15,23,42,0.65)' : 'rgba(245,240,232,0.6)' }}
                >
                    {project.description}
                </p>
                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                        <span
                            key={t}
                            className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider"
                            style={{
                                background: isLight ? `${accentColor}12` : `${accentColor}15`,
                                color: accentColor,
                                border: `1px solid ${accentColor}25`,
                            }}
                        >
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

/* ─── Animated Counter ─────────────────────────────────────── */
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;
        let start = 0;
        const duration = 1800;
        const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [started, target]);

    return <div ref={ref}>{count}{suffix}</div>;
}

/* ─── Main Portfolio Page ─────────────────────────────────── */
export default function PortfolioPage() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [isLight, setIsLight] = useState(() => {
        if (typeof window !== 'undefined') return document.documentElement.classList.contains('theme-light');
        return false;
    });

    useEffect(() => {
        const root = document.documentElement;
        const observer = new MutationObserver(() => setIsLight(root.classList.contains('theme-light')));
        observer.observe(root, { attributes: true });
        return () => observer.disconnect();
    }, []);

    const accentColor = isLight ? '#ef4444' : '#c8ff00';
    const textPrimary = isLight ? '#0f172a' : '#f5f0e8';
    const textSecondary = isLight ? 'rgba(15,23,42,0.6)' : 'rgba(245,240,232,0.55)';
    const bgPage = isLight ? '#f8fafc' : '#000000';
    const bgSection = isLight ? '#ffffff' : '#080808';

    const filtered = activeFilter === 'all'
        ? projects
        : projects.filter((p) => p.tag === activeFilter);

    return (
        <div
            id="app-shell"
            className="min-h-screen text-cream transition-colors duration-300"
            style={{ background: bgPage, color: textPrimary }}
        >
            <div className="relative z-10 w-full overflow-hidden">
                <CustomCursor />
                <Navbar />

                {/* ── Hero Section ───────────────────────────────────── */}
                <section
                    className="relative w-full flex items-center justify-center overflow-hidden"
                    style={{ minHeight: '72vh', paddingTop: 120, paddingBottom: 40 }}
                >
                    {/* Background */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&h=800&fit=crop&crop=center"
                            alt="Web Development"
                            className="w-full h-full object-cover"
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                background: isLight
                                    ? 'linear-gradient(135deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.75) 100%)'
                                    : 'linear-gradient(135deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.82) 100%)',
                            }}
                        />
                        {/* Accent glow */}
                        <div
                            className="absolute rounded-full blur-[120px] pointer-events-none"
                            style={{
                                width: 600, height: 600,
                                background: isLight ? 'rgba(239,68,68,0.18)' : 'rgba(200,255,0,0.10)',
                                top: '50%', left: '50%',
                                transform: 'translate(-50%, -50%)',
                            }}
                        />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xs font-bold tracking-[0.3em] uppercase mb-5"
                            style={{ color: accentColor }}
                        >
                            ✶ Our Work
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="text-5xl md:text-7xl font-black leading-[0.92] tracking-tight text-white mb-6"
                        >
                            Crafting Digital
                            <br />
                            <span style={{ color: accentColor }}>Experiences</span>
                            <br />
                            That Convert
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="text-base md:text-lg text-white/70 max-w-xl mx-auto mb-10 leading-relaxed"
                        >
                            A curated showcase of our best projects — from sleek websites to powerful apps — built with precision and purpose.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.75 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Link
                                to="/contact"
                                className="px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wider transition-all hover:scale-105 active:scale-95"
                                style={{ background: accentColor, color: isLight ? '#fff' : '#0a0a0a' }}
                            >
                                Start Your Project
                            </Link>
                            <a
                                href="#portfolio-grid"
                                className="px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wider border transition-all hover:scale-105"
                                style={{ border: '1px solid rgba(255,255,255,0.3)', color: '#fff' }}
                            >
                                View Work ↓
                            </a>
                        </motion.div>
                    </div>

                    {/* Scroll indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
                    >
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-6 h-10 border-2 rounded-full flex items-start justify-center pt-1.5 mx-auto"
                            style={{ borderColor: 'rgba(255,255,255,0.3)' }}
                        >
                            <div className="w-1 h-2 rounded-full" style={{ background: accentColor }} />
                        </motion.div>
                    </motion.div>
                </section>

                {/* ── Stats Strip ─────────────────────────────────────── */}
                <section style={{ background: accentColor }}>
                    <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                            >
                                <div
                                    className="text-3xl md:text-4xl font-black"
                                    style={{ color: isLight ? '#fff' : '#0a0a0a' }}
                                >
                                    {stat.value}
                                </div>
                                <div
                                    className="text-xs font-bold uppercase tracking-widest mt-1"
                                    style={{ color: isLight ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.6)' }}
                                >
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ── Portfolio Grid ──────────────────────────────────── */}
                <section
                    id="portfolio-grid"
                    className="pt-10 pb-24 px-6"
                    style={{ background: bgSection }}
                >
                    <div className="max-w-7xl mx-auto">
                        {/* Section header */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-center mb-14"
                        >
                            <p className="text-xs font-bold tracking-[0.28em] uppercase mb-4" style={{ color: accentColor }}>
                                ✶ Client Websites
                            </p>
                            <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ color: textPrimary }}>
                                Our Recent Work
                            </h2>
                            <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: textSecondary }}>
                                Each project is a story of collaboration, creativity, and code — built to achieve real results.
                            </p>
                        </motion.div>

                        {/* Filter Tabs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="flex flex-wrap justify-center gap-3 mb-12"
                        >
                            {filterTabs.map((tab) => {
                                const active = activeFilter === tab.value;
                                return (
                                    <button
                                        key={tab.value}
                                        onClick={() => setActiveFilter(tab.value)}
                                        className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 cursor-pointer"
                                        style={{
                                            background: active ? accentColor : (isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)'),
                                            color: active ? (isLight ? '#fff' : '#0a0a0a') : textSecondary,
                                            border: `1px solid ${active ? accentColor : (isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)')}`,
                                            transform: active ? 'translateY(-2px)' : 'none',
                                            boxShadow: active ? `0 8px 24px ${accentColor}40` : 'none',
                                        }}
                                    >
                                        {tab.icon}
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </motion.div>

                        {/* Grid */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeFilter}
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                            >
                                {filtered.map((project) => (
                                    <ProjectCard
                                        key={project.id}
                                        project={project}
                                        isLight={isLight}
                                        accentColor={accentColor}
                                    />
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </section>

                {/* ── Growth Stats Section ────────────────────────────── */}
                {/* ── Growth Stats Section (New Screenshot Design) ────────────────────────────── */}
                <section
                    className="py-24 px-6 relative overflow-hidden"
                    style={{ background: bgSection }}
                >
                    <div className="max-w-6xl mx-auto relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                            {/* Left Side — Overlapping Images & Info */}
                            <div className="flex flex-col relative h-[650px] lg:h-auto">
                                {/* The two overlapping images container */}
                                <div className="relative w-full h-[500px]">

                                    {/* Small Image (Front, Left) */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -30, y: 30 }}
                                        whileInView={{ opacity: 1, x: 0, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6 }}
                                        className="relative z-20 w-[240px] h-[300px] sm:w-[280px] sm:h-[350px] overflow-hidden bg-white mt-10"
                                        style={{
                                            borderTopLeftRadius: '60px',
                                            borderBottomRightRadius: '60px',
                                            borderTopRightRadius: '4px',
                                            borderBottomLeftRadius: '4px',
                                            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                                        }}
                                    >
                                        <img
                                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=800&fit=crop&crop=face"
                                            alt="Smiling Woman"
                                            className="w-full h-full object-cover"
                                        />
                                    </motion.div>

                                    {/* Large Image (Back, Right) */}
                                    <motion.div
                                        initial={{ opacity: 0, x: 30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: 0.2 }}
                                        className="absolute top-0 right-0 sm:right-10 z-10 w-[260px] h-[380px] sm:w-[320px] sm:h-[480px] overflow-hidden"
                                        style={{
                                            borderTopLeftRadius: '60px',
                                            borderBottomRightRadius: '60px',
                                            borderTopRightRadius: '4px',
                                            borderBottomLeftRadius: '4px',
                                            boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
                                        }}
                                    >
                                        <img
                                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=1200&fit=crop&crop=face"
                                            alt="Smiling Man in Suit"
                                            className="w-full h-full object-cover"
                                        />
                                        {/* Little decorator dot on top left */}
                                        <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-gray-300 z-30" />
                                    </motion.div>
                                </div>

                                {/* Text content below the images */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.4 }}
                                    className="max-w-[280px] mt-6 relative z-30"
                                >
                                    <p className="text-sm leading-relaxed mb-6 font-medium" style={{ color: textSecondary }}>
                                        We help businesses transform ideas into impactful digital experiences. Our focus is on clean design, strong functionality, and measurable results that support long-term growth.
                                    </p>
                                    <Link
                                        to="/contact"
                                        className="inline-block px-8 py-3.5 rounded bg-[#b24bf3] text-white font-bold text-xs tracking-widest uppercase hover:bg-[#9d3ee1] transition-colors"
                                        style={{ boxShadow: '0 8px 24px rgba(178,75,243,0.4)' }}
                                    >
                                        Contact Us
                                    </Link>
                                </motion.div>
                            </div>

                            {/* Right Side — Title & Circular Stats */}
                            <div className="flex flex-col justify-center">
                                <motion.h2
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="text-4xl md:text-5xl lg:text-[54px] font-black leading-[1.1] mb-12 tracking-tight"
                                    style={{ color: textPrimary }}
                                >
                                    Driving Growth<br />
                                    Through Digital<br />
                                    Solutions
                                </motion.h2>

                                <div className="flex flex-col gap-8">
                                    {[
                                        { label: 'CLIENT SATISFACTION', sub: '( Trusted Partnerships )', value: 98 },
                                        { label: 'OPTIMIZED SPEED', sub: '( Fast & Reliable )', value: 90 },
                                        { label: 'DESIGN QUALITY', sub: '( Modern & Professional )', value: 95 },
                                        { label: 'PROJECT SUCCESS RATE', sub: '( On - Time Delivery )', value: 92 },
                                    ].map((item, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: 30 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                                            className="flex items-center gap-6"
                                        >
                                            {/* Circular Progress SVG */}
                                            <div className="relative w-16 h-16 flex-shrink-0">
                                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                                    {/* Background Ring */}
                                                    <circle
                                                        cx="50" cy="50" r="40"
                                                        fill="transparent"
                                                        stroke={isLight ? '#f3e8ff' : '#2d1b4e'}
                                                        strokeWidth="8"
                                                    />
                                                    {/* Progress Ring */}
                                                    <motion.circle
                                                        cx="50" cy="50" r="40"
                                                        fill="transparent"
                                                        stroke="#b24bf3"
                                                        strokeWidth="8"
                                                        strokeLinecap="round"
                                                        strokeDasharray="251.2"
                                                        initial={{ strokeDashoffset: 251.2 }}
                                                        whileInView={{ strokeDashoffset: 251.2 - (251.2 * item.value) / 100 }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 1.5, delay: 0.4 + i * 0.1, ease: 'easeOut' }}
                                                    />
                                                </svg>
                                                {/* Text inside circle */}
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <span className="text-[14px] font-black" style={{ color: textPrimary }}>
                                                        <AnimatedCounter target={item.value} suffix="%" />
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Label Text */}
                                            <div>
                                                <h4 className="text-base font-black tracking-wide mb-1 uppercase" style={{ color: textPrimary }}>
                                                    {item.label}
                                                </h4>
                                                <p className="text-xs font-semibold" style={{ color: textSecondary }}>
                                                    {item.sub}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ── Testimonials Strip ──────────────────────────────── */}
                <section className="py-16 px-6" style={{ background: bgSection }}>
                    <div className="max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <p className="text-xs font-bold tracking-[0.28em] uppercase mb-3" style={{ color: accentColor }}>✶ What Clients Say</p>
                            <h2 className="text-3xl md:text-4xl font-black" style={{ color: textPrimary }}>Trusted by Businesses Worldwide</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    quote: "CodexConquer transformed our online presence completely. Our conversions jumped 3x within the first month!",
                                    name: "Ahmed Raza", role: "CEO, Visa Direct", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
                                },
                                {
                                    quote: "The team delivered a stunning website that perfectly captured our brand essence. Highly recommend!",
                                    name: "Maria Rodriguez", role: "Owner, El Broasteria", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face"
                                },
                                {
                                    quote: "Professional, fast, and affordable. They built exactly what we needed and more. Exceptional service!",
                                    name: "James Martin", role: "Manager, Services Cell Plus", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop&crop=face"
                                },
                            ].map((t, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15 }}
                                    className="rounded-2xl p-6"
                                    style={{
                                        background: isLight ? 'rgba(255,255,255,0.95)' : 'rgba(20,20,20,0.9)',
                                        border: `1px solid ${isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.06)'}`,
                                        boxShadow: isLight ? '0 4px 20px rgba(0,0,0,0.06)' : '0 4px 20px rgba(0,0,0,0.3)',
                                    }}
                                >
                                    {/* Stars */}
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(5)].map((_, s) => (
                                            <span key={s} className="text-base" style={{ color: accentColor }}>★</span>
                                        ))}
                                    </div>
                                    <p className="text-sm leading-relaxed mb-5 italic" style={{ color: textSecondary }}>
                                        "{t.quote}"
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" style={{ border: `2px solid ${accentColor}` }} />
                                        <div>
                                            <div className="text-sm font-bold" style={{ color: textPrimary }}>{t.name}</div>
                                            <div className="text-xs" style={{ color: textSecondary }}>{t.role}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CTA Banner ──────────────────────────────────────── */}
                <section className="py-24 px-6 relative overflow-hidden" style={{ background: bgPage }}>
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: isLight
                                ? 'radial-gradient(circle at 30% 50%, rgba(239,68,68,0.12), transparent 60%), radial-gradient(circle at 70% 50%, rgba(59,130,246,0.1), transparent 60%)'
                                : 'radial-gradient(circle at 30% 50%, rgba(200,255,0,0.08), transparent 60%), radial-gradient(circle at 70% 50%, rgba(0,150,255,0.06), transparent 60%)',
                        }}
                    />
                    <div className="max-w-3xl mx-auto text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <p className="text-xs font-bold tracking-[0.28em] uppercase mb-4" style={{ color: accentColor }}>
                                ✶ Start Your Journey
                            </p>
                            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6" style={{ color: textPrimary }}>
                                Ready to Build Something
                                <br />
                                <span style={{ color: accentColor }}>Amazing?</span>
                            </h2>
                            <p className="text-base mb-10 max-w-xl mx-auto leading-relaxed" style={{ color: textSecondary }}>
                                Let's turn your vision into a digital reality. Our team is ready to craft a project that drives real growth.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link
                                    to="/contact"
                                    className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider transition-all hover:scale-105 active:scale-95"
                                    style={{ background: accentColor, color: isLight ? '#fff' : '#0a0a0a', boxShadow: `0 8px 32px ${accentColor}50` }}
                                >
                                    Let's Talk <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    to="/"
                                    className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider transition-all hover:scale-105 border"
                                    style={{
                                        border: `1px solid ${isLight ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.15)'}`,
                                        color: textPrimary,
                                    }}
                                >
                                    View Services
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <Footer />
            </div>
        </div>
    );
}
