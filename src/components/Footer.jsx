import React from 'react';

const Footer = () => {
    return (
        <footer className="py-8 w-full border-t border-white/5 bg-background relative z-10">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-text-muted text-sm text-center md:text-left">
                    &copy; {new Date().getFullYear()} Meet Pokal. Built with React & Tailwind CSS.
                </p>

                <div className="flex gap-6 text-sm font-medium text-text-muted">
                    <a href="https://github.com/meetrpokal" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
                    <a href="https://www.linkedin.com/in/meetrpokal/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                    <a href="https://leetcode.com/u/Meet_Pokal_7223/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LeetCode</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
