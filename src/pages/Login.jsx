import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

const Login = ({ onLogin }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error when user starts typing
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simple validation
        const newErrors = {};
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.password) newErrors.password = 'Password is required';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Determine role based on email
        let role = 'user'; // default role
        const email = formData.email.toLowerCase();

        if (email === 'admin@gmail.com') {
            role = 'admin';
        } else if (email === 'hr@gmail.com') {
            role = 'hr';
        } else if (email.endsWith('@parth.in')) {
            role = 'employee';
        } else {
            // Default fallback for any other email to be Employee for demo purposes
            // or strictly enforce @parth.in
            role = 'employee';
        }

        // Mock login - in real app, this would call an API
        const user = {
            name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
            email: formData.email,
            role: role
        };

        onLogin(user);
        navigate(`/${role}/dashboard`);
    };



    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
            }}
        >
            {/* Animated Background Shapes */}
            <div
                style={{
                    position: 'absolute',
                    top: '-10%',
                    left: '-5%',
                    width: '500px',
                    height: '500px',
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(139, 92, 246, 0.3))',
                    borderRadius: '50% 40% 60% 50%',
                    filter: 'blur(60px)',
                    animation: 'float 20s ease-in-out infinite'
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    bottom: '-10%',
                    right: '-5%',
                    width: '600px',
                    height: '600px',
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3))',
                    borderRadius: '40% 50% 50% 60%',
                    filter: 'blur(60px)',
                    animation: 'float 25s ease-in-out infinite reverse'
                }}
            />

            {/* Login Card */}
            <div
                className="glass"
                style={{
                    width: '100%',
                    maxWidth: '450px',
                    margin: '0 var(--spacing-lg)',
                    padding: 'var(--spacing-3xl)',
                    borderRadius: 'var(--radius-2xl)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    position: 'relative',
                    zIndex: 1,
                    animation: 'fadeIn 0.5s ease-out'
                }}
            >
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
                    <div
                        className="gradient-primary"
                        style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: 'var(--radius-xl)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto var(--spacing-lg)',
                            color: 'white',
                            fontSize: '2.5rem',
                            fontWeight: 'bold',
                            boxShadow: 'var(--shadow-gradient)'
                        }}
                    >
                        E
                    </div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 'var(--spacing-sm)', color: 'white' }}>
                        Welcome Back
                    </h1>
                    <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
                        Sign in to your Employee Management System
                    </p>
                </div>

                {/* Login Info */}
                <div style={{
                    marginBottom: 'var(--spacing-xl)',
                    padding: 'var(--spacing-md)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: 'var(--radius-md)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.9)', lineHeight: 1.5 }}>
                        <strong>Role Access:</strong><br />
                        • admin@gmail.com → Admin Dashboard<br />
                        • hr@gmail.com → HR Dashboard<br />
                        • *@parth.in → Employee Dashboard
                    </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'white', marginBottom: 'var(--spacing-sm)' }}>
                            Email Address
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Mail
                                size={18}
                                style={{
                                    position: 'absolute',
                                    left: '12px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    zIndex: 1
                                }}
                            />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                                style={{
                                    width: '100%',
                                    padding: '12px 12px 12px 40px',
                                    borderRadius: 'var(--radius-md)',
                                    border: errors.email ? '2px solid var(--color-error)' : '2px solid rgba(255, 255, 255, 0.3)',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    backdropFilter: 'blur(10px)',
                                    color: 'white',
                                    fontSize: '0.875rem',
                                    transition: 'all var(--transition-fast)'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = 'white';
                                    e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                                }}
                            />
                        </div>
                        {errors.email && (
                            <span style={{ display: 'block', marginTop: '4px', fontSize: '0.75rem', color: '#fca5a5' }}>
                                {errors.email}
                            </span>
                        )}
                    </div>

                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'white', marginBottom: 'var(--spacing-sm)' }}>
                            Password
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Lock
                                size={18}
                                style={{
                                    position: 'absolute',
                                    left: '12px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    zIndex: 1
                                }}
                            />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                style={{
                                    width: '100%',
                                    padding: '12px 40px 12px 40px',
                                    borderRadius: 'var(--radius-md)',
                                    border: errors.password ? '2px solid var(--color-error)' : '2px solid rgba(255, 255, 255, 0.3)',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    backdropFilter: 'blur(10px)',
                                    color: 'white',
                                    fontSize: '0.875rem',
                                    transition: 'all var(--transition-fast)'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = 'white';
                                    e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '12px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    padding: '4px',
                                    display: 'flex',
                                    alignItems: 'center'
                                }}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password && (
                            <span style={{ display: 'block', marginTop: '4px', fontSize: '0.75rem', color: '#fca5a5' }}>
                                {errors.password}
                            </span>
                        )}
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xl)' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', cursor: 'pointer', color: 'white', fontSize: '0.875rem' }}>
                            <input type="checkbox" style={{ cursor: 'pointer' }} />
                            Remember me
                        </label>
                        <a href="#" style={{ color: 'white', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none' }}>
                            Forgot Password?
                        </a>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: 'none',
                            background: 'white',
                            color: 'var(--color-primary-start)',
                            fontSize: '1rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            transition: 'all var(--transition-base)',
                            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2)',
                            marginBottom: 'var(--spacing-md)'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 15px 30px -5px rgba(0, 0, 0, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.2)';
                        }}
                    >
                        Sign In
                    </button>

                    {/* Back to Home Button */}
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        style={{
                            width: '100%',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: '2px solid white',
                            background: 'transparent',
                            color: 'white',
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'all var(--transition-base)',
                            backdropFilter: 'blur(10px)'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                        }}
                    >
                        Back to Home
                    </button>
                </form>

                {/* Footer */}
                <div style={{ marginTop: 'var(--spacing-xl)', textAlign: 'center', color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
                    Need an account? <a href="#" style={{ color: 'white', fontWeight: 600, textDecoration: 'none' }}>Contact Admin</a>
                </div>
            </div>

            <style>
                {`
          @keyframes float {
            0%, 100% {
              transform: translate(0, 0) rotate(0deg);
            }
            33% {
              transform: translate(30px, -30px) rotate(120deg);
            }
            66% {
              transform: translate(-20px, 20px) rotate(240deg);
            }
          }
        `}
            </style>
        </div>
    );
};

export default Login;
