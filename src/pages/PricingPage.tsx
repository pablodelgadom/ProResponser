import React, { useState } from 'react';
import { Check, X, Zap } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { redirectToCheckout } from '../services/stripeService';
import styles from './PricingPage.module.css';

const STRIPE_PRICE_ID = import.meta.env.VITE_STRIPE_PRICE_ID;

export const PricingPage: React.FC = () => {
    const { isPremium } = useAuth();
    const { t } = useLanguage();
    const [loading, setLoading] = useState(false);

    const handleSubscribe = async () => {
        if (loading) return;
        setLoading(true);
        try {
            await redirectToCheckout(STRIPE_PRICE_ID);
        } catch (error) {
            console.error('Payment error:', error);
            alert('Failed to start checkout. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>{t('price_title')}</h1>
                <p className={styles.subtitle}>{t('price_subtitle')}</p>
            </div>

            <div className={styles.grid}>
                {/* Free Plan */}
                <Card className={styles.planCard}>
                    <div className={styles.planHeader}>
                        <h3 className={styles.planName}>{t('price_free_title')}</h3>
                        <div className={styles.price}>
                            <span className={styles.currency}>€</span>
                            <span className={styles.amount}>0</span>
                            <span className={styles.period}>/mo</span>
                        </div>
                        <p className={styles.planDesc}>Perfect for testing and small tasks.</p>
                    </div>
                    <div className={styles.features}>
                        <div className={styles.featureItem}>
                            <Check size={18} className={styles.checkIcon} />
                            <span>Basic Tones (Professional)</span>
                        </div>
                        <div className={styles.featureItem}>
                            <Check size={18} className={styles.checkIcon} />
                            <span>Short & Medium Responses</span>
                        </div>
                        <div className={styles.featureItem}>
                            <X size={18} className={styles.crossIcon} />
                            <span className={styles.disabledFeature}>{t('nav_history')}</span>
                        </div>
                        <div className={styles.featureItem}>
                            <X size={18} className={styles.crossIcon} />
                            <span className={styles.disabledFeature}>Custom Business Profiles</span>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        fullWidth
                        disabled={!isPremium}
                    >
                        {!isPremium ? t('price_btn_current') : 'Downgrade'}
                    </Button>
                </Card>

                {/* Pro Plan */}
                <Card className={`${styles.planCard} ${styles.proCard}`}>
                    <div className={styles.popularTag}>Most Popular</div>
                    <div className={styles.planHeader}>
                        <h3 className={styles.planName}>{t('price_pro_title')}</h3>
                        <div className={styles.price}>
                            <span className={styles.currency}>€</span>
                            <span className={styles.amount}>19</span>
                            <span className={styles.period}>/mo</span>
                        </div>
                        <p className={styles.planDesc}>For agencies and power users.</p>
                    </div>
                    <div className={styles.features}>
                        <div className={styles.featureItem}>
                            <Check size={18} className={styles.checkIcon} />
                            <span>All Tones (Sales, Friendly, Firm...)</span>
                        </div>
                        <div className={styles.featureItem}>
                            <Check size={18} className={styles.checkIcon} />
                            <span>Detailed & Long Responses</span>
                        </div>
                        <div className={styles.featureItem}>
                            <Check size={18} className={styles.checkIcon} />
                            <span>Unlimited History</span>
                        </div>
                        <div className={styles.featureItem}>
                            <Check size={18} className={styles.checkIcon} />
                            <span>Save Business Profiles</span>
                        </div>
                    </div>
                    <Button
                        variant="primary"
                        fullWidth
                        onClick={handleSubscribe}
                        disabled={isPremium || loading}
                        leftIcon={!isPremium ? <Zap size={18} /> : undefined}
                    >
                        {loading ? t('price_btn_processing') : (isPremium ? 'Active Plan' : t('price_btn_upgrade'))}
                    </Button>
                </Card>
            </div>
        </div>
    );
};
