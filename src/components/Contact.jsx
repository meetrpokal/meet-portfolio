import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, ExternalLink } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 top-1/2 left-0 w-full h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="glass-card p-12 md:p-16 rounded-[3rem] text-center border-white/10"
                >
                    <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-8">
                        <Mail className="text-primary" size={32} />
                    </div>

                    <h2 className="text-5xl font-extrabold mb-6 tracking-tight">Let's <span className="text-gradient">Connect</span></h2>
                    <p className="text-xl text-text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
                        I'm currently exploring new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <a
                            href="mailto:meetrpokal@gmail.com"
                            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-background px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
                        >
                            <Mail size={20} />
                            Say Hello
                        </a>

                        <a
                            href="https://github.com/meetrpokal"
                            target="_blank"
                            rel="noreferrer"
                            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-surface hover:bg-surface/80 text-white px-8 py-4 rounded-full font-bold border border-white/10 hover:border-white/20 transition-all"
                        >
                            <Github size={20} />
                            GitHub
                        </a>

                        <a
                            href="https://www.linkedin.com/in/meetrpokal/"
                            target="_blank"
                            rel="noreferrer"
                            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-surface hover:bg-surface/80 text-white px-8 py-4 rounded-full font-bold border border-white/10 hover:border-white/20 transition-all"
                        >
                            <Linkedin size={20} />
                            LinkedIn
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
