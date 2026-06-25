import React from 'react';
import { Users, Briefcase, DollarSign, TrendingUp, Activity, UserPlus, AlertCircle } from 'lucide-react';
import Card from '../../components/Card';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

const AdminDashboard = () => {
    // Mock data
    const stats = [
        { icon: Users, label: 'Total Employees', value: '248', change: '+12%', color: '#6366f1' },
        { icon: Briefcase, label: 'Active Projects', value: '42', change: '+8%', color: '#8b5cf6' },
        { icon: DollarSign, label: 'Revenue', value: '$124K', change: '+23%', color: '#3b82f6' },
        { icon: TrendingUp, label: 'Growth Rate', value: '18.2%', change: '+5%', color: '#10b981' }
    ];

    const recentActivities = [
        { user: 'Sarah Johnson', action: 'created new employee account', time: '5 min ago' },
        { user: 'Mike Chen', action: 'updated company settings', time: '15 min ago' },
        { user: 'Emily Davis', action: 'generated payroll report', time: '1 hour ago' },
        { user: 'Admin', action: 'approved 5 leave requests', time: '2 hours ago' }
    ];

    const lineChartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Employee Growth',
                data: [180, 195, 210, 225, 235, 248],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4
            }
        ]
    };

    const barChartData = {
        labels: ['IT', 'HR', 'Sales', 'Marketing', 'Finance'],
        datasets: [
            {
                label: 'Employees by Department',
                data: [65, 42, 58, 38, 45],
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)',
                    'rgba(139, 92, 246, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)'
                ]
            }
        ]
    };

    const doughnutChartData = {
        labels: ['Completed', 'In Progress', 'Pending'],
        datasets: [
            {
                data: [28, 10, 4],
                backgroundColor: ['#10b981', '#6366f1', '#f59e0b']
            }
        ]
    };

    return (
        <div style={{ padding: 'var(--spacing-xl)' }}>
            {/* Header */}
            <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
                <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>
                    Admin Dashboard
                </h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    Welcome back! Here's what's happening with your organization.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4" style={{ gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-2xl)' }}>
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={index} gradient>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-sm)' }}>
                                        {stat.label}
                                    </p>
                                    <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 'var(--spacing-xs)' }}>
                                        {stat.value}
                                    </h3>
                                    <span className="badge badge-success">{stat.change} from last month</span>
                                </div>
                                <div
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: 'var(--radius-md)',
                                        background: `linear-gradient(135deg, ${stat.color}, ${stat.color}dd)`,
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

            {/* Charts Row */}
            <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-2xl)' }}>
                <Card style={{ gridColumn: 'span 2' }}>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Employee Growth Trend</h3>
                    <Line data={lineChartData} options={{ responsive: true, maintainAspectRatio: true }} />
                </Card>

                <Card>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Project Status</h3>
                    <Doughnut data={doughnutChartData} options={{ responsive: true, maintainAspectRatio: true }} />
                </Card>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-lg)' }}>
                <Card style={{ gridColumn: 'span 2' }}>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Department Distribution</h3>
                    <Bar data={barChartData} options={{ responsive: true, maintainAspectRatio: true }} />
                </Card>

                <Card>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Recent Activity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                        {recentActivities.map((activity, index) => (
                            <div
                                key={index}
                                style={{
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--color-bg-secondary)',
                                    borderLeft: '3px solid var(--color-primary-start)'
                                }}
                            >
                                <p style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '4px' }}>
                                    {activity.user}
                                </p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                                    {activity.action}
                                </p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>
                                    {activity.time}
                                </p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;
