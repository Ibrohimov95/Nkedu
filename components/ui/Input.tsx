import React, { InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className = '', label, error, fullWidth, id, ...props }, ref) => {

        const wrapperClass = [
            styles.wrapper,
            fullWidth ? styles.fullWidth : '',
            className
        ].filter(Boolean).join(' ');

        const inputId = id || props.name;

        return (
            <div className={wrapperClass}>
                {label && <label htmlFor={inputId} className={styles.label}>{label}</label>}
                <input
                    id={inputId}
                    ref={ref}
                    className={`${styles.input} ${error ? styles.hasError : ''}`}
                    {...props}
                />
                {error && <span className={styles.error}>{error}</span>}
            </div>
        );
    }
);

Input.displayName = 'Input';
