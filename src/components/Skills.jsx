import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Wrench, Brain } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            icon: <Code2 className="text-blue-400" size={32} />,
            skills: ["C++", "Java", "Python", "JavaScript", "HTML", "CSS"],
        },
        {
            title: "Core Knowledge",
            icon: <Brain className="text-purple-400" size={32} />,
            skills: [
                "Data Structures and Algorithms",
                "Computer Networks",
                "Operating Systems",
                "Object Oriented Programming",
            ],
        },
        {
            title: "Tools & Environments",
            icon: <Wrench className="text-green-400" size={32} />,
            skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
        },
        {
            title: "Databases",
            icon: <Database className="text-yellow-400" size={32} />,
            skills: ["SQL", "MongoDB"],
        },
    ];

    return (
        <section id="skills" className="py-24 relative">
            <div className="max-w-6xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold">Tech <span className="text-gradient">Stack</span> & Skills</h2>
                    <p className="mt-4 text-text-muted">A comprehensive overview of my technical toolkit.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300"
                        >
                            <div className="mb-6 mx-auto w-16 h-16 bg-surface rounded-2xl flex items-center justify-center shadow-inner">
                                {category.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-white text-center">{category.title}</h3>
                            <ul className="space-y-3">
                                {category.skills.map(skill => (
                                    <li key={skill} className="text-text-muted text-center text-sm font-medium tracking-wide">
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
