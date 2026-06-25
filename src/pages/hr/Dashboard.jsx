import React from 'react';
import { Users, Calendar, DollarSign, FileText, Clock, CheckCircle } from 'lucide-react';
import Card from '../../components/Card';
import { Bar, Line } from 'react-chartjs-2';

const HRDashboard = () => {
    const stats = [
        { icon: Users, label: 'Total Employees', value: '248', color: '#6366f1' },
        { icon: Calendar, label: 'Pending Leaves', value: '12', color: '#f59e0b' },
        { icon: Clock, label: 'Late Arrivals', value: '8', color: '#ef4444' },
        { icon: CheckCircle, label: 'On Time', value: '228', color: '#10b981' }
    ];

    const pendingApprovals = [
        { name: 'John Doe', type: 'Sick Leave', days: '3 days', date: 'Jan 28 - Jan 30' },
        { name: 'Jane Smith', type: 'Casual Leave', days: '1 day', date: 'Jan 29' },
        { name: 'Mike Johnson', type: 'Work From Home', days: '2 days', date: 'Feb 1 - Feb 2' }
    ];

    const attendanceData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        datasets: [
            {
                label: 'Present',
                data: [235, 240, 238, 242, 228],
                backgroundColor: 'rgba(16, 185, 129, 0.8)'
            },
            {
                label: 'Absent',
                data: [13, 8, 10, 6, 20],
                backgroundColor: 'rgba(239, 68, 68, 0.8)'
            }
        ]
    };

    return (
        <div style={{ padding: 'var(--spacing-xl)' }}>
            <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
                <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>
                    HR Dashboard
                </h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    Manage employees, attendance, and payroll efficiently.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4" style={{ gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-2xl)' }}>
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={index} gradient>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-sm)' }}>
                                        {stat.label}
                                    </p>
                                    <h3 style={{ fontSize: '2rem', fontWeight: 700 }}>{stat.value}</h3>
                                </div>
                                <div
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: 'var(--radius-md)',
                                        background: stat.color,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white'
                                    }}
                                >
                                    <Icon size={24} />
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-lg)' }}>
                <Card style={{ gridColumn: 'span 2' }}>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Weekly Attendance</h3>
                    <Bar data={attendanceData} options={{ responsive: true }} />
                </Card>

                <Card>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Pending Approvals</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                        {pendingApprovals.map((approval, index) => (
                            <div
                                key={index}
                                style={{
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--color-bg-secondary)',
                                    border: '1px solid var(--color-border)'
                                }}
                            >
                                <p style={{ fontWeight: 600, marginBottom: '4px' }}>{approval.name}</p>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                                    {approval.type} - {approval.days}
                                </p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>{approval.date}</p>
                                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-sm)' }}>
                                    <button className="btn btn-primary btn-sm">Approve</button>
                                    <button className="btn btn-outline btn-sm">Reject</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default HRDashboard;
