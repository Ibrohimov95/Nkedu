import React, { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className = '', variant = 'primary', size = 'md', isLoading, leftIcon, fullWidth, children, disabled, ...props }, ref) => {

        const rootClassName = [
            styles.button,
            styles[variant],
            styles[size],
            isLoading ? styles.loading : '',
            fullWidth ? styles.fullWidth : '',
            className
        ].filter(Boolean).join(' ');

        return (
            <button
                ref={ref}
                className={rootClassName}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading && <span className={styles.spinner} />}
                {!isLoading && leftIcon && <span className={styles.icon}>{leftIcon}</span>}
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';
