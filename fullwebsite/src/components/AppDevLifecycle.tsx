import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Lightbulb, LayoutTemplate, Code2, Palette, CheckCircle, UploadCloud, Settings } from 'lucide-react';

const lifecycleSteps = [
    {
        title: 'Discovery & Consultation',
        desc: 'We analyze your business goals, target audience, and competitors to define the project scope and strategy.',
        icon: Lightbulb,
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'Wireframing & Prototyping',
        desc: 'Create interactive blueprints to visualize the app structure and validate user flows before development.',
        icon: LayoutTemplate,
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'Agile App Development',
        desc: 'Our expert developers bring your vision to life using the latest technologies and agile methodology.',
        icon: Code2,
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'UI/UX Design',
        desc: 'Craft pixel-perfect, user-centered designs that align with your brand and enhance user engagement.',
        icon: Palette,
        image: 'https://images.unsplash.com/photo-1561736778-92e52a7769ef?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'QA & Testing',
        desc: 'Rigorous testing across multiple devices ensures your app performs flawlessly in all scenarios.',
        icon: CheckCircle,
        image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'Deployment',
        desc: 'We handle the complete submission process to both Apple App Store and Google Play Store.',
        icon: UploadCloud,
        image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'Post-Launch Support',
        desc: 'Continuous monitoring, updates, and scaling to keep your app competitive and performing optimally.',
        icon: Settings,
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000'
    }
];

export default function AppDevLifecycle() {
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

    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start center', 'end center']
    });
    const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    const bgClass = isLight ? 'bg-white' : 'bg-[#0a0a0a]';
    const textClass = isLight ? 'text-[#0a192f]' : 'text-white';
    const textMutedClass = isLight ? 'text-[#0a192f]/60' : 'text-white/60';
    const borderClass = isLight ? 'border-[#0a192f]/10' : 'border-white/10';
    const accentClass = isLight ? 'text-[#1e3a8a]' : 'text-[#c8ff00]';
    const accentBg = isLight ? 'bg-[#1e3a8a]' : 'bg-[#c8ff00]';

    return (
        <section className={`py-24 relative overflow-hidden ${bgClass} transition-colors duration-300`}>
            {/* Ambient Background Blur */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[600px] ${isLight ? 'bg-[#1e3a8a]/5' : 'bg-[#c8ff00]/5'} rounded-full blur-[150px] pointer-events-none`} />

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Header */}
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col items-center gap-4 mb-6"
                    >
                        <span className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] rounded-full border ${borderClass} ${accentClass} bg-white/5 backdrop-blur-sm`}>
                            Why choose us
                        </span>
                        <h2 className={`text-3xl md:text-5xl lg:text-6xl font-black ${textClass} leading-tight tracking-tight`}>
                            Our Proven Mobile App<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-300">Development Lifecycle</span>
                        </h2>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className={`${textMutedClass} text-base md:text-lg leading-relaxed max-w-2xl mx-auto`}
                    >
                        Our structured app development lifecycle ensures transparency, quality, and timely delivery.
                    </motion.p>
                </div>

                {/* Timeline Layout */}
                <div ref={containerRef} className="relative max-w-5xl mx-auto">
                    {/* Vertical Line Background */}
                    <div className={`absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 ${isLight ? 'bg-[#0a192f]/10' : 'bg-white/10'} -translate-x-1/2 pointer-events-none rounded-full`} />

                    {/* Vertical Animated Line */}
                    <motion.div
                        style={{ height: lineHeight }}
                        className={`absolute left-[28px] md:left-1/2 top-0 w-1 rounded-full ${isLight ? 'bg-[#1e3a8a] shadow-[0_0_15px_rgba(30,58,138,0.6)]' : 'bg-[#c8ff00] shadow-[0_0_15px_rgba(200,255,0,0.6)]'} -translate-x-1/2 pointer-events-none z-0`}
                    />

                    <div className="flex flex-col gap-12 md:gap-24 relative z-10">
                        {lifecycleSteps.map((step, i) => {
                            const isEven = i % 2 === 0;

                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                    className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 w-full group`}
                                >
                                    {/* Timeline Node */}
                                    <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                                        <div className={`w-14 h-14 rounded-full border-4 ${isLight ? 'border-white bg-white' : 'border-[#0a0a0a] bg-inkMid'} flex items-center justify-center shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:border-transparent relative`}>
                                            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-transparent to-black/10" style={{ background: accentBg }} />
                                            <div className={`absolute inset-[-4px] rounded-full border ${borderClass} opacity-100 group-hover:opacity-0 transition-opacity duration-500`} />
                                            <step.icon className={`w-6 h-6 z-10 ${textMutedClass} group-hover:text-white transition-colors duration-500`} />
                                        </div>
                                    </div>

                                    {/* Content Card */}
                                    <div className={`w-full md:w-[calc(50%-3rem)] pl-20 md:pl-0 ${isEven ? 'md:pr-10 md:text-right' : 'md:pl-10 md:text-left'}`}>
                                        <div className={`p-5 md:p-8 rounded-[2rem] border transition-all duration-500 cursor-default group/card overflow-hidden
                                            ${isLight ? 'border-[#0a192f]/5 bg-white/50 hover:bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10'}`}
                                        >
                                            {/* Image section thematic */}
                                            <div className={`relative w-full h-48 md:h-56 mb-6 rounded-2xl overflow-hidden border transition-colors duration-500 ${isLight ? 'border-[#0a192f]/5' : 'border-white/5'}`}>
                                                <div className={`absolute inset-0 z-10 mix-blend-overlay pointer-events-none transition-colors duration-500`}
                                                    style={{ background: isLight ? 'linear-gradient(to top right, rgba(255,255,255,0.8), transparent, rgba(30,58,138,0.3))' : 'linear-gradient(to top right, rgba(10,10,10,0.8), transparent, rgba(200,255,0,0.15))' }} />
                                                <div className={`absolute inset-0 z-10 pointer-events-none transition-colors duration-500 ${isLight ? 'bg-white/10' : 'bg-black/40'}`} />
                                                <img
                                                    src={step.image}
                                                    alt={step.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                    loading="lazy"
                                                />
                                            </div>

                                            <div className={`flex flex-col gap-3 ${isEven ? 'md:items-end' : 'md:items-start'} relative z-20`}>
                                                <div className={`flex items-center gap-4 ${isEven ? 'flex-row-reverse' : 'flex-row'}`}>
                                                    <span className={`text-4xl md:text-5xl font-black opacity-10 font-mono tracking-tighter leading-none ${textClass} group-hover:${accentClass} transition-colors duration-500`}>
                                                        0{i + 1}
                                                    </span>
                                                    <h3 className={`text-xl md:text-2xl font-bold ${textClass} leading-tight`}>
                                                        {step.title}
                                                    </h3>
                                                </div>
                                                <p className={`${textMutedClass} text-sm md:text-base leading-relaxed`}>
                                                    {step.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
