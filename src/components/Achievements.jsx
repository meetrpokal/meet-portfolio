import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Code, Target, Award } from 'lucide-react';

const Achievements = () => {
    return (
        <section id="achievements" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-background/50 backdrop-blur-3xl -z-10" />
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">Milestones & <span className="text-gradient">Achievements</span></h2>
                    <p className="text-text-muted">A testament to continuous learning and problem-solving</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="glass-card p-8 rounded-3xl flex items-center gap-6 group hover:translate-x-2 transition-transform cursor-default">
                            <div className="p-4 bg-orange-500/10 rounded-2xl text-orange-500 group-hover:bg-orange-500/20 transition-colors">
                                <Code size={36} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">300+ Problems</h3>
                                <p className="text-text-muted">Solved on LeetCode focusing on advanced Data Structures and Algorithms</p>
                            </div>
                        </div>

                        <div className="glass-card p-8 rounded-3xl flex items-center gap-6 group hover:translate-x-2 transition-transform cursor-default">
                            <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-500 group-hover:bg-blue-500/20 transition-colors">
                                <Target size={36} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">1602 Rating</h3>
                                <p className="text-text-muted">Achieved competitive rating in LeetCode contests</p>
                            </div>
                        </div>

                        <div className="glass-card p-8 rounded-3xl flex items-center gap-6 group hover:translate-x-2 transition-transform cursor-default">
                            <div className="p-4 bg-green-500/10 rounded-2xl text-green-500 group-hover:bg-green-500/20 transition-colors">
                                <Award size={36} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">C++ Expertise</h3>
                                <p className="text-text-muted">Strong algorithmic problem-solving capabilities utilizing C++</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex justify-center"
                    >
                        {/* LeetCode Stats Visualization */}
                        <div className="relative w-full max-w-md">
                            <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full" />
                            <div className="glass-card p-8 rounded-[2rem] relative z-10 border border-white/10 shadow-2xl">
                                <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                                    <div className="flex items-center gap-3">
                                        <Trophy className="text-yellow-500" size={28} />
                                        <span className="text-xl font-bold text-white">LeetCode Stats</span>
                                    </div>
                                    <a href="https://leetcode.com/u/Meet_Pokal_7223/" target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">View Profile</a>
                                </div>

                                {/* Mock Leetcode Chart UI */}
                                <div className="flex flex-col gap-6">
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1">
                                            <div className="flex justify-between mb-2">
                                                <span className="text-sm font-medium text-green-400">Easy</span>
                                                <span className="text-sm text-text-muted">136<span className="text-gray-600">/930</span></span>
                                            </div>
                                            <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
                                                <div className="h-full bg-green-400 rounded-full" style={{ width: '14.6%' }} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex-1">
                                            <div className="flex justify-between mb-2">
                                                <span className="text-sm font-medium text-yellow-400">Medium</span>
                                                <span className="text-sm text-text-muted">170<span className="text-gray-600">/2022</span></span>
                                            </div>
                                            <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
                                                <div className="h-full bg-yellow-400 rounded-full" style={{ width: '8.4%' }} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex-1">
                                            <div className="flex justify-between mb-2">
                                                <span className="text-sm font-medium text-red-500">Hard</span>
                                                <span className="text-sm text-text-muted">31<span className="text-gray-600">/913</span></span>
                                            </div>
                                            <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
                                                <div className="h-full bg-red-500 rounded-full" style={{ width: '3.3%' }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-sm">
                                    <div className="text-center">
                                        <p className="text-text-muted mb-1">Total Solved</p>
                                        <p className="text-2xl font-bold text-white">300<span className="text-primary">+</span></p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-text-muted mb-1">Contest Rating</p>
                                        <p className="text-2xl font-bold text-white">1602</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
