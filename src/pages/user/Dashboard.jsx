import React from 'react';
import { Briefcase, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import Card from '../../components/Card';

const UserDashboard = () => {
    const stats = [
        { icon: Briefcase, label: 'Active Projects', value: '5', color: '#6366f1' },
        { icon: Clock, label: 'Pending Tasks', value: '12', color: '#f59e0b' },
        { icon: CheckCircle, label: 'Completed', value: '28', color: '#10b981' },
        { icon: AlertCircle, label: 'Open Tickets', value: '3', color: '#ef4444' }
    ];

    const projects = [
        { name: 'Website Redesign', progress: 75, status: 'On Track', dueDate: 'Feb 15, 2026' },
        { name: 'Mobile App Development', progress: 45, status: 'In Progress', dueDate: 'Mar 1, 2026' },
        { name: 'Marketing Campaign', progress: 90, status: 'Almost Done', dueDate: 'Jan 31, 2026' }
    ];

    const recentTickets = [
        { id: '#1234', subject: 'Login issue on mobile', status: 'Open', priority: 'High' },
        { id: '#1235', subject: 'Feature request: Dark mode', status: 'In Progress', priority: 'Medium' },
        { id: '#1236', subject: 'Payment gateway error', status: 'Resolved', priority: 'High' }
    ];

    return (
        <div style={{ padding: 'var(--spacing-xl)' }}>
            <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
                <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>
                    Client Dashboard
                </h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    Track your projects and communicate with the team.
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

            <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-lg)' }}>
                <Card>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Active Projects</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                        {projects.map((project, index) => (
                            <div key={index}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-sm)' }}>
                                    <div>
                                        <p style={{ fontWeight: 600, marginBottom: '4px' }}>{project.name}</p>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                                            Due: {project.dueDate}
                                        </p>
                                    </div>
                                    <span className="badge badge-primary">{project.status}</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                                    <div
                                        className="gradient-primary"
                                        style={{
                                            width: `${project.progress}%`,
                                            height: '100%',
                                            transition: 'width var(--transition-base)'
                                        }}
                                    />
                                </div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)', marginTop: '4px' }}>
                                    {project.progress}% Complete
                                </p>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Support Tickets</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                        {recentTickets.map((ticket, index) => (
                            <div
                                key={index}
                                style={{
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--color-bg-secondary)',
                                    border: '1px solid var(--color-border)'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-sm)' }}>
                                    <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{ticket.id}</p>
                                    <span className={`badge badge-${ticket.priority === 'High' ? 'error' : 'warning'}`}>
                                        {ticket.priority}
                                    </span>
                                </div>
                                <p style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-sm)' }}>{ticket.subject}</p>
                                <span className={`badge badge-${ticket.status === 'Resolved' ? 'success' : ticket.status === 'Open' ? 'error' : 'primary'}`}>
                                    {ticket.status}
                                </span>
                            </div>
                        ))}
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-lg)' }}>
                        Create New Ticket
                    </button>
                </Card>
            </div>
        </div>
    );
};

export default UserDashboard;
