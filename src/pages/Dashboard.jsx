import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Users, Shield, Zap } from 'lucide-react';
import uiVideo from '../assets/ui_background_video.mp4';

const GlassCard = ({ title, icon: Icon, children }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl p-8 relative overflow-hidden group shadow-xl shadow-blue-900/5"
    >
        <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
            <Icon className="w-24 h-24 text-blue-600" />
        </div>

        <h3 className="text-xl font-medium text-slate-800 mb-2 relative z-10">{title}</h3>
        <div className="relative z-10">
            {children}
        </div>
    </motion.div>
);

const Dashboard = () => {
    return (
        <div className="min-h-screen pt-32 px-12 md:px-24 flex flex-col justify-between pb-12">

            {/* Hero Section */}
            <section className="max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="flex items-center gap-4 mb-6">
                        <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium border border-blue-200">
                            Version 2.0 Live
                        </span>
                    </div>

                    <h1 className="text-7xl md:text-8xl font-bold tracking-tighter text-slate-900 leading-tight mb-8">
                        Employee <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Management</span> <br />
                        System.
                    </h1>

                    <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
                        Experience the next generation of workforce management.
                        Seamless, secure, and beautifully designed for modern teams.
                    </p>

                    <div className="mt-8 relative inline-block rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20 border border-white/50">
                        <video
                            src={uiVideo}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full max-w-xs h-32 object-cover opacity-90"
                        />
                        <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
                        <div className="absolute bottom-2 left-3 text-white text-xs font-medium bg-black/30 px-2 py-0.5 rounded backdrop-blur-sm">
                            System Live
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Glass Cards - Bottom Stats */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 z-10">
                <GlassCard title="Total Staff" icon={Users}>
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-bold text-slate-900">1,234</span>
                        <span className="text-emerald-600 flex items-center text-sm font-medium mb-1">
                            +12% <ArrowUpRight className="w-4 h-4" />
                        </span>
                    </div>
                    <p className="text-slate-500 text-sm mt-2">Active employees across 4 regions.</p>
                </GlassCard>

                <GlassCard title="Security Status" icon={Shield}>
                    <div className="flex items-center gap-3 mt-1">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
                        <span className="text-2xl font-bold text-slate-900">Optimal</span>
                    </div>
                    <p className="text-slate-500 text-sm mt-3">All systems operational. No threats detected.</p>
                </GlassCard>

                <GlassCard title="Performance" icon={Zap}>
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-bold text-slate-900">98.5%</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-4 overflow-hidden">
                        <div className="bg-blue-600 h-full w-[98.5%] rounded-full shadow-[0_0_10px_#2563eb]"></div>
                    </div>
                    <p className="text-slate-500 text-sm mt-2">System efficiency rating.</p>
                </GlassCard>
            </section>

        </div>
    );
};

export default Dashboard;
