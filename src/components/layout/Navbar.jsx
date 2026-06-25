import React from 'react';
import { User } from 'lucide-react';

const Navbar = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navItems = [
        { label: 'Dashboard', id: 'dashboard' },
        { label: 'Employees', id: 'employees' },
        { label: 'About', id: 'about' },
    ];

    return (
        <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-1.5 rounded-full bg-white/40 backdrop-blur-xl border border-white/50 shadow-xl shadow-blue-500/5">

            {/* Logo Area */}
            <div className="pl-6 pr-8">
                <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                    NEXUS
                </span>
            </div>

            {/* Nav Links */}
            <div className="flex bg-white/50 rounded-full p-1 border border-white/40">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className="px-6 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-white/50 transition-all duration-300 cursor-pointer"
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            {/* User / Action */}
            <div className="pl-8 pr-2">
                <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2 rounded-full hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20 text-sm font-medium">
                    <span>Admin</span>
                    <User className="w-4 h-4" />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
