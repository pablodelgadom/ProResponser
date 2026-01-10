import React from 'react';
import { Check, Star, Zap } from 'lucide-react';
import { Button } from '../components/Button';
import { useAuth } from '../contexts/AuthContext';
import styles from './PricingPage.module.css';

export const PricingPage: React.FC = () => {
    const { user, isPremium } = useAuth(); // We'll hook up actual upgrade logic later or simulate it

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Simple, Transparent Pricing</h1>
                <p className={styles.subtitle}>Choose the plan that fits your professional needs</p>
            </div>

            <div className={styles.grid}>
                {/* Free Plan */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.planName}>Free</h3>
                        <div className={styles.price}>
                            <span className={styles.currency}>$</span>
                            <span className={styles.amount}>0</span>
                            <span className={styles.period}>/mo</span>
                        </div>
                    </div>
                    <ul className={styles.features}>
                        <li className={styles.feature}>
                            <Check size={18} className={styles.checkIcon} />
                            <span>Basic Response Generation</span>
                        </li>
                        <li className={styles.feature}>
                            <Check size={18} className={styles.checkIcon} />
                            <span>Standard Templates</span>
                        </li>
                        <li className={styles.feature}>
                            <Check size={18} className={styles.checkIcon} />
                            <span>Limited Daily Generations</span>
                        </li>
                    </ul>
                    <Button variant="secondary" className={styles.planBtn} disabled={true}>
                        Current Plan
                    </Button>
                </div>

                {/* Pro Plan */}
                <div className={`${styles.card} ${styles.proCard}`}>
                    <div className={styles.cardHeader}>
                        <div className={styles.badge}>RECOMMENDED</div>
                        <h3 className={styles.planName}>Pro</h3>
                        <div className={styles.price}>
                            <span className={styles.currency}>$</span>
                            <span className={styles.amount}>29</span>
                            <span className={styles.period}>/mo</span>
                        </div>
                    </div>
                    <ul className={styles.features}>
                        <li className={styles.feature}>
                            <Zap size={18} className={styles.proIcon} />
                            <span>Unlimited Generations</span>
                        </li>
                        <li className={styles.feature}>
                            <Star size={18} className={styles.proIcon} />
                            <span>Advanced AI Models (GPT-4)</span>
                        </li>
                        <li className={styles.feature}>
                            <Check size={18} className={styles.proIcon} />
                            <span>All Professional Tone Styles</span>
                        </li>
                        <li className={styles.feature}>
                            <Check size={18} className={styles.proIcon} />
                            <span>Priority Support</span>
                        </li>
                    </ul>
                    <Button
                        variant="primary"
                        className={styles.planBtn}
                        onClick={() => alert('Payment integration coming soon!')}
                        disabled={isPremium}
                    >
                        {isPremium ? 'Active Plan' : 'Upgrade to Pro'}
                    </Button>
                </div>
            </div>
        </div>
    );
};
