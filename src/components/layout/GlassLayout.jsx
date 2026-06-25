import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const GlassLayout = () => {
    return (
        <div className="min-h-screen text-slate-800 font-sans selection:bg-blue-200">
            <Navbar />
            <main className="w-full min-h-screen relative z-10">
                <Outlet />
            </main>
        </div>
    );
};

export default GlassLayout;
