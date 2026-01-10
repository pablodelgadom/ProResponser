import React from 'react';
import styles from './Card.module.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    title?: string;
    description?: string;
    actions?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
    children,
    title,
    description,
    className = '',
    actions,
    ...props
}) => {
    return (
        <div className={`${styles.card} ${className}`} {...props}>
            {(title || description || actions) && (
                <div className={styles.header}>
                    <div className={styles.headerContent}>
                        {title && <h3 className={styles.title}>{title}</h3>}
                        {description && <p className={styles.description}>{description}</p>}
                    </div>
                    {actions && <div className={styles.actions}>{actions}</div>}
                </div>
            )}
            <div className={styles.content}>
                {children}
            </div>
        </div>
    );
};
