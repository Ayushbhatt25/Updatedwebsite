import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Starter Package',
    badge: 'Best for new brands',
    price: '9,999/-',
    priceTag: 'One time',
    headline: 'WordPress Website',
    points: [
      'Up to 10 custom pages',
      'Responsive design',
      'SEO setup',
      'Engaging content & Google Analytics',
      'E‑commerce ready basics',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Professional Package',
    badge: 'Most popular',
    price: '14,999/-',
    priceTag: 'One time',
    headline: 'Coding, Design & Development',
    points: [
      'Up to 15 pages',
      'CMS (WordPress) integration',
      'Advanced SEO & analytics',
      'Full e‑commerce ready',
      '6 months priority support',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Premium Package',
    badge: 'For serious scale',
    price: 'Custom',
    priceTag: 'On request',
    headline: 'Unlimited Pages & Features',
    points: [
      'Full e‑commerce solution',
      'Custom API integrations',
      'Dedicated account manager',
      'Priority 24/7 support',
      'Custom growth roadmap',
    ],
    cta: 'Get Quote',
  },
];

export default function Pricing() {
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
  const buttonGrad = isLight
    ? 'linear-gradient(90deg, #ef4444, #f87171)'
    : 'linear-gradient(90deg, #c8ff00, #82ff00)';
  const buttonGradHover = isLight
    ? 'linear-gradient(90deg, #dc2626, #f87171)'
    : 'linear-gradient(90deg, #b3e600, #82ff00)';
  const textPrimary = isLight ? '#0f172a' : '#f5f0e8';
  const textSecondary = isLight ? 'rgba(15,23,42,0.6)' : 'rgba(245,240,232,0.5)';
  const cardBorder = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)';
  const badgeText = isLight ? 'rgba(255,255,255,0.85)' : 'rgba(245,240,232,0.6)';
  const badgeBg = isLight ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)';

  return (
    <section className={`py-24 ${isLight ? 'bg-white' : 'bg-black'} transition-colors duration-300`} id="app-pricing">
      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.28em] text-accentUppercase mb-4" style={{ color: accentColor }}>
            ✶ Best Pricing Plan
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-cream mb-4">
            Transparent & Affordable Packages
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-sm md:text-base">
            Simple, tiered pricing to suit your needs. Expand each card for full details.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-start">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              index={index}
              isLight={isLight}
              accentColor={accentColor}
              buttonGrad={buttonGrad}
              buttonGradHover={buttonGradHover}
              textPrimary={textPrimary}
              textSecondary={textSecondary}
              cardBorder={cardBorder}
              badgeBg={badgeBg}
              badgeText={badgeText}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function PricingCard({
  plan,
  index,
  isLight,
  accentColor,
  buttonGrad,
  buttonGradHover,
  textPrimary,
  textSecondary,
  cardBorder,
  badgeBg,
  badgeText
}: { plan: { name: string; badge: string; price: string; priceTag: string; headline: string; points: string[]; cta: string }; index: number; isLight: boolean; accentColor: string; buttonGrad: string; buttonGradHover: string; textPrimary: string; textSecondary: string; cardBorder: string; badgeBg: string; badgeText: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      // Make tap active for mobile as well
      onTapStart={() => setIsHovered(true)}
      onTapCancel={() => setIsHovered(false)}
      className="relative flex flex-col overflow-hidden rounded-[2rem] glass-dark border transition-shadow duration-300"
      style={{
        borderColor: isHovered ? (isLight ? 'rgba(239,68,68,0.3)' : 'rgba(200,255,0,0.3)') : cardBorder,
        boxShadow: isHovered
          ? (isLight ? '0 32px 64px rgba(0,0,0,0.12), 0 0 0 1px rgba(239,68,68,0.1)' : '0 32px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(200,255,0,0.15)')
          : (isLight ? '0 12px 32px rgba(0,0,0,0.06)' : '0 12px 32px rgba(0,0,0,0.4)'),
        background: isLight ? 'rgba(255, 255, 255, 0.94)' : 'rgba(22, 22, 22, 0.85)',
      }}
    >
      {/* Ambient gradients */}
      <div className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-300" style={{ opacity: isHovered ? 0.8 : 0.2 }}>
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[80px]" style={{ background: isLight ? 'rgba(239,68,68,0.15)' : 'rgba(200,255,0,0.1)' }} />
      </div>

      <div className="relative p-8 flex flex-col flex-1 z-10 w-full">

        {/* Badge top */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider mb-8 w-fit shadow-sm"
          style={{ background: badgeBg, border: `1px solid ${cardBorder}`, color: badgeText, fontWeight: 700 }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: accentColor, boxShadow: `0 0 8px ${accentColor}` }} />
          {plan.badge}
        </div>

        {/* Plan Name & Price */}
        <div>
          <h3 className="text-xl font-bold mb-1" style={{ color: textPrimary }}>{plan.name}</h3>
          <p className="text-xs mb-4 uppercase tracking-widest font-semibold" style={{ color: accentColor }}>{plan.headline}</p>

          <div className="flex items-end gap-2 mb-2 w-full">
            <span className="text-4xl lg:text-[2.75rem] font-black leading-none tracking-tight whitespace-nowrap overflow-hidden text-ellipsis" style={{ color: textPrimary }}>{plan.price}</span>
          </div>
          <p className="text-xs font-medium" style={{ color: textSecondary }}>{plan.priceTag}</p>
        </div>

        {/* Auto expanding section for features */}
        <motion.div
          initial={false}
          animate={{
            height: isHovered ? 'auto' : 0,
            opacity: isHovered ? 1 : 0,
            marginTop: isHovered ? 24 : 0
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden flex flex-col w-full"
        >
          <div className="space-y-3.5 flex-1">
            {plan.points.map((point: string, i: number) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <div className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: accentColor, boxShadow: `0 0 10px ${accentColor}80` }} />
                <p style={{ color: isLight ? '#334155' : 'rgba(245,240,232,0.8)' }} className="font-medium pr-2 break-words">{point}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Always-visible section (Book Now Button + details toggle indicator) */}
        <div className="mt-8 pt-6 border-t flex flex-col w-full" style={{ borderColor: cardBorder }}>
          {/* View Plan Details toggle indicator */}
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 0 : 1, y: isHovered ? 10 : 0, height: isHovered ? 0 : 'auto' }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-between overflow-hidden cursor-pointer"
          >
            <span className="text-[10px] uppercase tracking-widest font-bold" style={{ color: textSecondary }}>View Plan Details</span>
            <motion.span animate={{ rotate: isHovered ? 180 : 0 }} style={{ color: accentColor }}>↓</motion.span>
          </motion.div>

          <motion.div
            initial={false}
            animate={{
              height: isHovered ? 'auto' : 0,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden w-full"
          >
            <motion.button
              whileHover={{ scale: 1.03, y: -1, background: buttonGradHover }}
              whileTap={{ scale: 0.98 }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full text-ink font-bold text-sm py-3.5 shadow-lg transition-all cursor-pointer"
              style={{ background: buttonGrad, color: isLight ? '#ffffff' : '#0f172a' }}
            >
              Book Now
              <span className="text-lg">↗</span>
            </motion.button>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
