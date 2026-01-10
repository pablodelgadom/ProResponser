import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card } from '../components/Card';
import styles from './LegalPages.module.css';

export const PrivacyPage: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className={styles.container}>
            <Card className={styles.card}>
                <h1 className={styles.title}>{t('legal_privacy_title')}</h1>
                <p className={styles.lastUpdated}>{t('legal_last_updated')}</p>
                <div className={styles.content}>
                    <p>{t('legal_placeholder')}</p>
                    {/* Add more legal text here as needed */}
                </div>
            </Card>
        </div>
    );
};
