import React from 'react';
import PropTypes from 'prop-types';

const Card = ({
    children,
    className = '',
    gradient = false,
    hover = true,
    padding = 'xl'
}) => {
    const baseClass = 'card';
    const gradientClass = gradient ? 'card-gradient' : '';
    const hoverClass = hover ? '' : 'no-hover';
    const paddingClass = padding !== 'xl' ? `p-${padding}` : '';

    const combinedClassName = [baseClass, gradientClass, hoverClass, paddingClass, className]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={combinedClassName}>
            {children}
        </div>
    );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    gradient: PropTypes.bool,
    hover: PropTypes.bool,
    padding: PropTypes.oneOf(['sm', 'md', 'lg', 'xl'])
};

export default Card;
