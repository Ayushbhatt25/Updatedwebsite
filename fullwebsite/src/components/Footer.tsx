import { Twitter, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const services = [
  { name: 'Digital Marketing', href: '#' },
  { name: 'Web Development', href: '/' },
  { name: 'App Development', href: '/app-development' },
  { name: 'UI/UX Design', href: '#' },
  { name: 'Online Courses', href: '#' },
];

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About us', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
  { name: 'Terms & Conditions', href: '#' },
  { name: 'Privacy Policy', href: '#' },
  { name: 'FAQs', href: '#' },
  { name: 'Career', href: '/career' },
];

const socialLinks = [
  { Icon: Facebook, label: 'Facebook', href: '#' },
  { Icon: Twitter, label: 'Twitter', href: '#' },
  { Icon: Linkedin, label: 'Linkedin', href: '#' },
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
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
    <footer
      className="px-[20px] sm:px-[80px] pb-[30px] w-full border-t border-white/5 transition-colors duration-300 relative mt-[80px] sm:mt-[100px]"
      style={{
        background: isLight
          ? 'radial-gradient(circle at top left, rgba(239,68,68,0.18), transparent 55%), radial-gradient(circle at top right, rgba(59,130,246,0.16), transparent 55%), linear-gradient(to bottom, #020617 0%, #020617 45%, #020617 100%)'
          : '#000000',
        color: isLight ? '#ffffff' : '#ffffff',
      }}
    >
      <div className="w-full relative">
        {/* Banner Section */}
        <div className="w-full max-w-[1200px] mx-auto rounded-[12px] overflow-hidden relative shadow-2xl -mt-[50px] mb-[30px] z-20 min-h-[160px] flex items-center bg-transparent">
          <div
            className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-[1.02]"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 100%), url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=400&fit=crop&crop=center')`,
            }}
          />
          <div className="px-[20px] md:px-[40px] py-[20px] md:py-[25px] flex flex-col md:flex-row items-center justify-between relative z-10 w-full gap-4">
            <h2 className="text-[28px] md:text-[36px] font-bold text-white mb-[24px] md:mb-0 text-center md:text-left">
              Looking for a Design Partner?
            </h2>
            <Link
              to="/contact"
              className="group flex items-center bg-gradient-to-r from-[#ff4d4d] to-[#ff007f] rounded-full pl-[24px] pr-[8px] py-[8px] text-white font-bold text-[14px] tracking-wide shadow-md hover:shadow-lg transition-all"
            >
              GET STARTED
              <div className="ml-[16px] bg-black/20 rounded-full p-[8px] group-hover:bg-black/30 transition-colors">
                <ArrowRight className="w-[16px] h-[16px]" />
              </div>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[50px] mb-[50px]">
          {/* Column 1 */}
          <div>
            <div className="text-[28px] font-bold mb-[15px] text-white">CodeXConquer</div>
            <p className="text-white/70 leading-[1.6] text-[14px]">
              Delivering high-quality, reliable web services built on performance,
              security, and scalability.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <div className="text-[18px] font-semibold mb-[20px]">SERVICES</div>
            <div className="flex flex-col">
              {services.map((s) => (
                <Link
                  key={s.name}
                  to={s.href}
                  className="block text-[14px] mb-[10px] transition duration-300 hover:pl-[5px] text-white/80 hover:text-accent"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3 */}
          <div>
            <div className="text-[18px] font-semibold mb-[20px]">QUICK LINKS</div>
            <div className="flex flex-col">
              {quickLinks.map((l) => (
                <Link
                  key={l.name}
                  to={l.href}
                  className="block text-[14px] mb-[10px] transition duration-300 hover:pl-[5px] text-white/80 hover:text-accent"
                >
                  {l.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4 */}
          <div>
            <div className="text-[18px] font-semibold mb-[20px] text-white">SUBSCRIBE</div>
            <p className="text-white/70 text-[14px] leading-[1.6] mb-[20px]">
              Stay updated with the latest news, insights, and updates from CodexConquer.
            </p>

            <div className="text-[18px] font-semibold mt-[20px] mb-[20px]">TRENDING SERVICES</div>

            <div className="flex flex-wrap gap-[12px]">
              {['Web Design', 'HTML 5', 'WordPress', 'React', 'CSS 3', 'JavaScript'].map((label) => {
                const iconMap: Record<string, string> = {
                  'HTML 5': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
                  'CSS 3': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
                  'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
                  'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
                  'WordPress': 'https://upload.wikimedia.org/wikipedia/commons/9/98/WordPress_blue_logo.svg',
                  'Web Design': 'https://cdn-icons-png.flaticon.com/512/1162/1162456.png'
                };
                const logoUrl = iconMap[label] || iconMap['Web Design'];

                return (
                  <div
                    key={label}
                    className="w-[60px] h-[60px] flex items-center justify-center rounded-[10px] bg-white/5 border border-white/10"
                  >
                    <img
                      src={logoUrl}
                      alt={label}
                      className={`object-contain ${label === 'React' ? 'w-10 h-10' : 'w-8 h-8'}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col sm:flex-row justify-between border-t border-white/20 pt-[25px] mt-[30px] flex-wrap gap-[15px]">
          <div className="flex flex-wrap items-center">
            {socialLinks.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                className="mr-[30px] mb-3 sm:mb-0 text-[14px] flex items-center decoration-transparent transition-colors text-white hover:text-accent"
              >
                <Icon className="w-5 h-5 mr-[8px]" />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="text-center mt-[25px] text-[14px] text-white/60">
          © 2023-2025 CodexConquer. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
