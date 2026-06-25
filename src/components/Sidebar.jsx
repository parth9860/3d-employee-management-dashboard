import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
    LayoutDashboard,
    Users,
    Building2,
    Settings,
    UserCircle,
    Calendar,
    DollarSign,
    FileText,
    Briefcase,
    CheckSquare,
    CreditCard,
    HeadphonesIcon,
    ChevronLeft,
    ChevronRight,
    Shield,
    ClipboardList
} from 'lucide-react';

const Sidebar = ({ role = 'admin', collapsed = false, onToggle }) => {
    const location = useLocation();

    const menuItems = {
        admin: [
            { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' }
        ],
        hr: [
            { icon: LayoutDashboard, label: 'Dashboard', path: '/hr/dashboard' }
        ],
        employee: [
            { icon: LayoutDashboard, label: 'Dashboard', path: '/employee/dashboard' }
        ],
        guest: [
            { icon: LayoutDashboard, label: 'Home', path: '/' }
        ]
    };

    const commonItems = [];

    const currentMenuItems = menuItems[role] || menuItems.admin;

    return (
        <aside
            className="sidebar"
            style={{
                width: collapsed ? '80px' : '260px',
                height: '100vh',
                backgroundColor: 'var(--color-bg-primary)',
                borderRight: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                left: 0,
                top: 0,
                transition: 'width var(--transition-base)',
                zIndex: 'var(--z-sticky)',
                overflow: 'hidden'
            }}
        >
            {/* Logo */}
            <div
                style={{
                    padding: 'var(--spacing-xl)',
                    borderBottom: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: collapsed ? 'center' : 'space-between',
                    minHeight: '72px'
                }}
            >
                {!collapsed && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                        <div
                            className="gradient-primary"
                            style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: 'var(--radius-md)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: '1.25rem'
                            }}
                        >
                            E
                        </div>
                        <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>EMS</span>
                    </div>
                )}
                {collapsed && (
                    <div
                        className="gradient-primary"
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: 'var(--radius-md)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '1.25rem'
                        }}
                    >
                        E
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav
                style={{
                    flex: 1,
                    padding: 'var(--spacing-lg)',
                    overflowY: 'auto',
                    overflowX: 'hidden'
                }}
            >
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    {!collapsed && (
                        <div
                            style={{
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                color: 'var(--color-text-tertiary)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                marginBottom: 'var(--spacing-sm)',
                                paddingLeft: 'var(--spacing-sm)'
                            }}
                        >
                            Main Menu
                        </div>
                    )}
                    {currentMenuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--spacing-md)',
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    color: isActive ? 'var(--color-primary-start)' : 'var(--color-text-secondary)',
                                    backgroundColor: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                    textDecoration: 'none',
                                    transition: 'all var(--transition-fast)',
                                    marginBottom: 'var(--spacing-xs)',
                                    fontWeight: isActive ? 600 : 500,
                                    fontSize: '0.875rem',
                                    justifyContent: collapsed ? 'center' : 'flex-start',
                                    position: 'relative'
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                    }
                                }}
                            >
                                <Icon size={20} />
                                {!collapsed && <span>{item.label}</span>}
                                {isActive && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: 0,
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            width: '3px',
                                            height: '60%',
                                            background: 'linear-gradient(135deg, var(--color-primary-start), var(--color-primary-mid))',
                                            borderRadius: '0 3px 3px 0'
                                        }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Common Items */}
                {!collapsed && (
                    <div
                        style={{
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: 'var(--color-text-tertiary)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            marginBottom: 'var(--spacing-sm)',
                            marginTop: 'var(--spacing-lg)',
                            paddingLeft: 'var(--spacing-sm)'
                        }}
                    >
                        Common
                    </div>
                )}
                {commonItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-md)',
                                padding: 'var(--spacing-md)',
                                borderRadius: 'var(--radius-md)',
                                color: isActive ? 'var(--color-primary-start)' : 'var(--color-text-secondary)',
                                backgroundColor: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                textDecoration: 'none',
                                transition: 'all var(--transition-fast)',
                                marginBottom: 'var(--spacing-xs)',
                                fontWeight: isActive ? 600 : 500,
                                fontSize: '0.875rem',
                                justifyContent: collapsed ? 'center' : 'flex-start'
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                }
                            }}
                        >
                            <Icon size={20} />
                            {!collapsed && <span>{item.label}</span>}
                        </Link>
                    );
                })}
            </nav>

            {/* Toggle Button */}
            <button
                onClick={onToggle}
                style={{
                    padding: 'var(--spacing-md)',
                    margin: 'var(--spacing-lg)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-bg-secondary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'var(--spacing-sm)',
                    color: 'var(--color-text-secondary)',
                    transition: 'all var(--transition-fast)',
                    fontSize: '0.875rem',
                    fontWeight: 500
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--color-bg-tertiary)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--color-bg-secondary)';
                }}
            >
                {collapsed ? <ChevronRight size={20} /> : <><ChevronLeft size={20} /> <span>Collapse</span></>}
            </button>
        </aside>
    );
};

Sidebar.propTypes = {
    role: PropTypes.oneOf(['admin', 'hr', 'employee', 'guest']),
    collapsed: PropTypes.bool,
    onToggle: PropTypes.func.isRequired
};

export default Sidebar;
