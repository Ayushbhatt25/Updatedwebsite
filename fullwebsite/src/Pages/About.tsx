import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Globe, LayoutTemplate, Smartphone, TrendingUp, MonitorPlay, CheckCircle2, Award, Headset, Star } from 'lucide-react';


function CustomCursor() {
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

export default function AboutPage() {
    const [progress, setProgress] = useState({
        card1: 0,
        card2: 0,
        card3: 0,
    });

    useEffect(() => {
        const interval1 = setInterval(() => {
            setProgress((prev) => {
                if (prev.card1 >= 95) {
                    clearInterval(interval1);
                    return prev;
                }
                return { ...prev, card1: prev.card1 + 1 };
            });
        }, 50);

        const interval2 = setInterval(() => {
            setProgress((prev) => {
                if (prev.card2 >= 85) {
                    clearInterval(interval2);
                    return prev;
                }
                return { ...prev, card2: prev.card2 + 1 };
            });
        }, 60);

        const interval3 = setInterval(() => {
            setProgress((prev) => {
                if (prev.card3 >= 88) {
                    clearInterval(interval3);
                    return prev;
                }
                return { ...prev, card3: prev.card3 + 1 };
            });
        }, 70);

        return () => {
            clearInterval(interval1);
            clearInterval(interval2);
            clearInterval(interval3);
        };
    }, []);

    return (
        <div id="app-shell" className="min-h-screen bg-ink text-cream transition-colors duration-300">
            <div className="relative z-10 w-full overflow-hidden">
                <CustomCursor />
                <Navbar />

                {/* Hero Section */}
                <div className="hero-shell relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center pt-[150px] md:pt-[180px] pb-[60px]">
                    <div
                        className="hero-bg-image absolute inset-0 z-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')` }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-ink"></div>
                    </div>

                    <div className="relative z-10 text-center px-[20px] max-w-[800px] mx-auto flex flex-col items-center">
                        <motion.h1
                            className="text-4xl md:text-6xl font-bold text-cream mb-6"
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            viewport={{ once: true }}
                        >
                            About CodexConquer
                        </motion.h1>

                        <motion.p
                            className="text-lg md:text-xl text-cream/90 font-medium mb-10 leading-relaxed shadow-sm drop-shadow-md"
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.7 }}
                            viewport={{ once: true }}
                        >
                            Your trusted technology solutions provider specializing in app development, digital marketing, and web development services for businesses of all sizes.
                        </motion.p>

                        <motion.a
                            href="/contact"
                            className="inline-block px-8 py-3 bg-accent text-ink font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 1.1 }}
                            viewport={{ once: true }}
                        >
                            Get in Touch
                        </motion.a>
                    </div>
                </div>

                {/* Our Story Section */}
                <section className="w-full py-[80px] md:py-[120px] px-[20px] bg-ink">
                    <div className="max-w-[1200px] mx-auto">
                        <motion.div
                            className="glass-dark rounded-2xl p-[30px] md:p-[60px]"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <motion.h2
                                className="text-3xl md:text-4xl font-bold text-cream mb-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                viewport={{ once: true }}
                            >
                                Our Story
                            </motion.h2>

                            <motion.p
                                className="text-xl text-accent mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                viewport={{ once: true }}
                            >
                                How we started and our journey to becoming a leading technology solutions provider.
                            </motion.p>

                            <motion.p
                                className="text-cream/70 text-lg leading-relaxed mb-10"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                viewport={{ once: true }}
                            >
                                At CodeXConquer, we believe technology should simplify challenges and drive growth. We have helped hundreds of brands across e-commerce, education, healthcare, and fintech build innovative, secure, and results-driven solutions. We combine creativity, technical expertise, and strategy to deliver high-performing, visually appealing solutions. We prioritize transparency, client satisfaction, and long-term partnerships to achieve client goals.
                            </motion.p>

                            <motion.a
                                href="/services"
                                className="inline-flex items-center text-cream font-semibold border border-cream/20 hover:border-accent px-6 py-3 rounded-full transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.9 }}
                                viewport={{ once: true }}
                            >
                                Get Services
                                <span className="ml-2">→</span>
                            </motion.a>
                        </motion.div>
                    </div>
                </section>

                {/* Services Section */}
                <section className="w-full py-[80px] bg-inkMid">
                    <div className="max-w-[1200px] mx-auto px-[20px]">
                        <div className="text-center mb-[50px]">
                            <h2 className="text-3xl md:text-5xl font-bold text-cream mb-4">Our Services</h2>
                            <p className="text-cream/60 text-lg max-w-[600px] mx-auto">Explore everything we offer to elevate your business in the digital world.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
                            {[
                                { title: 'Web Development', icon: <Globe className="w-8 h-8 text-accent" />, desc: 'End-to-end website development services for businesses, from concept to launch.' },
                                { title: 'UI/UX Design', icon: <LayoutTemplate className="w-8 h-8 text-accent" />, desc: 'Usability, clarity, and consistent functional user experiences across platforms.' },
                                { title: 'App Development', icon: <Smartphone className="w-8 h-8 text-accent" />, desc: 'Our structured app development lifecycle ensures transparency and quality.' },
                                { title: 'Digital Marketing', icon: <TrendingUp className="w-8 h-8 text-accent" />, desc: 'Increase your visibility, generate leads, and maximize your return on investment.' },
                                { title: 'Online Courses', icon: <MonitorPlay className="w-8 h-8 text-accent" />, desc: 'Learn in-demand technological skills with structured, industry-relevant programming.' }
                            ].map((s, i) => (
                                <motion.div key={i} className="glass-dark rounded-xl p-[30px] transition flex flex-col items-start hover:-translate-y-2 duration-300 group" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                                    <div className="bg-ink p-3 rounded-lg border border-cream/10 mb-5">{s.icon}</div>
                                    <h4 className="text-xl font-bold text-cream mb-3">{s.title}</h4>
                                    <p className="text-cream/70 mb-5">{s.desc}</p>
                                    <Link to="/services" className="mt-auto text-cream group-hover:text-accent font-semibold flex items-center transition-colors">Explore <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span></Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="w-full py-[80px] md:py-[100px] px-[20px] bg-ink">
                    <div className="max-w-[1200px] mx-auto">
                        <motion.div className="text-center mb-[60px]" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-3">Why Choose CodexConquer</h2>
                            <h3 className="text-3xl md:text-5xl font-bold text-cream">Your Preferred Technology Partner</h3>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
                            <motion.div className="glass-dark rounded-2xl p-8 relative overflow-hidden group" whileHover={{ y: -10 }} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} viewport={{ once: true }}>
                                <div className="mb-6"><Award className="w-12 h-12 text-accent" /></div>
                                <h3 className="text-2xl font-bold text-cream mb-4">Experienced Team</h3>
                                <p className="text-cream/70 mb-8">Our developers, marketers, and designers bring years of industry experience to the table.</p>
                                <div>
                                    <div className="flex justify-between text-sm mb-2 text-cream font-bold"><span>Experience</span> <span>{progress.card1}%</span></div>
                                    <div className="w-full h-2 bg-cream/10 rounded-full overflow-hidden">
                                        <motion.div className="h-full bg-accent" style={{ width: `${progress.card1}%` }} />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div className="glass-dark rounded-2xl p-8 relative overflow-hidden group" whileHover={{ y: -10 }} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} viewport={{ once: true }}>
                                <div className="mb-6"><CheckCircle2 className="w-12 h-12 text-accent" /></div>
                                <h3 className="text-2xl font-bold text-cream mb-4">Customer-Centric</h3>
                                <p className="text-cream/70 mb-8">We listen, understand, and tailor technological solutions that perfectly fit your business goals.</p>
                                <div>
                                    <div className="flex justify-between text-sm mb-2 text-cream font-bold"><span>Satisfaction</span> <span>{progress.card2}%</span></div>
                                    <div className="w-full h-2 bg-cream/10 rounded-full overflow-hidden">
                                        <motion.div className="h-full bg-accent" style={{ width: `${progress.card2}%` }} />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div className="glass-dark rounded-2xl p-8 relative overflow-hidden group" whileHover={{ y: -10 }} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} viewport={{ once: true }}>
                                <div className="mb-6"><Star className="w-12 h-12 text-accent" /></div>
                                <h3 className="text-2xl font-bold text-cream mb-4">Cutting-Edge Tech</h3>
                                <p className="text-cream/70 mb-8">We stay ahead of modern trends to ensure your digital solutions are highly future-ready.</p>
                                <div>
                                    <div className="flex justify-between text-sm mb-2 text-cream font-bold"><span>Innovation</span> <span>{progress.card3}%</span></div>
                                    <div className="w-full h-2 bg-cream/10 rounded-full overflow-hidden">
                                        <motion.div className="h-full bg-accent" style={{ width: `${progress.card3}%` }} />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Discover/Stats Section */}
                <section id="app-pricing" className="w-full py-[100px] px-[20px] bg-inkMid relative overflow-hidden">
                    <div className="absolute w-[500px] h-[500px] bg-accent/10 rounded-full blur-[80px] -top-[200px] -left-[200px]"></div>
                    <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[50px] items-center relative z-10">
                        <div>
                            <span className="bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-bold tracking-wide mb-6 inline-block">OVER 100+ CLIENTS</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-cream leading-tight mb-8">Discover What Makes Us The Preferred Technology Partner</h2>

                            <img src="https://codexconquer.com/wp-content/uploads/2023/08/tm3.jpg" alt="Team" className="w-full max-w-[450px] rounded-2xl mb-10 shadow-2xl" />

                            <div className="flex gap-[40px] md:gap-[60px]">
                                <div>
                                    <div className="text-4xl font-bold text-cream">120+</div>
                                    <div className="text-cream/60 mt-1">Projects</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-bold text-cream">95%</div>
                                    <div className="text-cream/60 mt-1">Client Success</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-bold text-cream">24/7</div>
                                    <div className="text-cream/60 mt-1">Support</div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-5">
                            <motion.div className="glass-dark p-6 md:p-8 rounded-2xl flex gap-5 transition-colors" whileHover={{ y: -5 }}>
                                <div className="text-accent"><Headset className="w-8 h-8" /></div>
                                <div>
                                    <h4 className="text-2xl font-bold text-accent mb-2">Affordable & Scalable</h4>
                                    <p className="text-ink/80 dark:text-cream/80 leading-relaxed">We offer flexible packages suitable for businesses of all sizes, ensuring maximum value.</p>
                                </div>
                            </motion.div>
                            <motion.div className="glass-dark p-6 md:p-8 rounded-2xl flex gap-5 transition-colors" whileHover={{ y: -5 }}>
                                <div className="text-accent"><Award className="w-8 h-8" /></div>
                                <div>
                                    <h4 className="text-2xl font-bold text-accent mb-2">Commitment to Excellence</h4>
                                    <p className="text-ink/80 dark:text-cream/80 leading-relaxed">Quality, precision, and performance represent everything we do at CodexConquer.</p>
                                </div>
                            </motion.div>
                            <motion.div className="glass-dark p-6 md:p-8 rounded-2xl flex gap-5 transition-colors" whileHover={{ y: -5 }}>
                                <div className="text-accent"><Star className="w-8 h-8" /></div>
                                <div>
                                    <h4 className="text-2xl font-bold text-accent mb-2">24/7 Support</h4>
                                    <p className="text-ink/80 dark:text-cream/80 leading-relaxed">Our dedicated support team is always securely here to assist you with any challenges.</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Vision & Mission */}
                <section className="w-full py-[100px] px-[20px] bg-ink">
                    <div className="max-w-[1000px] mx-auto text-center">
                        <h2 className="text-4xl md:text-5xl font-bold text-cream mb-4">Our Vision & Mission</h2>
                        <p className="text-cream/60 text-lg mb-[60px]">Guiding principles that drive everything we do.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px] text-left mb-[60px]">
                            <div className="glass-dark rounded-2xl p-8 relative shadow-xl">
                                <div className="absolute -top-5 -left-5 w-12 h-12 bg-accent rounded-full flex items-center justify-center text-xl font-bold text-ink shadow-lg">1</div>
                                <h3 className="text-2xl font-bold text-cream mb-4 mt-2">Our Vision</h3>
                                <p className="text-cream/70 mb-6 leading-relaxed">To empower businesses by transforming innovative ideas into seamless digital experiences that drive growth.</p>
                                <ul className="space-y-3">
                                    <li className="flex items-center text-cream/80"><CheckCircle2 className="w-5 h-5 text-accent mr-3" /> Digital Transformation</li>
                                    <li className="flex items-center text-cream/80"><CheckCircle2 className="w-5 h-5 text-accent mr-3" /> Business Growth</li>
                                    <li className="flex items-center text-cream/80"><CheckCircle2 className="w-5 h-5 text-accent mr-3" /> Seamless Experience</li>
                                </ul>
                            </div>

                            <div className="glass-dark rounded-2xl p-8 relative shadow-xl">
                                <div className="absolute -top-5 -left-5 w-12 h-12 bg-accent rounded-full flex items-center justify-center text-xl font-bold text-ink shadow-lg">2</div>
                                <h3 className="text-2xl font-bold text-cream mb-4 mt-2">Our Mission</h3>
                                <p className="text-cream/70 mb-6 leading-relaxed">To deliver high quality digital solutions that help businesses grow, stay competitive, & succeed in a rapidly changing world.</p>
                                <ul className="space-y-3">
                                    <li className="flex items-center text-cream/80"><CheckCircle2 className="w-5 h-5 text-accent mr-3" /> Quality Digital Solutions</li>
                                    <li className="flex items-center text-cream/80"><CheckCircle2 className="w-5 h-5 text-accent mr-3" /> Business Efficiency</li>
                                    <li className="flex items-center text-cream/80"><CheckCircle2 className="w-5 h-5 text-accent mr-3" /> Customer Focus</li>
                                </ul>
                            </div>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-block px-8 py-3 bg-accent text-ink font-bold rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
                        >
                            GET IN TOUCH TODAY <span className="ml-2">→</span>
                        </Link>
                    </div>
                </section>

                <Footer />
            </div>
        </div >
    );
}
