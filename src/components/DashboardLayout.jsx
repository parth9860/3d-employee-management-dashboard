import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const DashboardLayout = ({ children, role, user, onLogout, theme, onThemeToggle }) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar
                role={role}
                collapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
            />

            <div
                style={{
                    flex: 1,
                    marginLeft: sidebarCollapsed ? '80px' : '260px',
                    transition: 'margin-left var(--transition-base)',
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '100vh'
                }}
            >
                <Navbar
                    user={user}
                    role={role}
                    onLogout={onLogout}
                    theme={theme}
                    onThemeToggle={onThemeToggle}
                />

                <main style={{ flex: 1, backgroundColor: 'var(--color-bg-secondary)' }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

DashboardLayout.propTypes = {
    children: PropTypes.node.isRequired,
    role: PropTypes.string.isRequired,
    user: PropTypes.object,
    onLogout: PropTypes.func.isRequired,
    theme: PropTypes.string,
    onThemeToggle: PropTypes.func.isRequired
};

export default DashboardLayout;
