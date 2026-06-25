import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Award, ShieldCheck } from 'lucide-react';
import officeBg from '../assets/office-bg.png';

const About = () => {
    return (
        <div className="min-h-screen pt-32 px-12 md:px-24 pb-12 text-slate-800">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-6xl mx-auto"
            >
                <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">About Nexus</span>
                <h1 className="text-6xl md:text-7xl font-bold mt-4 mb-8 leading-tight">
                    Redefining the <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Future of Work.</span>
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-16">
                    <div className="space-y-8">
                        <p className="text-xl text-slate-600 leading-relaxed">
                            At Nexus, we believe that technology should be an extension of human potential.
                            Our systems serve over 500 enterprise clients worldwide, securing digital assets and streamlining workforce management with unparalleled elegance.
                        </p>

                        <div className="flex gap-8 border-t border-slate-200 pt-8">
                            <div>
                                <h3 className="text-4xl font-bold text-slate-900">10k+</h3>
                                <p className="text-slate-500">Active Users</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-slate-900">99.9%</h3>
                                <p className="text-slate-500">Uptime</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-slate-900">24/7</h3>
                                <p className="text-slate-500">Global Support</p>
                            </div>
                        </div>

                        <button className="flex items-center gap-3 text-lg font-medium text-slate-900 border-b border-slate-900 pb-1 hover:text-blue-600 hover:border-blue-600 transition-all w-fit">
                            Read our full story <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20 group">
                        <img src={officeBg} alt="Modern Office" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            <p className="font-bold text-lg">Nexus HQ</p>
                            <p className="text-white/80 text-sm">San Francisco, CA</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
                    {[
                        { icon: Globe, title: "Global Reach", desc: "Connecting teams across 4 continents seamlessly." },
                        { icon: ShieldCheck, title: "Bank-Grade Security", desc: "Your data is protected by state-of-the-art encryption." },
                        { icon: Award, title: "Award Winning", desc: "Recognized as the #1 HR Tech Solution in 2025." }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white/40 backdrop-blur-xl border border-white/60 p-8 rounded-2xl hover:bg-white/60 transition-colors">
                            <item.icon className="w-10 h-10 text-blue-600 mb-6" />
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                            <p className="text-slate-500">{item.desc}</p>
                        </div>
                    ))}
                </div>

            </motion.div>
        </div>
    );
};

export default About;
