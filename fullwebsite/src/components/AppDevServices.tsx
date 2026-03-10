import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Layout, Code2, Palette, Settings, ArrowUpRight } from 'lucide-react';

const services = [
    { num: '01', title: 'iOS App Development', desc: 'High-performance native iOS applications built with Swift and Objective-C for the Apple ecosystem.', icon: Smartphone, link: '#', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1000', imageSuper: 'Apple Ecosystem', imageTitle: 'Native iOS Excellence' },
    { num: '02', title: 'Android App Development', desc: 'Robust and scalable Android applications engineered with Kotlin and Java.', icon: Layout, link: '#', image: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&q=80&w=1000', imageSuper: 'Google Ecosystem', imageTitle: 'Android Scalability' },
    { num: '03', title: 'Cross-Platform Apps', desc: 'Efficient cross-platform development using React Native and Flutter for maximum reach.', icon: Code2, link: '#', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000', imageSuper: 'Maximum Reach', imageTitle: 'Write Once, Run Anywhere' },
    { num: '04', title: 'Mobile UI/UX Design', desc: 'Intuitive, stunning mobile interfaces that keep users engaged and delighted.', icon: Palette, link: '#', image: 'https://images.unsplash.com/photo-1561736778-92e52a7769ef?auto=format&fit=crop&q=80&w=1000', imageSuper: 'User-Centric', imageTitle: 'Stunning Interfaces' },
    { num: '05', title: 'App Maintenance', desc: 'Continuous optimization, bug fixes, and support for your existing applications.', icon: Settings, link: '#', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000', imageSuper: 'Continuous Support', imageTitle: 'Flawless Operation' },
];

export default function AppDevServices() {
    const [isLight, setIsLight] = useState(() => {
        if (typeof window !== 'undefined') {
            return document.documentElement.classList.contains('theme-light');
        }
        return false;
    });
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const root = document.documentElement;
        const observer = new MutationObserver(() => {
            setIsLight(root.classList.contains('theme-light'));
        });
        observer.observe(root, { attributes: true });
        return () => observer.disconnect();
    }, []);

    const bgClass = isLight ? 'bg-white' : 'bg-black';
    const textClass = isLight ? 'text-ink' : 'text-white';
    const textMutedClass = isLight ? 'text-ink/60' : 'text-white/60';
    const borderClass = isLight ? 'border-ink/10' : 'border-cream/10';

    return (
        <section id="app-services" className={`py-10 ${bgClass} relative overflow-hidden transition-colors duration-300`}>
            {/* Background elements for creative flair */}
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] ${isLight ? 'bg-red-500/5' : 'bg-accent/5'} rounded-full blur-[120px] pointer-events-none`} />

            <div className="container mx-auto px-4 md:px-8 relative z-10">

                {/* Header */}
                <div className={`flex flex-col md:flex-row md:items-end justify-between mb-8 pb-5 border-b ${borderClass}`}>
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-8 h-[2px] bg-accent" />
                            <p className="text-accent text-xs font-bold uppercase tracking-[0.3em]">— Capabilities</p>
                        </div>
                        <h2 className={`text-2xl md:text-4xl font-black ${textClass} leading-tight tracking-tight`}>
                            Custom Mobile App<br />
                            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isLight ? 'from-ink to-ink/60' : 'from-white to-white/60'}`}>Development Services</span>
                        </h2>
                    </div>
                    <p className={`${textMutedClass} max-w-sm md:text-right text-xs md:text-sm leading-relaxed mt-4 md:mt-0`}>
                        We offer end-to-end mobile application development services, from concept to launch on the App Store and Google Play.
                    </p>
                </div>

                {/* Services List and Image Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">

                    {/* Left: Services List */}
                    <div className="flex flex-col gap-2.5">
                        {services.map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-20px" }}
                                transition={{ duration: 0.4, delay: i * 0.06, ease: 'easeOut' }}
                                className={`group relative flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-3 md:p-4 rounded-2xl border transition-all duration-400 overflow-hidden cursor-pointer 
                                    ${activeIndex === i
                                        ? (isLight ? 'border-red-500/50 shadow-[0_0_16px_rgba(239,68,68,0.12)] bg-red-500/5' : 'border-accent/50 shadow-[0_0_16px_rgba(200,255,0,0.08)] bg-accent/5')
                                        : `${isLight ? 'border-ink/5 bg-ink/[0.02] hover:bg-ink/[0.04]' : 'border-cream/5 bg-cream/[0.02] hover:bg-cream/[0.04]'}`}`}
                                onMouseEnter={() => setActiveIndex(i)}
                            >
                                {/* Active State Background Glow */}
                                {activeIndex === i && (
                                    <motion.div
                                        layoutId="activeServiceBgAppDev"
                                        className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/[0.05] to-accent/0 pointer-events-none"
                                        initial={false}
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                {/* Hover Gradient Background */}
                                <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/[0.03] to-accent/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

                                {/* Left: Icon + text */}
                                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 z-10 w-full lg:w-3/5">
                                    <div className="flex items-center gap-3 w-full md:w-auto">
                                        <span className={`text-lg font-mono font-light ${isLight ? 'text-ink/15' : 'text-white/30'} group-hover:text-accent/80 transition-colors duration-500 w-9 shrink-0`}>
                                            {service.num}
                                        </span>
                                        <div className="relative shrink-0">
                                            <div className="absolute inset-0 rounded-xl bg-accent blur-md opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                                            <div className={`relative w-10 h-10 rounded-xl border ${isLight ? 'border-ink/10 bg-white' : 'border-cream/10 bg-inkMid'} flex items-center justify-center ${isLight ? 'text-ink/60' : 'text-white/80'} group-hover:text-accent group-hover:border-accent/40 shadow-md transition-all duration-500`}>
                                                <service.icon className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`text-lg md:text-xl font-bold ${textClass} mb-1 group-hover:text-accent transition-colors duration-300`}>
                                            {service.title}
                                        </h3>
                                        <p className={`${textMutedClass} text-xs md:text-sm leading-relaxed max-w-xl group-hover:${textClass} transition-colors duration-300`}>
                                            {service.desc}
                                        </p>
                                    </div>
                                </div>

                                {/* Right: Tags + arrow */}
                                <div className="flex items-center gap-3 z-10 mt-4 lg:mt-0 flex-wrap lg:justify-end">
                                    <button
                                        onClick={(e) => e.stopPropagation()}
                                        className={`px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border transition-all duration-300 cursor-pointer focus:outline-none 
                                        ${isLight
                                                ? 'border-ink/20 bg-white text-ink hover:bg-red-500 hover:border-red-500 hover:text-white'
                                                : 'border-cream/20 bg-ink text-white/90 hover:bg-[#c8ff00] hover:border-[#c8ff00] hover:text-ink'}`}
                                    >
                                        Mobile
                                    </button>
                                    <button
                                        onClick={(e) => e.stopPropagation()}
                                        className={`px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border transition-all duration-300 cursor-pointer focus:outline-none 
                                        ${isLight
                                                ? 'border-ink/20 bg-white text-ink hover:bg-red-500 hover:border-red-500 hover:text-white'
                                                : 'border-cream/20 bg-ink text-white/90 hover:bg-[#c8ff00] hover:border-[#c8ff00] hover:text-ink'}`}
                                    >
                                        Strategy
                                    </button>
                                    <motion.a
                                        whileHover={{
                                            backgroundColor: isLight ? '#ef4444' : '#c8ff00',
                                            borderColor: isLight ? '#ef4444' : '#c8ff00',
                                            scale: 1.1
                                        }}
                                        href={service.link}
                                        className={`w-10 h-10 rounded-full border ${isLight ? 'border-ink/10 bg-white' : 'border-cream/10 bg-inkMid/50'} flex items-center justify-center transition-all duration-500 ml-1 shadow-md`}
                                    >
                                        <ArrowUpRight className={`w-5 h-5 ${isLight ? 'text-ink/60' : 'text-white/80'} group-hover:text-white group-hover:rotate-45 transition-all duration-300`} />
                                    </motion.a>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Right: Picture/Image – compact, only on xl+ screens */}
                    <div
                        className={`relative hidden xl:block w-full max-w-lg mx-auto rounded-[1.75rem] overflow-hidden border ${borderClass} shadow-xl group`}
                        style={{ aspectRatio: '5 / 4' }}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-tr ${isLight ? 'from-white/90 via-white/20 to-red-500/20' : 'from-ink/90 via-ink/20 to-accent/20'} z-10 mix-blend-overlay pointer-events-none`} />
                        <div className={`absolute inset-0 ${isLight ? 'bg-white/30' : 'bg-ink/30'} z-10 pointer-events-none`} />

                        <motion.img
                            key={activeIndex}
                            initial={{ opacity: 0, scale: 1.03 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            src={services[activeIndex].image}
                            alt={services[activeIndex].title}
                            className="w-full h-full object-cover"
                        />

                        {/* Overlay text or elements to make it premium */}
                        <div className="absolute bottom-8 left-8 right-8 z-20 pointer-events-none overflow-hidden">
                            <motion.div
                                key={`super-${activeIndex}`}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className={`px-4 py-2 ${isLight ? 'bg-white/60 border-red-500/30' : 'bg-black/40 border-accent/30'} backdrop-blur-md border rounded-full ${isLight ? 'text-ink' : 'text-white'} text-[10px] font-bold tracking-[0.2em] uppercase mb-4 inline-block shadow-lg`}
                            >
                                {services[activeIndex].imageSuper}
                            </motion.div>
                            <motion.h3
                                key={`title-${activeIndex}`}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className={`text-3xl md:text-4xl font-black ${isLight ? 'text-ink' : 'text-white'} leading-tight drop-shadow-lg`}
                            >
                                {services[activeIndex].imageTitle.split(',').map((line, idx) => (
                                    <span key={idx} className="block">{line}</span>
                                ))}
                            </motion.h3>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
