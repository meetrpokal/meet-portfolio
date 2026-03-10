import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Activity, Box, Database } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "Smart Inventory Tracker",
            description: "An intelligent inventory management and tracking system with real-time analytics and pathfinding capabilities.",
            features: [
                "Add/remove inventory & expiry tracking",
                "Low stock alerts & CSV export",
                "Visualization using Chart.js",
                "Shortest path algorithm using Dijkstra",
            ],
            tags: ["C++", "Python Flask", "HTML/CSS", "JavaScript", "Bootstrap", "Chart.js"],
            github: "https://github.com/meetrpokal/smart-inventory-tracker",
            icon: <Activity size={24} className="text-blue-400" />
        },
        {
            title: "BookStore MERN App",
            description: "A full-stack bookstore management system allowing performant CRUD operations, with robust backend architecture.",
            features: [
                "Full-stack MERN integration",
                "RESTful API endpoints",
                "Real-time data synchronization",
                "Seamless UI/UX",
            ],
            tags: ["React", "Node.js", "Express.js", "MongoDB", "Mongoose", "Axios"],
            github: "https://github.com/meetrpokal/BookStore",
            icon: <Database size={24} className="text-purple-400" />
        },
        {
            title: "Candy Box Game",
            description: "A C++ console-based interactive game where players catch falling candies.",
            features: [
                "Keyboard input control",
                "Smooth terminal animations",
                "Object-oriented design patterns",
            ],
            tags: ["C++", "Console UI", "OOP"],
            github: "https://github.com/meetrpokal/candy-games",
            icon: <Box size={24} className="text-pink-400" />
        }
    ];

    return (
        <section id="projects" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
                    <p className="text-text-muted">Explore some of my recent work</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="glass-card rounded-3xl overflow-hidden group hover:border-primary/50 transition-colors duration-500"
                        >
                            <div className="p-8 pb-0 flex justify-between items-start mb-6">
                                <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center border border-white/5">
                                    {project.icon}
                                </div>
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-text-muted hover:text-white transition-colors"
                                >
                                    <Github size={24} />
                                </a>
                            </div>

                            <div className="px-8 pb-8">
                                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-text-muted text-sm leading-relaxed mb-6 h-20">
                                    {project.description}
                                </p>

                                <div className="mb-6">
                                    <h4 className="text-xs uppercase tracking-wider text-text font-semibold mb-3">Key Features:</h4>
                                    <ul className="text-sm text-text-muted space-y-2 relative h-28">
                                        {project.features.map(feature => (
                                            <li key={feature} className="flex items-start gap-2">
                                                <span className="text-primary mt-1">•</span> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                                    {project.tags.map(tag => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
