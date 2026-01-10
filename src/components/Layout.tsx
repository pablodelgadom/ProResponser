import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Settings, History, Layers, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './Button';
import styles from './Layout.module.css';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    const { user, signOut, isPremium } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await signOut();
        navigate('/login');
    };

    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <div className={`container ${styles.headerContainer}`}>
                    <Link to="/" className={styles.brand} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Layers className={styles.logo} size={28} />
                        <span className={styles.brandName}>ProResponser</span>
                    </Link>
                    <nav className={styles.nav}>
                        {user ? (
                            <>
                                <Link to="/" className={styles.navLink}>{t('nav_generator')}</Link>
                                <Link to="/history" className={styles.navLink} title={t('nav_history')}>
                                    <History size={20} />
                                </Link>
                                {!isPremium && (
                                    <Link to="/pricing" className={styles.navLink}>{t('nav_pricing')}</Link>
                                )}
                                <Link to="/settings" className={styles.navLink} title={t('nav_settings')}>
                                    <Settings size={20} />
                                </Link>
                                {!isPremium && (
                                    <Button
                                        size="sm"
                                        variant="primary"
                                        onClick={() => navigate('/pricing')}
                                    >
                                        {t('nav_get_pro')}
                                    </Button>
                                )}
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={handleSignOut}
                                    leftIcon={<LogOut size={16} />}
                                >
                                    {t('nav_logout')}
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className={styles.navLink}>{t('nav_signin')}</Link>
                                <Button
                                    size="sm"
                                    onClick={() => navigate('/register')}
                                >
                                    {t('nav_start')}
                                </Button>
                            </>
                        )}
                    </nav>
                </div>
            </header>
            <main className={styles.main}>
                {children}
            </main>
            <footer className={styles.footer}>
                <div className={`container ${styles.footerContainer}`}>
                    <div className={styles.footerLinks}>
                        <Link to="/terms">{t('footer_terms')}</Link>
                        <Link to="/privacy">{t('footer_privacy')}</Link>
                    </div>
                    <p className={styles.copyright}>{t('footer_copyright')}</p>
                </div>
            </footer>
        </div>
    );
};
