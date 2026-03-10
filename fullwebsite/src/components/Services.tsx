import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, ShoppingCart, AppWindow, Palette, TrendingUp, ArrowUpRight } from 'lucide-react';

const services = [
    { num: '01', title: 'Custom Website Development', desc: 'Bespoke websites built from scratch to match your unique brand identity and goals.', icon: Code2, link: '#', iconColor: '#3b82f6' }, // Blue
    { num: '02', title: 'E-commerce Development', desc: 'High-converting online stores engineered for maximum performance and sales.', icon: ShoppingCart, link: '#', iconColor: '#ec4899' }, // Pink
    { num: '03', title: 'Web App Development', desc: 'Complex, scalable web applications solving real business problems.', icon: AppWindow, link: '#', iconColor: '#f59e0b' }, // Orange
    { num: '04', title: 'UI/UX Design', desc: 'Intuitive, stunning interfaces that keep users engaged and delighted.', icon: Palette, link: '#', iconColor: '#10b981' }, // Green
    { num: '05', title: 'Website Optimization', desc: 'Lightning-fast load times and perfect technical SEO for your existing site.', icon: TrendingUp, link: '#', iconColor: '#8b5cf6' }, // Purple
];

export default function Services() {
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

    // Theme Variables for Section Background and Header (adapts to light/dark)
    const accentColor = isLight ? '#ef4444' : '#c8ff00';
    const bgClass = isLight ? 'bg-white' : 'bg-black';
    const textClass = isLight ? 'text-ink' : 'text-cream';
    const textMutedClass = isLight ? 'text-ink/60' : 'text-cream/60';
    const borderClass = isLight ? 'border-ink/10' : 'border-cream/10';
    const gradientTextClass = isLight ? 'from-ink to-ink/50' : 'from-cream to-cream/50';

    // Theme Variables for Cards (Navy in Light, Ink in Dark)
    const cardBgClass = isLight ? 'bg-[#0a192f] hover:bg-[#0f2342] shadow-xl' : 'bg-inkMid/20 hover:bg-inkMid/40 shadow-none hover:shadow-2xl';
    const cardBorderClass = isLight ? 'border-[#f5f0e8]/10 hover:border-[#f5f0e8]/20' : 'border-cream/5 hover:border-cream/15';
    const cardTextClass = isLight ? 'text-[#f5f0e8]' : 'text-cream';
    const cardTextMutedClass = isLight ? 'text-[#f5f0e8]/70' : 'text-cream/60';

    // Icon block styles inside Cards
    const iconBorderClass = isLight ? 'border-[#f5f0e8]/10' : 'border-cream/10';
    const iconBgClass = isLight ? 'bg-[#0f2342]' : 'bg-inkMid/80';

    // Tag buttons inside Cards
    const tagBorderClass = isLight ? 'border-[#f5f0e8]/10' : 'border-cream/10';
    const tagBgClass = isLight ? 'bg-[#0f2342]' : 'bg-inkMid/30';
    const tagTextClass = isLight ? 'text-[#f5f0e8]/80' : 'text-cream/70';

    // Link block inside Cards
    const linkBorderClass = isLight ? 'border-[#f5f0e8]/10' : 'border-cream/10';
    const linkBgClass = isLight ? 'bg-[#0f2342]' : 'bg-inkMid/30';
    const linkTextClass = isLight ? 'text-[#f5f0e8] hover:text-[#0a192f] group-hover/link:text-[#0a192f]' : 'text-cream/80 hover:text-ink group-hover/link:text-ink';
    const linkBorderBottomClass = isLight ? 'border-[#f5f0e8]/10' : 'border-cream/5 group-hover:border-cream/10';

    return (
        <section id="app-services" className={`py-20 ${bgClass} relative overflow-hidden transition-colors duration-300`}>

            {/* Header Container */}
            <div className="w-full px-6 md:px-12 relative z-10">
                <div className={`flex flex-col gap-8 mb-16 pb-8 border-b ${borderClass} transition-colors duration-300`}>
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-8 h-[2px]" style={{ backgroundColor: accentColor, transition: 'background-color 300ms' }} />
                            <p className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: accentColor, transition: 'color 300ms' }}>— Capabilities</p>
                        </div>
                        <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black ${textClass} leading-[1.1] tracking-tight transition-colors duration-300`}>
                            Custom Website Design &<br />
                            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${gradientTextClass} transition-colors duration-300`}>Development Services</span>
                        </h2>
                    </div>
                    <p className={`${textMutedClass} max-w-xl text-left text-sm md:text-lg leading-relaxed transition-colors duration-300`}>
                        We offer end-to-end website development services for businesses, from concept to launch and beyond.
                    </p>
                </div>
            </div>

            {/* Services Scrolling Track (Full width) */}
            <div className="w-full relative overflow-hidden group/track pb-4">
                <div className="flex w-max gap-6 animate-[marqueeScroll_35s_linear_infinite] hover:[animation-play-state:paused]">
                    {[...services, ...services, ...services].map((service, i) => (
                        <div
                            key={i}
                            className={`w-[320px] md:w-[400px] shrink-0 group relative flex flex-col justify-between p-8 md:p-10 rounded-[2rem] border ${cardBorderClass} ${cardBgClass} transition-all duration-500 overflow-hidden min-h-[380px]`}
                        >
                            {/* Animated Hover Background Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-700 ease-in-out pointer-events-none" style={{ backgroundImage: `linear-gradient(to bottom right, transparent, ${accentColor})` }} />

                            {/* Top: Icon + Number */}
                            <div className="flex items-start justify-between z-10 w-full mb-10">
                                <div className="relative shrink-0">
                                    {/* Icon Glow */}
                                    <div className="absolute inset-0 rounded-2xl blur-md opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{ backgroundColor: accentColor }} />
                                    {/* Icon Box */}
                                    <div className={`relative w-16 h-16 rounded-2xl border ${iconBorderClass} ${iconBgClass} flex items-center justify-center shadow-lg transition-all duration-500 group-hover:-translate-y-1`}>
                                        <service.icon className={`w-8 h-8 transition-colors duration-300`} style={{ color: service.iconColor }} />
                                    </div>
                                </div>
                            </div>

                            {/* Middle: Title & Description */}
                            <div className="flex-1 z-10 mb-8">
                                <h3 className={`text-2xl font-black ${cardTextClass} mb-4 group-hover:-translate-y-1 transition-transform duration-300`}>
                                    {service.title}
                                </h3>
                                <p className={`text-base leading-relaxed ${cardTextMutedClass} transition-colors duration-300`}>
                                    {service.desc}
                                </p>
                            </div>

                            {/* Bottom: Tags & Arrow */}
                            <div className={`flex items-center justify-between z-10 mt-auto pt-6 border-t ${linkBorderBottomClass} transition-colors duration-500`}>
                                <div className="flex items-center gap-2">
                                    <span className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border ${tagBorderClass} ${tagBgClass} ${tagTextClass} transition-colors duration-300`}>Creative</span>
                                    <span className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border ${tagBorderClass} ${tagBgClass} ${tagTextClass} transition-colors duration-300`}>Strategy</span>
                                </div>
                                <motion.a
                                    whileHover={{
                                        backgroundColor: accentColor,
                                        borderColor: accentColor,
                                    }}
                                    href={service.link}
                                    className={`w-12 h-12 rounded-full border ${linkBorderClass} ${linkBgClass} flex items-center justify-center transition-all duration-500 shadow-sm group/link`}
                                >
                                    <ArrowUpRight className={`w-6 h-6 ${linkTextClass} transition-all duration-300 group-hover/link:rotate-45`} />
                                </motion.a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
