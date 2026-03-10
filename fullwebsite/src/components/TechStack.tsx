import { motion } from 'framer-motion';

const technologies = [
    {
        name: 'React Native',
        color: '#61DAFB',
        svg: (
            <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-12 h-12">
                <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                <g stroke="currentColor" strokeWidth="1" fill="none">
                    <ellipse rx="11" ry="4.2" />
                    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                </g>
            </svg>
        ),
    },
    {
        name: 'Flutter',
        color: '#02569B',
        svg: (
            <svg viewBox="0 0 24 24" className="w-12 h-12" fill="currentColor">
                <path d="M14.314 0L2.3 12L6 15.7L21.686 0H14.314ZM21.686 9.53L10.328 20.886L13.514 24H21.686L14.457 16.77L21.686 9.53Z" />
            </svg>
        ),
    },
    {
        name: 'Kotlin',
        color: '#7F52FF',
        svg: (
            <svg viewBox="0 0 24 24" className="w-12 h-12" fill="currentColor">
                <path d="M24 24H0V0H24L12 12L24 24Z" />
            </svg>
        ),
    },
    {
        name: 'Dart',
        color: '#00B4AB',
        svg: (
            <svg viewBox="0 0 24 24" className="w-12 h-12" fill="currentColor">
                <path d="M4.102 4.102L1.83 6.374V17.626L4.102 19.898H15.354L17.626 17.626V6.374L15.354 4.102H4.102ZM12.922 15.195L9.678 17.626L7.247 15.195L10.491 12.764L12.922 15.195ZM16.734 8.805L13.491 11.236L11.059 8.805L14.303 6.374L16.734 8.805Z" />
            </svg>
        ),
    },
    {
        name: 'Swift',
        color: '#F05138',
        svg: (
            <svg viewBox="0 0 24 24" className="w-12 h-12" fill="currentColor">
                <path d="M20.301 16.425C18.667 19.648 15.132 21.841 11.411 21.841C10.093 21.841 8.825 21.564 7.683 21.054C7.792 20.916 7.848 20.739 7.848 20.551C7.848 20.108 7.515 19.742 7.083 19.742C6.723 19.742 6.421 19.964 6.331 20.274C4.192 18.774 2.809 16.337 2.809 13.568C2.809 10.345 4.908 7.595 7.848 6.551C7.848 6.427 7.859 6.307 7.882 6.191C6.444 6.83 5.418 8.242 5.418 9.904C5.418 10.413 5.518 10.898 5.7 11.341C3.394 9.422 1.911 6.53 1.911 3.28C1.911 2.925 1.933 2.576 1.976 2.235C3.328 4.416 5.672 5.866 8.351 5.866C9.259 5.866 10.123 5.7 10.911 5.4C9.523 7.864 8.809 10.648 8.809 13.568C8.809 17.51 10.518 21.077 13.292 23.511C16.892 22.011 19.725 19.1 21.132 15.532C20.882 15.864 20.609 16.155 20.301 16.425ZM22.089 10.8C22.089 15.101 19.467 18.798 15.789 20.4C17.656 18.264 18.809 15.518 18.809 12.518C18.809 8.243 16.433 4.5 13.067 2.651C17.844 3.733 21.489 7.828 22.089 12.784C21.944 12.735 21.789 12.711 21.633 12.711C21.2 12.711 20.856 12.977 20.733 13.351C19.782 11.664 18.232 10.286 16.356 9.427C18.667 9.8 20.667 11.235 22.089 13.235V10.8Z" />
            </svg>
        ),
    },
];

export default function TechStack() {
    return (
        <section className="py-24 bg-ink overflow-hidden border-t border-white/5">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-black text-cream mb-4 uppercase tracking-tighter">
                        Our <span className="text-accent italic">Technology</span> Stack
                    </h2>
                    <p className="text-cream/50 max-w-2xl mx-auto text-lg">
                        We leverage the most powerful and efficient frameworks to build cutting-edge mobile applications for our clients.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
                    {technologies.map((tech, i) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.1, y: -5 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center gap-4 group cursor-pointer"
                        >
                            <div
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 group-hover:bg-white/10 group-hover:border-accent/30"
                                style={{ color: tech.color }}
                            >
                                {tech.svg}
                            </div>
                            <span className="text-cream/60 font-bold uppercase tracking-widest text-xs group-hover:text-accent transition-colors">
                                {tech.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
