import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, PerspectiveCamera, ContactShadows, RoundedBox } from '@react-three/drei';
import { ArrowRight, Smartphone, Cpu, ShieldCheck } from 'lucide-react';
import * as THREE from 'three';

function PhoneScreen({ isLight }: { isLight: boolean }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useEffect(() => {
        const W = 600, H = 1200;
        const DPR = 4; // 4× pixel density for sharp text
        const canvas = document.createElement('canvas');
        canvas.width = W * DPR;
        canvas.height = H * DPR;
        const ctx = canvas.getContext('2d')!;
        ctx.scale(DPR, DPR); // all drawing uses logical W×H coords as before

        // Theme-aware phone screen
        const bg = isLight ? '#ffffff' : '#0a0a0a';
        const fg = isLight ? '#0a0a14' : '#f5f0e8';
        const fgs = isLight ? '#44445a' : '#a0a0ab'; // secondary/sub text
        const acc = isLight ? '#ef4444' : '#c8ff00';
        const R = 60; // corner radius

        // ─── Rounded clip ───────────────────────────────────────────
        ctx.clearRect(0, 0, W, H);
        ctx.beginPath();
        ctx.roundRect(0, 0, W, H, R);
        ctx.clip();

        // Background
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Subtle gradient overlay
        const grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, isLight ? 'rgba(239,68,68,0.04)' : 'rgba(200,255,0,0.06)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // ─── CodexConquer Header ────────────────────────────────────
        // Brand accent bar on top
        ctx.fillStyle = acc;
        ctx.fillRect(0, 0, W, 6);

        // CODEX bold
        ctx.fillStyle = fg;
        ctx.font = '900 52px Inter, Arial Black, sans-serif';
        ctx.fillText('CODEX', 44, 90);

        // ·CONQUER· in accent color
        ctx.fillStyle = acc;
        const cxW = ctx.measureText('CODEX').width;
        ctx.font = '700 52px Inter, Arial, sans-serif';
        ctx.fillText('CONQUER', 44 + cxW + 14, 90);

        // Tagline
        ctx.fillStyle = fgs;
        ctx.font = '400 24px Inter, sans-serif';
        ctx.fillText('MOBILE DEVELOPMENT', 44, 128);

        // Thin separator
        ctx.strokeStyle = isLight ? '#e8e8f0' : '#222230';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(44, 152); ctx.lineTo(W - 44, 152); ctx.stroke();

        // ─── Tech cards with REAL logos ─────────────────────────────
        const techs = [
            { name: 'React Native', sub: 'Cross-Platform', color: '#61DAFB', draw: drawReactLogo },
            { name: 'Flutter', sub: 'Google SDK', color: '#54C5F8', draw: drawFlutterLogo },
            { name: 'Kotlin', sub: 'Android Native', color: '#7F52FF', draw: drawKotlinLogo },
            { name: 'Dart', sub: 'Flutter Language', color: '#00B4AB', draw: drawDartLogo },
            { name: 'Swift', sub: 'iOS Native', color: '#F05138', draw: drawSwiftLogo },
        ];

        techs.forEach((tech, i) => {
            const y = 172 + i * 194;
            const CAH = 175; // card height

            // Card bg with subtle border
            ctx.fillStyle = isLight ? '#ffffff' : '#11111a';
            ctx.beginPath();
            ctx.roundRect(30, y, W - 60, CAH, 22);
            ctx.fill();
            ctx.strokeStyle = tech.color + '40';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(30, y, W - 60, CAH, 22);
            ctx.stroke();

            // Left color accent strip
            ctx.fillStyle = tech.color;
            ctx.beginPath();
            ctx.roundRect(30, y, 7, CAH, [22, 0, 0, 22]);
            ctx.fill();

            // Icon circle bg
            const cx = 110, cy = y + CAH / 2;
            ctx.fillStyle = tech.color + '20';
            ctx.beginPath();
            ctx.arc(cx, cy, 46, 0, Math.PI * 2);
            ctx.fill();

            // Draw the actual logo
            ctx.save();
            ctx.translate(cx, cy);
            tech.draw(ctx, tech.color);
            ctx.restore();

            // Tech name
            ctx.fillStyle = fg;
            ctx.font = '700 40px Inter, sans-serif';
            ctx.fillText(tech.name, 185, y + CAH / 2 - 8);

            // Sub label
            ctx.fillStyle = fgs;
            ctx.font = '400 26px Inter, sans-serif';
            ctx.fillText(tech.sub, 185, y + CAH / 2 + 34);

            // Version badge
            ctx.fillStyle = tech.color + '25';
            ctx.beginPath();
            ctx.roundRect(W - 114, y + 12, 74, 38, 12);
            ctx.fill();
            ctx.fillStyle = tech.color;
            ctx.font = '600 20px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('PRO', W - 77, y + 37);
            ctx.textAlign = 'left';
        });

        // Home indicator pill
        ctx.fillStyle = isLight ? '#d8d8e4' : '#333344';
        ctx.beginPath();
        ctx.roundRect(W / 2 - 65, H - 36, 130, 7, 4);
        ctx.fill();

        const texture = new THREE.CanvasTexture(canvas);
        texture.needsUpdate = true;
        if (meshRef.current) {
            (meshRef.current.material as THREE.MeshBasicMaterial).map = texture;
            (meshRef.current.material as THREE.MeshBasicMaterial).needsUpdate = true;
        }
    }, [isLight]);

    return (
        <mesh ref={meshRef} position={[0, 0, 0.228]}>
            <planeGeometry args={[2.9, 5.85]} />
            <meshBasicMaterial side={THREE.FrontSide} transparent={true} alphaTest={0.5} />
        </mesh>
    );
}

// ─── Logo drawing functions ──────────────────────────────────────────
function drawReactLogo(ctx: CanvasRenderingContext2D, color: string) {
    // Atom: nucleus + 3 orbits
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 3.5;
    [[0], [60], [120]].forEach(([deg]) => {
        ctx.save();
        ctx.rotate((deg * Math.PI) / 180);
        ctx.beginPath();
        ctx.ellipse(0, 0, 28, 11, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    });
}

function drawFlutterLogo(ctx: CanvasRenderingContext2D, color: string) {
    // Flutter F-style diagonal slash
    ctx.fillStyle = color;
    const path = new Path2D('M -18 -30 L 22 -30 L -6 -2 L -26 -2 Z');
    ctx.fill(path);
    const path2 = new Path2D('M -26 4 L -6 4 L 10 20 L -6 36 L -26 36 L -10 20 Z');
    ctx.fill(path2);
}

function drawKotlinLogo(ctx: CanvasRenderingContext2D, color: string) {
    // Kotlin's K-arrow shape
    const grad = ctx.createLinearGradient(-28, -28, 28, 28);
    grad.addColorStop(0, '#C757BC');
    grad.addColorStop(1, color);
    ctx.fillStyle = grad;
    const p = new Path2D('M -28 -28 L 28 -28 L 0 0 L 28 28 L -28 28 Z');
    ctx.fill(p);
}

function drawDartLogo(ctx: CanvasRenderingContext2D, color: string) {
    // Dart's hexagonal shield
    ctx.fillStyle = color;
    const p = new Path2D('M -10 -28 L 18 -14 L 18 14 L -10 28 L -28 14 L -28 -14 Z');
    ctx.fill(p);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    const p2 = new Path2D('M -10 -28 L 18 -14 L 2 0 Z');
    ctx.fill(p2);
}

function drawSwiftLogo(ctx: CanvasRenderingContext2D, color: string) {
    // Swift bird wing shape
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.bezierCurveTo(20, -26, 30, -10, 26, 6);
    ctx.bezierCurveTo(22, 20, 8, 28, -8, 28);
    ctx.bezierCurveTo(-22, 28, -30, 18, -26, 4);
    ctx.bezierCurveTo(-24, -6, -14, -12, -4, -6);
    ctx.bezierCurveTo(4, 0, 8, 10, 2, 18);
    ctx.bezierCurveTo(10, 8, 10, -4, 0, -14);
    ctx.bezierCurveTo(-8, -22, -18, -26, -28, -20);
    ctx.bezierCurveTo(-14, -30, 0, -26, 0, -26);
    ctx.closePath();
    ctx.fill();
}

function PhoneModel({ isLight }: { isLight: boolean }) {
    const outerGroup = useRef<THREE.Group>(null);
    const spinGroup = useRef<THREE.Group>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((_, delta) => {
        if (!spinGroup.current) return;
        spinGroup.current.rotation.y += delta * 0.6;
    });

    const accentColor = isLight ? "#ef4444" : "#c8ff00";

    return (
        <group ref={outerGroup} position={[3, -0.5, 0]} scale={0.88} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
            <Float speed={1.5} rotationIntensity={0} floatIntensity={2}>
                <group ref={spinGroup}>
                    {/* MAIN CHASSIS - Cream */}
                    <RoundedBox args={[3, 6, 0.45]} radius={0.18} smoothness={6}>
                        <meshPhysicalMaterial
                            color="#f5f0e8"
                            roughness={0.15}
                            metalness={0.3}
                            reflectivity={0.8}
                            clearcoat={1}
                            clearcoatRoughness={0.1}
                            envMapIntensity={1.2}
                        />
                    </RoundedBox>

                    {/* SCREEN - Canvas Texture */}
                    <PhoneScreen isLight={isLight} />

                    {/* REAR CAMERA SYSTEM (On the back) */}
                    <group position={[0, 0, -0.23]} rotation={[0, Math.PI, 0]}>
                        {/* Camera Island */}
                        <RoundedBox args={[1.3, 1.4, 0.1]} radius={0.12} position={[0.7, 2.0, 0.05]}>
                            <meshStandardMaterial color="#d4cfc7" metalness={0.5} roughness={0.2} />
                        </RoundedBox>

                        {/* Lens Layout */}
                        {[
                            [0.4, 2.3], [1.0, 2.0], [0.4, 1.7]
                        ].map((pos, i) => (
                            <group key={i} position={[pos[0], pos[1], 0.1]}>
                                <mesh>
                                    <circleGeometry args={[0.26, 32]} />
                                    <meshStandardMaterial color="#222" metalness={1} roughness={0} />
                                </mesh>
                                <mesh position={[0, 0, 0.01]}>
                                    <circleGeometry args={[0.22, 32]} />
                                    <meshPhysicalMaterial
                                        color="#000"
                                        transmission={0.5}
                                        thickness={1}
                                        roughness={0}
                                        metalness={1}
                                    />
                                </mesh>
                                <mesh position={[0.08, 0.08, 0.02]}>
                                    <circleGeometry args={[0.04, 16]} />
                                    <meshStandardMaterial color="#fff" transparent opacity={0.3} />
                                </mesh>
                            </group>
                        ))}

                        {/* Dynamic Flash */}
                        <mesh position={[1.0, 2.38, 0.1]}>
                            <circleGeometry args={[0.08, 16]} />
                            <meshStandardMaterial color="#fffae0" emissive="#fffae0" emissiveIntensity={5} />
                        </mesh>

                        {/* Laser Sensor */}
                        <mesh position={[1.0, 1.62, 0.1]}>
                            <circleGeometry args={[0.05, 16]} />
                            <meshStandardMaterial color="#300" />
                        </mesh>
                    </group>

                    {/* SIDE BUTTONS */}
                    <mesh position={[1.52, 1.2, 0]}>
                        <boxGeometry args={[0.04, 0.8, 0.1]} />
                        <meshStandardMaterial color={isLight ? "#ccc" : "#444"} metalness={1} />
                    </mesh>
                    <mesh position={[-1.52, 1.0, 0]}>
                        <boxGeometry args={[0.04, 0.5, 0.1]} />
                        <meshStandardMaterial color={isLight ? "#ccc" : "#444"} metalness={1} />
                    </mesh>
                    <mesh position={[-1.52, 0.4, 0]}>
                        <boxGeometry args={[0.04, 0.5, 0.1]} />
                        <meshStandardMaterial color={isLight ? "#ccc" : "#444"} metalness={1} />
                    </mesh>
                </group>
            </Float>

            {/* LIGHTING & AURA */}
            <pointLight position={[0, 0, 1]} distance={4} intensity={hovered ? 5 : 2} color={accentColor} />
            <spotLight position={[3, 5, 5]} angle={0.4} intensity={2} penumbra={1} castShadow />

        </group>
    );
}

function CameraRig() {
    const { camera, size } = useThree();

    useEffect(() => {
        if (!('fov' in camera)) return;
        const aspect = size.width / size.height;
        // Fit the 3D phone fully within the viewport (no cropping) with a small margin.
        // Phone chassis is ~3 (w) x 6 (h) in world units.
        const phoneW = 3;
        const phoneH = 6;

        const vFovRad = (camera.fov * Math.PI) / 180;
        const tan = Math.tan(vFovRad / 2);

        // Desired portion of the screen occupied by the phone.
        // Slightly smaller on wide screens so text can breathe.
        const fillH = aspect >= 1.1 ? 0.78 : 0.86;
        const fillW = aspect >= 1.1 ? 0.55 : 0.78;

        const zForHeight = (phoneH / fillH) / (2 * tan);
        const zForWidth = ((phoneW / fillW) / aspect) / (2 * tan);
        const z = Math.max(zForHeight, zForWidth);

        camera.position.set(0, 0, z);
        camera.updateProjectionMatrix();
    }, [camera, size.width, size.height]);

    return null;
}

const typewriterWords = ['EXPERIENCES', 'BRANDS', 'PLATFORMS', 'PRODUCTS'];

export default function AppDevHero() {
    const [wordIndex, setWordIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [isLight, setIsLight] = useState(() => {
        if (typeof window !== 'undefined') {
            return document.documentElement.classList.contains('theme-light');
        }
        return false;
    });

    useEffect(() => {
        const root = document.documentElement;
        const observer = new MutationObserver(() => setIsLight(root.classList.contains('theme-light')));
        observer.observe(root, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const currentWord = typewriterWords[wordIndex];
        const isWordComplete = displayText === currentWord && !isDeleting;
        const typingSpeed = isDeleting ? 60 : 120;
        const delay = isWordComplete ? 1000 : typingSpeed;

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                if (displayText.length < currentWord.length) setDisplayText(currentWord.slice(0, displayText.length + 1));
                else setIsDeleting(true);
            } else {
                if (displayText.length > 0) setDisplayText(currentWord.slice(0, displayText.length - 1));
                else {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % typewriterWords.length);
                }
            }
        }, delay);
        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, wordIndex]);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const spring = { stiffness: 60, damping: 20 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), spring);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), spring);

    const accentColor = isLight ? "#ef4444" : "#c8ff00";

    const handleMouseMove = (e: React.MouseEvent) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    return (
        <section
            className={`relative min-h-screen overflow-hidden pt-20 ${isLight ? 'bg-white' : 'bg-ink'}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
        >
            {/* Full-screen 3D Background */}
            <div className="absolute inset-0 z-0">
                {!isLight && <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,255,0,0.03)_0%,transparent_70%)] pointer-events-none" />}
                <Canvas className="w-full h-full" shadows dpr={[1, 2]}>
                    <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={40} />
                    <CameraRig />
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                    <pointLight position={[-10, -10, -10]} intensity={1} color={accentColor} />

                    <PhoneModel isLight={isLight} />

                    <ContactShadows
                        position={[0, -3.5, 0]}
                        opacity={0.4}
                        scale={10}
                        blur={2}
                        far={4.5}
                    />
                </Canvas>
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 min-h-[calc(100vh-5rem)] flex items-center">
                {/* Text Content */}
                <div className="max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-px bg-accent" />
                            <span className="text-accent text-xs font-bold uppercase tracking-[0.3em]">Next-Gen Mobile Solutions</span>
                        </div>

                        <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' } as React.CSSProperties}>
                            <h1 className="text-[clamp(2rem,5vw,5.5rem)] font-black leading-[0.92] tracking-tight text-cream mb-8">
                                {[
                                    { text: 'WE BUILD', cls: '' },
                                    { text: 'DIGITAL', cls: 'text-accent italic' },
                                    { text: displayText, cls: '' },
                                    { text: 'THAT SCALE', cls: 'text-cream/30' },
                                ].map((line, i) => (
                                    <div key={i} className="overflow-hidden">
                                        <motion.span
                                            className={`block ${line.cls} ${i === 2 ? 'min-h-[1.1em]' : ''}`}
                                            initial={{ y: '110%', opacity: 0 }}
                                            animate={{ y: '0%', opacity: 1 }}
                                            transition={{ delay: 0.35 + i * 0.13, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            {line.text}
                                            {i === 2 && <span className="animate-pulse">|</span>}
                                        </motion.span>
                                    </div>
                                ))}
                            </h1>
                        </motion.div>

                        <p className="text-cream/50 text-lg leading-relaxed max-w-lg mb-10">
                            Pushing the boundaries of mobile technology. We build high-performance,
                            native-feeling applications that scale with your business and delight your users.
                        </p>

                        <div className="flex flex-wrap gap-5">
                            <motion.button
                                whileHover={{ scale: 1.05, backgroundColor: isLight ? '#dc2626' : '#b3e600' }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 bg-accent text-ink font-bold uppercase tracking-wider rounded-sm flex items-center gap-2 transition-colors"
                            >
                                Start Your Project <ArrowRight className="w-4 h-4" />
                            </motion.button>
                        </div>

                        {/* Feature Tags */}
                        <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/10">
                            {[
                                { Icon: Smartphone, text: 'Native Perf' },
                                { Icon: Cpu, text: 'AI Integrated' },
                                { Icon: ShieldCheck, text: 'Secure Core' }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-cream/40">
                                    <item.Icon className="w-5 h-5 text-accent" />
                                    <span className="text-xs font-bold uppercase tracking-widest">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
