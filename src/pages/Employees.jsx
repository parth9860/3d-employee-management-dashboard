import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MoreVertical, Mail, Phone, Loader, Plus } from 'lucide-react';

const Employees = () => {
    const [employees, setEmployees] = useState([
        { id: 1, name: 'Sarah Connor', role: 'Security Chief', email: 'sarah@nexus.corp', location: 'HQ', status: 'Active' },
        { id: 2, name: 'Adrian Chen', role: 'Visual Director', email: 'adrian@nexus.corp', location: 'Remote', status: 'Active' },
        { id: 3, name: 'Elena Fisher', role: 'Lead Architect', email: 'elena@nexus.corp', location: 'London', status: 'On Leave' },
        { id: 4, name: 'Marcus Fen', role: 'Logistics', email: 'marcus@nexus.corp', location: 'Berlin', status: 'Inactive' },
        { id: 5, name: 'Julia Chang', role: 'HR Manager', email: 'julia@nexus.corp', location: 'HQ', status: 'Active' },
    ]);
    const [loading, setLoading] = useState(false);

    /* Backend fetch disabled for demo performance
    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/employees');
                const data = await response.json();
                setEmployees(data);
            } catch (error) {
                console.error('Error fetching employees:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchEmployees();
    }, []); 
    */

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen text-blue-600">
                <Loader className="animate-spin w-8 h-8" />
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen pt-32 px-12 md:px-24 pb-12"
        >
            <div className="flex justify-between items-end mb-10 relative z-10">
                <div>
                    <h2 className="text-5xl font-bold text-slate-900 tracking-tight mb-2">Team</h2>
                    <p className="text-slate-500 text-lg">Manage your organization's greatest asset.</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2">
                    <Plus className="w-5 h-5" /> Add Employee
                </button>
            </div>

            <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/5 relative z-10">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-indigo-100 text-slate-500 text-sm">
                            <th className="p-6 font-semibold uppercase tracking-wider">Employee</th>
                            <th className="p-6 font-semibold uppercase tracking-wider">Role</th>
                            <th className="p-6 font-semibold uppercase tracking-wider">Status</th>
                            <th className="p-6 font-semibold uppercase tracking-wider">Contact</th>
                            <th className="p-6 font-semibold uppercase tracking-wider text-right"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map((emp) => (
                            <tr key={emp.id} className="border-b border-indigo-50/50 hover:bg-white/50 transition-colors group">
                                <td className="p-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-blue-700 font-bold text-lg border border-white shadow-sm">
                                            {emp.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900 text-lg">{emp.name}</p>
                                            <p className="text-sm text-slate-500">{emp.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <span className="text-slate-700 font-medium bg-slate-100 px-3 py-1 rounded-full text-sm">
                                        {emp.role}
                                    </span>
                                </td>
                                <td className="p-6">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${emp.status === 'Active' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' :
                                        emp.status === 'Inactive' ? 'bg-slate-100 text-slate-600 border-slate-200' :
                                            'bg-amber-100 text-amber-700 border-amber-200'
                                        }`}>
                                        {emp.status}
                                    </span>
                                </td>
                                <td className="p-6">
                                    <div className="flex gap-3 text-slate-400">
                                        <button className="hover:text-blue-600 hover:bg-blue-50 p-2 rounded-full transition-colors"><Mail className="w-5 h-5" /></button>
                                        <button className="hover:text-blue-600 hover:bg-blue-50 p-2 rounded-full transition-colors"><Phone className="w-5 h-5" /></button>
                                    </div>
                                </td>
                                <td className="p-6 text-right">
                                    <button className="text-slate-400 hover:text-slate-800 p-2 hover:bg-slate-100 rounded-full transition-all">
                                        <MoreVertical className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
};

export default Employees;
