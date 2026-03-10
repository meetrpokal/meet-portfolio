import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-24 relative">
            <div className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl font-bold mb-12 text-center">About <span className="text-gradient">Me</span></h2>

                    <div className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />

                        <p className="text-lg md:text-xl text-text-muted leading-relaxed mb-8">
                            I am a passionate Computer Science student and Full Stack Developer from India.
                            My journey involves a strong foundation in Data Structures and Algorithms combined with
                            a focus on building robust, scalable web applications. I thrive on problem-solving
                            and constantly learning new technologies.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-text-muted">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white text-lg">Location</h3>
                                    <p>Ahmedabad, Gujarat, India</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                                    <GraduationCap size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white text-lg">Education</h3>
                                    <p>B.Tech in Computer Science and Engineering</p>
                                    <p className="text-sm">Nirma University (2023 – 2027)</p>
                                    <p className="text-sm font-medium mt-1 text-primary">CGPA: 8.28</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
