import React from 'react';
import { CheckSquare, Clock, Calendar, DollarSign } from 'lucide-react';
import Card from '../../components/Card';

const EmployeeDashboard = () => {
    const stats = [
        { icon: CheckSquare, label: 'Tasks Completed', value: '24', color: '#10b981' },
        { icon: Clock, label: 'Tasks Pending', value: '8', color: '#f59e0b' },
        { icon: Calendar, label: 'Leave Balance', value: '12 days', color: '#6366f1' },
        { icon: DollarSign, label: 'This Month Salary', value: '$4,500', color: '#8b5cf6' }
    ];

    const todayTasks = [
        { title: 'Complete project documentation', priority: 'High', status: 'In Progress' },
        { title: 'Review pull requests', priority: 'Medium', status: 'Pending' },
        { title: 'Team meeting at 3 PM', priority: 'High', status: 'Pending' },
        { title: 'Update timesheet', priority: 'Low', status: 'Pending' }
    ];

    const upcomingLeaves = [
        { type: 'Casual Leave', date: 'Feb 15, 2026', status: 'Approved' },
        { type: 'Sick Leave', date: 'Mar 5-7, 2026', status: 'Pending' }
    ];

    return (
        <div style={{ padding: 'var(--spacing-xl)' }}>
            <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
                <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>
                    Employee Dashboard
                </h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    Track your tasks, attendance, and salary information.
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
                                    <h3 style={{ fontSize: '1.75rem', fontWeight: 700 }}>{stat.value}</h3>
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
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Today's Tasks</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                        {todayTasks.map((task, index) => (
                            <div
                                key={index}
                                style={{
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--color-bg-secondary)',
                                    border: '1px solid var(--color-border)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}
                            >
                                <div>
                                    <p style={{ fontWeight: 600, marginBottom: '4px' }}>{task.title}</p>
                                    <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                                        <span className={`badge badge-${task.priority === 'High' ? 'error' : task.priority === 'Medium' ? 'warning' : 'primary'}`}>
                                            {task.priority}
                                        </span>
                                        <span className={`badge badge-${task.status === 'In Progress' ? 'primary' : 'warning'}`}>
                                            {task.status}
                                        </span>
                                    </div>
                                </div>
                                <button className="btn btn-primary btn-sm">View</button>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Quick Actions</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--spacing-md)' }}>
                        <button className="btn btn-primary" style={{ padding: 'var(--spacing-lg)', flexDirection: 'column', height: 'auto' }}>
                            <Calendar size={24} style={{ marginBottom: 'var(--spacing-sm)' }} />
                            Mark Attendance
                        </button>
                        <button className="btn btn-outline" style={{ padding: 'var(--spacing-lg)', flexDirection: 'column', height: 'auto' }}>
                            <CheckSquare size={24} style={{ marginBottom: 'var(--spacing-sm)' }} />
                            Submit Timesheet
                        </button>
                        <button className="btn btn-outline" style={{ padding: 'var(--spacing-lg)', flexDirection: 'column', height: 'auto' }}>
                            <Calendar size={24} style={{ marginBottom: 'var(--spacing-sm)' }} />
                            Apply Leave
                        </button>
                        <button className="btn btn-outline" style={{ padding: 'var(--spacing-lg)', flexDirection: 'column', height: 'auto' }}>
                            <DollarSign size={24} style={{ marginBottom: 'var(--spacing-sm)' }} />
                            View Payslip
                        </button>
                    </div>

                    <div style={{ marginTop: 'var(--spacing-xl)' }}>
                        <h4 style={{ fontSize: '1rem', marginBottom: 'var(--spacing-md)' }}>Upcoming Leaves</h4>
                        {upcomingLeaves.map((leave, index) => (
                            <div
                                key={index}
                                style={{
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'var(--color-bg-secondary)',
                                    marginBottom: 'var(--spacing-sm)'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ fontWeight: 600, marginBottom: '4px' }}>{leave.type}</p>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{leave.date}</p>
                                    </div>
                                    <span className={`badge badge-${leave.status === 'Approved' ? 'success' : 'warning'}`}>
                                        {leave.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default EmployeeDashboard;
