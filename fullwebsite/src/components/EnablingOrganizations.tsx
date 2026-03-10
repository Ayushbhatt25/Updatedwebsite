import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const teams = [
    {
        title: 'Creative Team',
        image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro1.jpg',
        link: '#'
    },
    {
        title: 'Power of Influencer',
        image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro2.jpg',
        link: '#'
    },
    {
        title: 'Digital Marketing Experts',
        image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro3.jpg',
        link: '#'
    },
    {
        title: 'Creative Designers',
        image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro4.jpg',
        link: '#'
    },
    {
        title: 'Web Analysts',
        image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro5.jpg',
        link: '#'
    }
];

export default function EnablingOrganizations() {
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

    // Theme Variables
    const bgClass = isLight ? 'bg-white' : 'bg-black';
    const textClass = isLight ? 'text-ink' : 'text-cream';

    // Tag styles
    const tagBg = isLight ? 'rgba(239,68,68,0.1)' : 'rgba(200,255,0,0.1)';
    const tagText = isLight ? '#ef4444' : '#c8ff00';

    return (
        <section className={`py-24 ${bgClass} transition-colors duration-300 relative overflow-hidden`}>
            <div className="container mx-auto px-4 md:px-8 relative z-10">

                {/* Header */}
                <div className="text-center mb-16 flex flex-col items-center">
                    <div
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-4"
                        style={{ backgroundColor: tagBg, color: tagText }}
                    >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tagText }} />
                        Creative Studio
                    </div>
                    <h2 className={`text-3xl md:text-5xl lg:text-[56px] font-black ${textClass} leading-tight tracking-tight uppercase`}>
                        ENABLING ORGANIZATIONS
                    </h2>
                </div>

                {/* Grid Container */}
                <div className="flex flex-col gap-6 md:gap-8 max-w-[1200px] mx-auto">

                    {/* Top Row: 3 items */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        {teams.slice(0, 3).map((team, index) => (
                            <TeamCard key={team.title} team={team} index={index} textClass={textClass} isLight={isLight} />
                        ))}
                    </div>

                    {/* Bottom Row: 2 items, centered or taking full width */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 md:px-[8%]">
                        {teams.slice(3, 5).map((team, index) => (
                            <TeamCard key={team.title} team={team} index={index + 3} textClass={textClass} isLight={isLight} />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}

function TeamCard({ team, index, textClass, isLight }: { team: { title: string; image: string; link: string }; index: number; textClass: string; isLight: boolean }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
            className="group block cursor-pointer"
        >
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                <img
                    src={team.image}
                    alt={team.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Glow Overlay on hover */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>

            <div className="flex items-center justify-between border-b pb-4 transition-colors duration-500" style={{ borderColor: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)' }}>
                <h3 className={`text-xl font-bold ${textClass} transition-colors duration-300`}>
                    {team.title}
                </h3>
                <motion.div
                    className="flex text-lg items-center justify-center transition-colors duration-300"
                    style={{ color: isLight ? '#000' : '#fff' }}
                >
                    <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
                </motion.div>
            </div>
        </motion.div>
    );
}
