import React, { useState } from 'react';
import PropTypes from 'prop-types';

const Input = ({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder = '',
    error = '',
    required = false,
    disabled = false,
    icon = null,
    className = ''
}) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div className={`input-group ${className}`}>
            {label && (
                <label htmlFor={name} className="input-label">
                    {label} {required && <span className="text-error">*</span>}
                </label>
            )}
            <div className="input-wrapper" style={{ position: 'relative' }}>
                {icon && (
                    <span style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--color-text-tertiary)',
                        pointerEvents: 'none'
                    }}>
                        {icon}
                    </span>
                )}
                <input
                    id={name}
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className={`input ${error ? 'input-error' : ''} ${icon ? 'pl-10' : ''}`}
                    style={icon ? { paddingLeft: '40px' } : {}}
                />
            </div>
            {error && (
                <span className="text-xs text-error mt-sm" style={{ display: 'block', marginTop: '4px', color: 'var(--color-error)' }}>
                    {error}
                </span>
            )}
        </div>
    );
};

Input.propTypes = {
    label: PropTypes.string,
    type: PropTypes.string,
    name: PropTypes.string.isRequired,
    value: PropTypes.string,
    onChange: PropTypes.func.isRequired,
    placeholder: PropTypes.string,
    error: PropTypes.string,
    required: PropTypes.bool,
    disabled: PropTypes.bool,
    icon: PropTypes.node,
    className: PropTypes.string
};

export default Input;
