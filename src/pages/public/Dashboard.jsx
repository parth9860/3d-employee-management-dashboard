import React from 'react';
import { Briefcase, Users, TrendingUp, Award } from 'lucide-react';
import Card from '../../components/Card';

const PublicDashboard = () => {
    const features = [
        { icon: Briefcase, title: 'Project Management', description: 'Track and manage projects efficiently' },
        { icon: Users, title: 'Team Collaboration', description: 'Work together seamlessly' },
        { icon: TrendingUp, title: 'Analytics', description: 'Insights and performance metrics' },
        { icon: Award, title: 'Recognition', description: 'Celebrate achievements' }
    ];

    return (
        <div style={{ padding: 'var(--spacing-xl)' }}>
            {/* Welcome Section */}
            <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-3xl)' }}>
                <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>
                    Welcome to EMS
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Employee Management System - Streamline your workforce management with our comprehensive platform
                </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-4" style={{ gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-3xl)' }}>
                {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                        <Card key={index} gradient>
                            <div style={{ textAlign: 'center' }}>
                                <div
                                    className="gradient-primary"
                                    style={{
                                        width: '64px',
                                        height: '64px',
                                        borderRadius: 'var(--radius-xl)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto var(--spacing-lg)',
                                        color: 'white'
                                    }}
                                >
                                    <Icon size={32} />
                                </div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-sm)' }}>{feature.title}</h3>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                                    {feature.description}
                                </p>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Info Section */}
            <Card style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-lg)' }}>
                    Explore Our Platform
                </h2>
                <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-xl)', lineHeight: 1.8 }}>
                    As a guest, you have limited access to our platform. To unlock full features including personalized dashboards,
                    project management, attendance tracking, and more, please sign in with your credentials.
                </p>
                <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center' }}>
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => window.location.href = '/login'}
                    >
                        Sign In Now
                    </button>
                    <button
                        className="btn btn-outline btn-lg"
                        onClick={() => alert('Please contact your administrator for account creation')}
                    >
                        Request Access
                    </button>
                </div>
            </Card>

            {/* Stats Section */}
            <div style={{ marginTop: 'var(--spacing-3xl)' }}>
                <h3 style={{ textAlign: 'center', fontSize: '1.5rem', marginBottom: 'var(--spacing-xl)' }}>
                    Platform Overview
                </h3>
                <div className="grid grid-cols-4" style={{ gap: 'var(--spacing-lg)' }}>
                    <Card gradient style={{ textAlign: 'center' }}>
                        <h4 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--spacing-sm)' }}>248</h4>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Active Employees</p>
                    </Card>
                    <Card gradient style={{ textAlign: 'center' }}>
                        <h4 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--spacing-sm)' }}>42</h4>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Ongoing Projects</p>
                    </Card>
                    <Card gradient style={{ textAlign: 'center' }}>
                        <h4 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--spacing-sm)' }}>5</h4>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Departments</p>
                    </Card>
                    <Card gradient style={{ textAlign: 'center' }}>
                        <h4 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--spacing-sm)' }}>98%</h4>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Satisfaction Rate</p>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default PublicDashboard;
