import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useThemeEffect } from '@/context/ThemeContext';
import InteractiveLamp from './InteractiveLamp';

const Hero = () => {
    const { isLightOn } = useThemeEffect();
    const { scrollY } = useScroll();

    // Parallax values for subtle movement
    const y1 = useTransform(scrollY, [0, 500], [0, -50]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className={`relative w-full min-h-screen flex items-center overflow-hidden transition-all duration-1000 ${isLightOn ? 'bg-ivory-white text-cosmic-blue' : 'bg-cosmic-blue text-ivory-white'
            }`}>
            {/* Background Decorative Element */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className={`absolute top-0 left-0 w-full h-full ${isLightOn ? 'bg-[radial-gradient(circle_at_20%_30%,rgba(255,191,0,0.05)_0%,transparent_50%)]' : 'bg-[radial-gradient(circle_at_20%_30%,rgba(255,191,0,0.1)_0%,transparent_50%)]'
                    }`} />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0">

                    {/* Left Side: Value Proposition (60%) */}
                    <motion.div
                        style={{ y: y1, opacity }}
                        className="w-full lg:w-[60%] text-left"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        >
                            <span className="text-radiant-amber text-sm font-black tracking-[0.3em] uppercase mb-4 block">
                                Aydınlatmanın Geleceği
                            </span>
                            <h1 className={`text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 transition-colors duration-1000 ${isLightOn ? 'text-cosmic-blue' : 'text-ivory-white'
                                }`}>
                                Evinizdeki Işığı <br />
                                <span className="text-radiant-amber">Yerçekiminden Özgür Bırakın.</span>
                            </h1>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className={`max-w-xl text-lg md:text-xl mb-12 font-light leading-relaxed transition-colors duration-1000 ${isLightOn ? 'text-cosmic-blue/70' : 'text-ivory-white/70'
                                }`}
                        >
                            Premium aydınlatma ve akıllı ev aksesuarları, profesyonel kurulum ile tek bir dokunuşla kapınızda. Teknolojiyi ve estetiği yaşam alanlarınıza entegre ediyoruz.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="flex flex-wrap items-center gap-6"
                        >
                            <button
                                onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
                                className="px-10 py-5 bg-radiant-amber text-cosmic-blue font-black uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-transform shadow-[0_20px_40px_rgba(255,191,0,0.2)] active:scale-95"
                            >
                                Koleksiyonu Keşfet
                            </button>
                            <button
                                onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })}
                                className={`px-10 py-5 font-black uppercase tracking-widest text-xs rounded-full border transition-all hover:bg-white/5 active:scale-95 ${isLightOn ? 'border-cosmic-blue/20 text-cosmic-blue' : 'border-ivory-white/20 text-ivory-white'
                                    }`}
                            >
                                Hizmetlerimiz
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Right Side: Interactive Lamp (40%) */}
                    <div className="w-full lg:w-[40%] flex justify-end relative overflow-visible h-full min-h-[600px] lg:min-h-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
                            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="relative z-20 w-full flex justify-center lg:justify-end animate-float"
                        >
                            <InteractiveLamp />
                        </motion.div>

                        {/* Decorative background glow for the lamp */}
                        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] blur-[100px] rounded-full pointer-events-none transition-all duration-1000 ${isLightOn ? 'bg-radiant-amber/10' : 'bg-radiant-amber/5'
                            }`} />
                    </div>

                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30 text-[10px] uppercase font-black tracking-[0.3em]"
            >
                Keşfetmek için kaydırın
            </motion.div>
        </section>
    );
};

export default Hero;
