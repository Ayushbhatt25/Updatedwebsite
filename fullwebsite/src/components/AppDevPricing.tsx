import { Check, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function AppDevPricing() {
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

    return (
        <section className="py-24 bg-ink relative border-t border-cream/5 font-sans" id="app-pricing">
            <div>
                <div className="py-10 px-4 relative z-20">
                    <div className="max-w-6xl mx-auto">

                        <div className="text-center mb-16">
                            <div className="flex items-center justify-center gap-3 text-accent mb-6 uppercase tracking-widest text-sm font-bold">
                                <span className="text-xl">»</span> Choose Your Plan
                            </div>
                            <h2 className="text-cream text-4xl md:text-5xl lg:text-6xl font-black mb-6">
                                Transparent Pricing for <br />
                                <span className="text-accent">Premium Results</span>
                            </h2>
                            <p className="text-lg text-cream/60 max-w-2xl mx-auto">
                                Select an engagement model tailored to your mobile application's scope, from rapid MVPs to enterprise-grade native apps.
                            </p>
                        </div>

                        {/* Pricing Cards */}
                        <div className="grid lg:grid-cols-3 sm:grid-cols-2 md:gap-8 gap-4 mt-8 sm:mt-12 max-lg:max-w-3xl max-sm:max-w-md mx-auto">

                            {/* Starter/MVP Card */}
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 lg:scale-95 transition-transform hover:-translate-y-2">
                                <div className="flex items-start flex-wrap gap-4">
                                    <h3 className="text-lg text-cream font-bold border-b-2 border-accent pb-1">MVP Launch</h3>
                                    <div className="ml-auto text-right">
                                        <h3 className="text-cream text-lg font-black">$15k+</h3>
                                        <p className="text-xs text-cream/40 uppercase tracking-widest mt-1 font-bold">Base Price</p>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <h4 className="text-base text-cream/70 font-semibold mb-4 uppercase tracking-widest">Plan Includes</h4>
                                    <ul className="space-y-4">
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Core Feature Set
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Cross-Platform (React Native)
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Standard UI/UX
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Basic API Integration
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            1 Month Support
                                        </li>
                                    </ul>

                                    <button type="button" className="w-full mt-8 px-4 py-3 text-[15px] text-cream font-bold rounded-xl border border-white/20 bg-cream/5 hover:bg-cream hover:text-ink transition-all uppercase tracking-widest">
                                        Start MVP
                                    </button>
                                </div>
                            </div>

                            {/* Business/Scale Card */}
                            <div className="bg-black/20 border-white/10 border-2 border-accent shadow-[0_0_40px_var(--color-accent)] shadow-accent/15 rounded-2xl p-6 lg:scale-105 relative transition-transform hover:-translate-y-2">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-ink font-black uppercase tracking-widest py-1 px-3 rounded-full">
                                    Most Popular
                                </div>
                                <div className="flex items-start flex-wrap gap-4 mt-2">
                                    <h3 className="text-lg text-cream font-bold border-b-2 border-accent pb-1">Scale & Grow</h3>
                                    <div className="ml-auto text-right">
                                        <h3 className="text-cream text-lg font-black">$35k+</h3>
                                        <p className="text-xs text-cream/40 uppercase tracking-widest mt-1 font-bold">Base Price</p>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <h4 className="text-base text-cream/70 font-semibold mb-4 uppercase tracking-widest">Plan Includes</h4>
                                    <ul className="space-y-4">
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Advanced Feature Set
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Native iOS & Android Focus
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Premium UI/UX Design
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Complex Backend Logic
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            App Store Optimization
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            3 Months Full Support
                                        </li>
                                    </ul>

                                    <button type="button" className="w-full mt-8 px-4 py-3 text-[15px] font-bold rounded-xl border border-accent bg-accent hover:bg-accent/80 hover:shadow-[0_0_20px_var(--color-accent)] transition-all uppercase tracking-widest" style={{ color: isLight ? '#ffffff' : '#0a0a0a' }}>
                                        Scale With Us
                                    </button>
                                </div>
                            </div>

                            {/* Pro/Enterprise Card */}
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 lg:scale-95 transition-transform hover:-translate-y-2">
                                <div className="flex items-start flex-wrap gap-4">
                                    <h3 className="text-lg text-cream font-bold border-b-2 border-accent pb-1">Enterprise</h3>
                                    <div className="ml-auto text-right">
                                        <h3 className="text-cream text-lg font-black">Custom</h3>
                                        <p className="text-xs text-cream/40 uppercase tracking-widest mt-1 font-bold">Quote Based</p>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <h4 className="text-base text-cream/70 font-semibold mb-4 uppercase tracking-widest">Plan Includes</h4>
                                    <ul className="space-y-4">
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Unlimited Scale & Features
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Dedicated Full-Stack Team
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            SLA-Backed Performance
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            Advanced Security/Compliance
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            AI/ML Integrations
                                        </li>
                                        <li className="flex items-center text-[15px] text-cream/80 font-medium">
                                            <Check className="w-[18px] h-[18px] mr-3 p-[3px] bg-accent/20 text-accent rounded-full" strokeWidth={3} />
                                            24/7 Priority Support
                                        </li>
                                    </ul>

                                    <button type="button" className="w-full mt-8 px-4 py-3 text-[15px] text-cream font-bold rounded-xl border border-white/20 bg-cream/5 hover:bg-cream hover:text-ink transition-all uppercase tracking-widest">
                                        Contact Sales
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Feature Comparison Table */}
                <div className="mt-16 mb-4 px-4 overflow-auto relative z-20">
                    <div className="max-w-6xl mx-auto border border-white/10 min-w-[800px] rounded-2xl overflow-hidden bg-white/5 text-cream">

                        {/* Table Header */}
                        <div className="grid grid-cols-4 items-center bg-white/5 border-b border-white/10">
                            <div className="p-5">
                                <h4 className="text-xs uppercase tracking-widest text-cream/40 font-bold">Compare Features</h4>
                            </div>
                            <div className="text-center p-5 border-l border-white/5">
                                <h4 className="text-base text-cream font-bold">MVP Launch</h4>
                            </div>
                            <div className="text-center p-5 border-l border-white/5 bg-accent/10">
                                <h4 className="text-base text-accent font-bold">Scale & Grow</h4>
                            </div>
                            <div className="text-center p-5 border-l border-white/5">
                                <h4 className="text-base text-cream font-bold">Enterprise</h4>
                            </div>
                        </div>

                        {/* Row 1 */}
                        <div className="grid grid-cols-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                            <div className="p-5 flex items-center">
                                <p className="text-[15px] text-cream/80 font-medium">Platforms Supported</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <p className="text-[14px] text-cream/60">Cross-Platform</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5 bg-accent/5">
                                <p className="text-[14px] text-accent font-semibold">Native iOS & Android</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <p className="text-[14px] text-cream/60">Native / Custom</p>
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div className="grid grid-cols-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                            <div className="p-5 flex items-center">
                                <p className="text-[15px] text-cream/80 font-medium">UI/UX Design Level</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <p className="text-[14px] text-cream/60">Standard Template</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5 bg-accent/5">
                                <p className="text-[14px] text-accent font-semibold">Premium Custom</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <p className="text-[14px] text-cream/60">Bespoke Agency</p>
                            </div>
                        </div>

                        {/* Row 3 */}
                        <div className="grid grid-cols-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                            <div className="p-5 flex items-center">
                                <p className="text-[15px] text-cream/80 font-medium">Backend Architecture</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <p className="text-[14px] text-cream/60">BaaS (Firebase/Supabase)</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5 bg-accent/5">
                                <p className="text-[14px] text-accent font-semibold">Custom API (Node/Python)</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <p className="text-[14px] text-cream/60">Microservices</p>
                            </div>
                        </div>

                        {/* Row 4 */}
                        <div className="grid grid-cols-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                            <div className="p-5 flex items-center">
                                <p className="text-[15px] text-cream/80 font-medium">App Store Deployment</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <Check className="w-5 h-5 text-cream/40" />
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5 bg-accent/5">
                                <Check className="w-5 h-5 text-accent" />
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <Check className="w-5 h-5 text-cream/40" />
                            </div>
                        </div>

                        {/* Row 5 */}
                        <div className="grid grid-cols-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                            <div className="p-5 flex items-center">
                                <p className="text-[15px] text-cream/80 font-medium">Admin Dashboard</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <X className="w-5 h-5 text-cream/20" />
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5 bg-accent/5">
                                <Check className="w-5 h-5 text-accent" />
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <Check className="w-5 h-5 text-cream/40" />
                            </div>
                        </div>

                        {/* Row 6 */}
                        <div className="grid grid-cols-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                            <div className="p-5 flex items-center">
                                <p className="text-[15px] text-cream/80 font-medium">Dedicated Project Manager</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <X className="w-5 h-5 text-cream/20" />
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5 bg-accent/5">
                                <Check className="w-5 h-5 text-accent" />
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <Check className="w-5 h-5 text-cream/40" />
                            </div>
                        </div>

                        {/* Row 7 */}
                        <div className="grid grid-cols-4 hover:bg-white/5 transition-colors">
                            <div className="p-5 flex items-center">
                                <p className="text-[15px] text-cream/80 font-medium">Post-Launch Support</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <p className="text-[14px] text-cream/60">1 Month</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5 bg-accent/5">
                                <p className="text-[14px] text-accent font-semibold">3 Months</p>
                            </div>
                            <div className="p-5 text-center flex items-center justify-center border-l border-white/5">
                                <p className="text-[14px] text-cream/60">12+ Months</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
