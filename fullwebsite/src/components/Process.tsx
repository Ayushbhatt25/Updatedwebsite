import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Paintbrush, Code2, Rocket } from 'lucide-react';

const steps = [
    {
        num: '01',
        title: 'Discovery',
        desc: 'Deep-dive into your business goals, target audience, and competitive landscape to find your edge.',
        icon: Search,
        color: '#3b82f6', // Blue
        glow: 'rgba(59, 130, 246, 0.5)',
    },
    {
        num: '02',
        title: 'Planning',
        desc: 'A detailed project roadmap and technical blueprint, ensuring every milestone is crystal clear.',
        icon: FileText,
        color: '#a855f7', // Purple
        glow: 'rgba(168, 85, 247, 0.5)',
    },
    {
        num: '03',
        title: 'Design Phase',
        desc: 'High-fidelity wireframes and stunning visual designs refined through iterative feedback.',
        icon: Paintbrush,
        color: '#ec4899', // Pink
        glow: 'rgba(236, 72, 153, 0.5)',
    },
    {
        num: '04',
        title: 'Development',
        desc: 'Clean, scalable, and secure code engineered by our expert team using modern tech stacks.',
        icon: Code2,
        color: '#10b981', // Emerald
        glow: 'rgba(16, 185, 129, 0.5)',
    },
    {
        num: '05',
        title: 'Launch',
        desc: 'Thorough QA testing and smooth zero-downtime deployment. We ensure a flawless launch.',
        icon: Rocket,
        color: '#f59e0b', // Amber
        glow: 'rgba(245, 158, 11, 0.5)',
    },
];

export default function Process() {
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

    const accentColor = isLight ? '#ef4444' : '#c8ff00';
    const bgClass = isLight ? 'bg-white' : 'bg-black';
    const textClass = isLight ? 'text-ink' : 'text-cream';
    const textMutedClass = isLight ? 'text-ink/60' : 'text-cream/60';

    return (
        <section id="process" className={`py-28 ${bgClass} transition-colors duration-500 relative overflow-hidden`}>
            {/* Ambient Background Glows */}
            <div className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 pointer-events-none transition-colors duration-500`}
                style={{ backgroundColor: isLight ? '#ef4444' : '#c8ff00' }} />

            <div className="w-full px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">

                    {/* Left Column: Vertical Timeline */}
                    <div className="relative">
                        <div className="mb-16">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="w-8 h-[2px]" style={{ backgroundColor: accentColor }} />
                                <p className="text-xs font-bold uppercase tracking-[0.4em]" style={{ color: accentColor }}>— Strategy</p>
                            </div>
                            <h2 className={`text-4xl md:text-5xl font-black ${textClass} leading-tight mb-4`}>
                                Our Full-Stack <span className="italic" style={{ color: accentColor }}>Website Development</span> Process
                            </h2>
                            <p className={`${textMutedClass} text-lg md:text-xl max-w-xl`}>
                                We follow a structured website development lifecycle to ensure your project's success.
                            </p>
                        </div>

                        <div className="space-y-4 relative">
                            {/* Vertical Line removed */}

                            {steps.map((step, i) => {
                                const Icon = step.icon;
                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: i * 0.1 }}
                                        className="group relative flex items-start gap-8 p-6 rounded-[2.5rem] border border-transparent hover:border-accent/10 transition-all duration-500"
                                        data-cursor-hover
                                    >
                                        {/* Background hover effect */}
                                        <div className={`absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`}
                                            style={{ backgroundColor: step.color }} />

                                        {/* Step Number & Icon */}
                                        <div className="relative shrink-0 flex flex-col items-center">
                                            <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center border transition-all duration-500 z-10 
                                                ${isLight ? 'bg-white border-ink/5 shadow-sm' : 'bg-inkMid border-cream/5 shadow-xl'} 
                                                group-hover:scale-110`}
                                                style={{ borderColor: `group-hover:${step.color}` }}
                                            >
                                                {/* Icon Glow */}
                                                <div className="absolute inset-0 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                                                    style={{ backgroundColor: step.color }} />

                                                <Icon className="w-7 h-7 transition-colors duration-500 text-cream/30 group-hover:text-white"
                                                    style={{ color: `var(--hover-color, ${isLight ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.3)'})` }} />
                                            </div>

                                            {/* Step label removed */}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1">
                                            <h3 className={`text-2xl font-black mb-3 transition-colors duration-300 ${textClass} group-hover:text-accent`}
                                                style={{ '--hover-color': step.color } as React.CSSProperties}>
                                                {step.title}
                                            </h3>
                                            <p className={`${textMutedClass} text-base md:text-lg leading-relaxed group-hover:${textClass} transition-colors duration-300 opacity-80 group-hover:opacity-100`}>
                                                {step.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Column: Dynamic Visual */}
                    <div className="relative h-full min-h-[400px] lg:min-h-0 flex items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative w-full h-[550px] rounded-[3rem] overflow-hidden shadow-2xl"
                        >
                            <img
                                src="https://codexconquer.com/wp-content/uploads/2023/09/hero-8-img-1.png"
                                alt="Process Visualization"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
