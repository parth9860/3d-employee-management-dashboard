import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Search, Bell, Moon, Sun, User, LogOut, Settings as SettingsIcon } from 'lucide-react';

const Navbar = ({ user, role, onLogout, theme, onThemeToggle }) => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const isGuest = role === 'guest' || !user;

    const notifications = [
        { id: 1, title: 'New task assigned', time: '5 min ago', unread: true },
        { id: 2, title: 'Leave request approved', time: '1 hour ago', unread: true },
        { id: 3, title: 'Payslip generated', time: '2 hours ago', unread: false }
    ];

    const unreadCount = notifications.filter(n => n.unread).length;

    return (
        <nav
            style={{
                height: '72px',
                backgroundColor: 'var(--color-bg-primary)',
                borderBottom: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 var(--spacing-xl)',
                position: 'sticky',
                top: 0,
                zIndex: 'var(--z-sticky)',
                backdropFilter: 'blur(10px)',
                backgroundColor: 'rgba(255, 255, 255, 0.8)'
            }}
        >
            {/* Left Section: Login Button (Guest) or Search (User) */}
            <div style={{ flex: 1, maxWidth: '500px', display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                {isGuest ? (
                    <button
                        onClick={() => window.location.href = '/login'}
                        className="btn btn-primary"
                        style={{
                            padding: '8px 24px',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <User size={18} />
                        Login
                    </button>
                ) : (
                    <div style={{ position: 'relative', width: '100%' }}>
                        <Search
                            size={18}
                            style={{
                                position: 'absolute',
                                left: '12px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: 'var(--color-text-tertiary)'
                            }}
                        />
                        <input
                            type="text"
                            placeholder="Search..."
                            style={{
                                width: '100%',
                                padding: '10px 12px 10px 40px',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                backgroundColor: 'var(--color-bg-secondary)',
                                color: 'var(--color-text-primary)',
                                fontSize: '0.875rem',
                                transition: 'all var(--transition-fast)'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = 'var(--color-primary-start)';
                                e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = 'var(--color-border)';
                                e.target.style.boxShadow = 'none';
                            }}
                        />
                    </div>
                )}
            </div>

            {/* Right Section */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                {/* Theme Toggle */}
                <button
                    onClick={onThemeToggle}
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                        background: 'var(--color-bg-secondary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-text-secondary)',
                        transition: 'all var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--color-bg-tertiary)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'var(--color-bg-secondary)';
                    }}
                >
                    {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                {!isGuest && (
                    <>
                        {/* Notifications */}
                        <div style={{ position: 'relative' }}>
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    background: 'var(--color-bg-secondary)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--color-text-secondary)',
                                    transition: 'all var(--transition-fast)',
                                    position: 'relative'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'var(--color-bg-tertiary)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'var(--color-bg-secondary)';
                                }}
                            >
                                <Bell size={18} />
                                {unreadCount > 0 && (
                                    <span
                                        className="gradient-primary"
                                        style={{
                                            position: 'absolute',
                                            top: '-4px',
                                            right: '-4px',
                                            width: '18px',
                                            height: '18px',
                                            borderRadius: '50%',
                                            color: 'white',
                                            fontSize: '10px',
                                            fontWeight: 'bold',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* Notifications Dropdown */}
                            {showNotifications && (
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: 'calc(100% + 8px)',
                                        right: 0,
                                        width: '320px',
                                        backgroundColor: 'var(--color-bg-primary)',
                                        borderRadius: 'var(--radius-lg)',
                                        boxShadow: 'var(--shadow-xl)',
                                        border: '1px solid var(--color-border)',
                                        overflow: 'hidden',
                                        zIndex: 'var(--z-dropdown)',
                                        animation: 'fadeIn 0.2s ease-out'
                                    }}
                                >
                                    <div
                                        style={{
                                            padding: 'var(--spacing-md) var(--spacing-lg)',
                                            borderBottom: '1px solid var(--color-border)',
                                            fontWeight: 600,
                                            fontSize: '0.875rem'
                                        }}
                                    >
                                        Notifications
                                    </div>
                                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                        {notifications.map((notif) => (
                                            <div
                                                key={notif.id}
                                                style={{
                                                    padding: 'var(--spacing-md) var(--spacing-lg)',
                                                    borderBottom: '1px solid var(--color-border-light)',
                                                    cursor: 'pointer',
                                                    backgroundColor: notif.unread ? 'rgba(99, 102, 241, 0.05)' : 'transparent',
                                                    transition: 'background var(--transition-fast)'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.background = 'var(--color-bg-secondary)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.background = notif.unread ? 'rgba(99, 102, 241, 0.05)' : 'transparent';
                                                }}
                                            >
                                                <div style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '4px' }}>
                                                    {notif.title}
                                                </div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>
                                                    {notif.time}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* User Menu */}
                        <div style={{ position: 'relative' }}>
                            <button
                                onClick={() => setShowUserMenu(!showUserMenu)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--spacing-sm)',
                                    padding: '6px 12px',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    background: 'var(--color-bg-secondary)',
                                    cursor: 'pointer',
                                    transition: 'all var(--transition-fast)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'var(--color-bg-tertiary)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'var(--color-bg-secondary)';
                                }}
                            >
                                <div
                                    className="gradient-primary"
                                    style={{
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontWeight: 600,
                                        fontSize: '0.875rem'
                                    }}
                                >
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                                <div style={{ textAlign: 'left' }}>
                                    <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user?.name || 'User'}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)', textTransform: 'capitalize' }}>
                                        {user?.role || 'User'}
                                    </div>
                                </div>
                            </button>

                            {/* User Dropdown */}
                            {showUserMenu && (
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: 'calc(100% + 8px)',
                                        right: 0,
                                        width: '200px',
                                        backgroundColor: 'var(--color-bg-primary)',
                                        borderRadius: 'var(--radius-lg)',
                                        boxShadow: 'var(--shadow-xl)',
                                        border: '1px solid var(--color-border)',
                                        overflow: 'hidden',
                                        zIndex: 'var(--z-dropdown)',
                                        animation: 'fadeIn 0.2s ease-out'
                                    }}
                                >
                                    <button
                                        style={{
                                            width: '100%',
                                            padding: 'var(--spacing-md) var(--spacing-lg)',
                                            border: 'none',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--spacing-sm)',
                                            fontSize: '0.875rem',
                                            color: 'var(--color-text-primary)',
                                            transition: 'background var(--transition-fast)',
                                            textAlign: 'left'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'var(--color-bg-secondary)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'transparent';
                                        }}
                                    >
                                        <User size={16} />
                                        Profile
                                    </button>
                                    <button
                                        style={{
                                            width: '100%',
                                            padding: 'var(--spacing-md) var(--spacing-lg)',
                                            border: 'none',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--spacing-sm)',
                                            fontSize: '0.875rem',
                                            color: 'var(--color-text-primary)',
                                            transition: 'background var(--transition-fast)',
                                            textAlign: 'left'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'var(--color-bg-secondary)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'transparent';
                                        }}
                                    >
                                        <SettingsIcon size={16} />
                                        Settings
                                    </button>
                                    <div style={{ height: '1px', background: 'var(--color-border)', margin: '4px 0' }} />
                                    <button
                                        onClick={onLogout}
                                        style={{
                                            width: '100%',
                                            padding: 'var(--spacing-md) var(--spacing-lg)',
                                            border: 'none',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--spacing-sm)',
                                            fontSize: '0.875rem',
                                            color: 'var(--color-error)',
                                            transition: 'background var(--transition-fast)',
                                            textAlign: 'left'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'transparent';
                                        }}
                                    >
                                        <LogOut size={16} />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </nav>
    );
};

Navbar.propTypes = {
    user: PropTypes.shape({
        name: PropTypes.string,
        role: PropTypes.string
    }),
    onLogout: PropTypes.func.isRequired,
    theme: PropTypes.string,
    onThemeToggle: PropTypes.func.isRequired
};

export default Navbar;
