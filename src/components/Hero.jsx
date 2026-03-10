import React from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
            {/* Background Animated Blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-50 animate-blob" />
            <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-50 animate-blob animation-delay-2000" />
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-50 animate-blob animation-delay-4000" />

            <div className="text-center relative z-10 w-full px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse-slow"
                />

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="inline-block mb-6 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-text shadow-xl shadow-primary/10"
                >
                    <span className="flex items-center gap-2 text-sm font-medium tracking-wide">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        Available for new opportunities
                    </span>
                </motion.div>

                <motion.h1
                    className="text-6xl md:text-8xl font-extrabold tracking-tight mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    Hi, I'm <br className="md:hidden" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient-x">
                        Meet Pokal
                    </span>
                </motion.h1>

                <motion.h2
                    className="text-xl md:text-3xl font-medium text-text-muted mb-10 max-w-2xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                >
                    Computer Science Student | Full Stack Developer | DSA Enthusiast
                </motion.h2>

                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                >
                    <a href="#projects" className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-full p-[1px] font-bold text-white transition-all hover:scale-105 active:scale-95">
                        <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-shimmer" />
                        <span className="relative flex items-center gap-2 rounded-full bg-background px-8 py-4 transition-all group-hover:bg-opacity-0">
                            View My Work
                            <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                        </span>
                    </a>

                    <a href="/resume.pdf" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-surface hover:bg-white hover:text-background text-white px-8 py-4 rounded-full font-bold border border-white/10 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-white/20 active:scale-95">
                        Download Resume
                        <Download size={20} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
