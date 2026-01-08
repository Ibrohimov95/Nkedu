import React, { HTMLAttributes } from 'react';
import styles from './Card.module.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    glow?: boolean;
}

export const Card = ({ className = '', glow, children, ...props }: CardProps) => {
    return (
        <div
            className={`${styles.card} ${glow ? styles.glow : ''} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};
