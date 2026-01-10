import React from 'react';
import styles from './Input.module.css'; // Reusing generic input styles

interface Option {
    label: string;
    value: string;
    disabled?: boolean;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    helperText?: string;
    options: Option[];
    placeholder?: string;
}

export const Select: React.FC<SelectProps> = ({
    label,
    error,
    helperText,
    className = '',
    id,
    options,
    placeholder,
    ...props
}) => {
    const inputId = id || props.name;

    return (
        <div className={`${styles.wrapper} ${className}`}>
            {label && <label htmlFor={inputId} className={styles.label}>{label}</label>}
            <div className={styles.selectWrapper}>
                <select
                    id={inputId}
                    className={`${styles.input} ${error ? styles.hasError : ''}`}
                    {...props}
                >
                    {placeholder && <option value="" disabled>{placeholder}</option>}
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>
            {error && <span className={styles.errorText}>{error}</span>}
            {!error && helperText && <span className={styles.helperText}>{helperText}</span>}
        </div>
    );
};
