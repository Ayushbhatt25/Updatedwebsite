import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Marquee from '../components/Marquee';
import { ArrowRight, Briefcase, MapPin, CalendarDays, Clock, Globe2, Heart, Rocket } from 'lucide-react';

const jobs = [
    {
        title: 'Graphic Designer',
        location: 'Remote',
        date: 'December 1, 2025',
        type: 'Full Time',
        description: 'Create visually engaging designs for social media, and marketing materials.',
        link: '/contact'
    },
    {
        title: 'Video Editor',
        location: 'Remote',
        date: 'December 5, 2025',
        type: 'Full Time',
        description: 'Edit high-quality videos for marketing, social media, and brand storytelling.',
        link: '/contact'
    },
    {
        title: 'UI/UX Designer',
        location: 'Remote',
        date: 'December 8, 2025',
        type: 'Full Time',
        description: 'Design intuitive, user-centered interfaces that deliver digital experiences.',
        link: '/contact'
    },
    {
        title: 'Full-Stack Developer',
        location: 'Remote',
        date: 'December 15, 2025',
        type: 'Full Time',
        description: 'Build web applications using modern front-end & back-end technologies.',
        link: '/contact'
    },
    {
        title: 'WordPress Developer',
        location: 'Remote',
        date: 'December 12, 2025',
        type: 'Full Time',
        description: 'Build and maintain WordPress websites with custom themes and plugins.',
        link: '/contact'
    }
];

const benefits = [
    {
        title: 'Flexible Schedule',
        description: 'Work when you are most productive. We value output over hours logged.',
        icon: <Clock className="w-8 h-8 md:w-10 md:h-10 transition-colors" />
    },
    {
        title: 'Remote First',
        description: 'Work from anywhere in the world. Our team is fully distributed and async.',
        icon: <Globe2 className="w-8 h-8 md:w-10 md:h-10 transition-colors" />
    },
    {
        title: 'Health & Wellness',
        description: 'Comprehensive health coverage and wellness stipends for all employees.',
        icon: <Heart className="w-8 h-8 md:w-10 md:h-10 transition-colors" />
    },
    {
        title: 'Growth Budget',
        description: 'Annual budget for courses, conferences, and books to help you level up.',
        icon: <Rocket className="w-8 h-8 md:w-10 md:h-10 transition-colors" />
    }
];

export default function CareersPage() {
    const [isLight, setIsLight] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
        const root = document.documentElement;

        const checkTheme = () => {
            setIsLight(root.classList.contains('theme-light'));
        };

        checkTheme();
        const observer = new MutationObserver(checkTheme);
        observer.observe(root, { attributes: true, attributeFilter: ['class'] });

        return () => observer.disconnect();
    }, []);


    return (
        <div id="app-shell" className="min-h-screen transition-colors duration-300">
            <div className="relative z-10 w-full overflow-hidden">
                <Navbar />

                {/* Hero Section */}
                <section className="hero-shell relative pt-[200px] pb-[80px] px-[20px] sm:px-[80px] overflow-hidden">
                    {/* Hero Background Image */}
                    <div className="hero-bg-image absolute inset-0 w-full h-full z-0">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&h=1080&fit=crop"
                            alt="Careers at CodeXConquer"
                            className={`w-full h-full object-cover transition-opacity duration-500 ${isLight ? 'opacity-100' : 'opacity-80'}`}
                        />
                        <div className={`absolute inset-0 pointer-events-none transition-colors duration-500 
                            ${isLight ? 'bg-black/30' : 'bg-black/40'}`}
                        />
                    </div>

                    <div className="max-w-[1200px] mx-auto text-center relative z-10 flex flex-col items-center">
                        <span className={`inline-block py-1 px-4 rounded-full font-bold text-sm mb-6 border backdrop-blur-sm transition-colors duration-300
                            ${isLight ? 'bg-accent/10 text-accent border-accent/20' : 'bg-accent/10 text-accent border-accent/20'}`}>
                            JOIN CODEXCONQUER
                        </span>
                        <h1 className={`text-[45px] md:text-[75px] font-black mb-[24px] leading-[1.1] tracking-tight transition-colors duration-300
                            ${isLight ? 'text-white' : 'text-cream'}`}>
                            Design Your <br className="hidden md:block" />
                            <span className={`transition-all duration-300 
                                ${isLight ? 'text-accent' : 'text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent to-[#1fd655]'}`}>
                                Future With Us
                            </span>
                        </h1>
                        <p className={`text-[18px] md:text-[22px] max-w-[700px] mx-auto mb-[40px] leading-relaxed font-medium transition-colors duration-300
                            ${isLight ? 'text-ink/70' : 'text-cream/70'}`}>
                            Join our creative team and help shape the visual landscape of tomorrow. We are looking for talented designers and developers who are passionate about creating exceptional experiences.
                        </p>

                        <a href="#roles" className={`inline-flex items-center justify-center gap-[10px] px-[40px] py-[20px] rounded-full font-bold text-[16px] transition-all duration-300 hover:scale-105 shadow-xl
                            ${isLight ? 'bg-accent text-white hover:bg-accent-hover' : 'bg-accent text-ink hover:bg-white hover:shadow-accent/30'}`}>
                            Explore Opportunities <ArrowRight className="w-[20px] h-[20px]" />
                        </a>
                    </div>

                    {/* Background Ambient Glows */}
                    <div className={`absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full blur-[140px] z-0 pointer-events-none transition-colors duration-300 
                        ${isLight ? 'bg-accent/5' : 'bg-accent/10'}`} />
                    <div className={`absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full blur-[150px] z-0 pointer-events-none transition-colors duration-300 
                        ${isLight ? 'bg-ink/5' : 'bg-accent/5'}`} />
                </section>

                <Marquee />

                {/* Why Work With Us Section */}
                <div className={`w-full transition-colors duration-500 py-[120px] relative z-10 border-y overflow-hidden navy-section
                    ${isLight ? 'bg-ink text-white border-white/10' : 'bg-inkMid text-cream border-cream/5'}`}>

                    {/* Background decorative elements */}
                    {!isLight && (
                        <>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-full bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
                            <div className="absolute top-0 inset-x-0 h-[100%] bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />
                        </>
                    )}

                    <div className="px-[20px] sm:px-[80px] max-w-[1200px] mx-auto relative z-10">
                        <div className="mb-[80px] text-center">
                            <span className={`inline-block py-1 px-4 rounded-full font-bold text-sm mb-4 border backdrop-blur-sm transition-colors duration-300
                                ${isLight ? 'bg-accent/10 text-accent border-accent/20' : 'bg-accent/10 text-accent border-accent/20'}`}>
                                BENEFITS & PERKS
                            </span>
                            <h2 className="text-[36px] md:text-[55px] font-black mb-[24px] tracking-tight">
                                Why Work <span className="text-accent">With Us</span>
                            </h2>
                            <p className={`text-[18px] md:text-[20px] max-w-[600px] mx-auto leading-relaxed font-medium
                                ${isLight ? 'text-white/80' : 'text-cream/60'}`}>
                                We believe in taking care of our team so they can focus on doing their best work.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className={`group relative p-[40px] rounded-[32px] transition-all duration-500 hover:-translate-y-3 flex flex-col items-center text-center overflow-hidden border backdrop-blur-md
                                        ${isLight ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20' : 'glass-dark hover:border-accent/40'}`}
                                >
                                    <div className={`w-[80px] h-[80px] rounded-full flex items-center justify-center mb-[24px] group-hover:scale-110 border transition-all duration-500 origin-center
                                        ${isLight ? 'bg-accent/10 border-accent/20 text-accent' : 'bg-accent/5 border-accent/20 text-accent'}`}>
                                        <div className="inherit-color scale-110">
                                            {benefit.icon}
                                        </div>
                                    </div>
                                    <h3 className={`text-[22px] font-bold mb-[16px] transition-colors duration-300 ${isLight ? 'text-white' : 'text-cream'}`}>
                                        {benefit.title}
                                    </h3>
                                    <p className={`leading-relaxed text-[16px] font-medium transition-colors duration-300 ${isLight ? 'text-white/70' : 'text-cream/60'}`}>
                                        {benefit.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Roles Section */}
                <section id="roles" className="py-[120px] px-[20px] sm:px-[80px] max-w-[1200px] mx-auto relative z-10">
                    <div className="mb-[80px]">
                        <h2 className={`text-[36px] md:text-[50px] font-black mb-[20px] text-center transition-colors duration-300
                            ${isLight ? 'text-ink' : 'text-cream'}`}>
                            Open Positions
                        </h2>
                        <div className="w-[60px] h-[4px] mx-auto rounded-full bg-accent" />
                    </div>

                    <div className="flex flex-col gap-[24px]">
                        {jobs.map((job, index) => (
                            <div
                                key={index}
                                className={`group relative overflow-hidden rounded-[32px] p-[30px] md:p-[45px] transition-all duration-500 border hover:-translate-y-2
                                    ${isLight
                                        ? 'bg-white border-ink/10 hover:border-accent/30 hover:shadow-2xl shadow-ink/5'
                                        : 'glass-dark hover:border-accent/40 hover:shadow-[0_0_50px_rgba(200,255,0,0.1)]'
                                    }`}
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-[30px] relative z-10">
                                    <div className="flex-1">
                                        <h3 className={`text-[26px] md:text-[34px] font-black mb-[18px] transition-colors duration-500 
                                            ${isLight ? 'text-ink group-hover:text-accent' : 'text-cream group-hover:text-accent'}`}>
                                            {job.title}
                                        </h3>

                                        <div className="flex flex-wrap items-center gap-[16px] md:gap-[24px] mb-[28px] text-[14px] md:text-[16px] font-semibold">
                                            <div className={`flex items-center gap-[8px] px-4 py-2 rounded-full border transition-colors duration-300
                                                ${isLight ? 'bg-ink/5 border-ink/10 text-ink' : 'bg-accent/5 border-accent/20 text-accent'}`}>
                                                <MapPin className="w-[16px] h-[16px]" /> {job.location}
                                            </div>
                                            <div className={`flex items-center gap-[8px] px-4 py-2 rounded-full border transition-colors duration-300
                                                ${isLight ? 'bg-ink/5 border-ink/10 text-ink' : 'bg-accent/5 border-accent/20 text-accent'}`}>
                                                <CalendarDays className="w-[16px] h-[16px]" /> {job.date}
                                            </div>
                                            <div className={`flex items-center gap-[8px] px-4 py-2 rounded-full border transition-colors duration-300
                                                ${isLight ? 'bg-ink/5 border-ink/10 text-ink' : 'bg-accent/5 border-accent/20 text-accent'}`}>
                                                <Briefcase className="w-[16px] h-[16px]" /> {job.type}
                                            </div>
                                        </div>

                                        <p className={`text-[16px] md:text-[18px] leading-relaxed max-w-[800px] transition-colors duration-300
                                            ${isLight ? 'text-ink/60' : 'text-cream/60'}`}>
                                            {job.description}
                                        </p>
                                    </div>

                                    <a
                                        href={job.link}
                                        className={`inline-flex items-center justify-center gap-[10px] px-[36px] py-[18px] rounded-full font-bold text-[16px] transition-all duration-300 whitespace-nowrap
                                            ${isLight
                                                ? 'bg-ink text-white hover:bg-accent hover:shadow-lg'
                                                : 'bg-accent text-ink hover:bg-white hover:shadow-[0_0_30px_rgba(200,255,0,0.5)]'
                                            }`}
                                    >
                                        View Job <ArrowRight className="w-[20px] h-[20px] group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>

                                {/* Section accent line */}
                                <div className="absolute top-0 left-0 w-[5px] h-0 transition-all duration-500 group-hover:h-full bg-accent" />
                            </div>
                        ))}
                    </div>
                </section>

                <Footer />
            </div>
        </div>
    );
}
