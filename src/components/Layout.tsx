import React from 'react';
import { Layers } from 'lucide-react';
import styles from './Layout.module.css';
import { useNavigate } from 'react-router-dom';

interface LayoutProps {
    children: React.ReactNode;
}

import { useAuth } from '../contexts/AuthContext';
import { Button } from './Button';
import { LogOut, Zap, Settings } from 'lucide-react';

export const Header: React.FC = () => {
    const { user, isPremium, signOut } = useAuth();
    const navigate = useNavigate();

    return (
        <header className={styles.header}>
            <div className={`container ${styles.headerContainer}`}>
                <div className={styles.brand} onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                    <Layers className={styles.logo} size={28} />
                    <span className={styles.brandName}>ProResponser</span>
                </div>
                <nav className={styles.nav}>
                    <button onClick={() => navigate('/')} className={styles.navLink} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Generator</button>
                    {user && <button onClick={() => navigate('/history')} className={styles.navLink} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>History</button>}
                    {!isPremium && <button onClick={() => navigate('/pricing')} className={styles.navLink} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Pricing</button>}

                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            {!isPremium && (
                                <Button variant="primary" size="sm" onClick={() => navigate('/pricing')} leftIcon={<Zap size={16} />}>
                                    Get Pro
                                </Button>
                            )}
                            <button
                                onClick={() => navigate('/settings')}
                                title="Settings"
                                style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', padding: '0.25rem' }}
                            >
                                <Settings size={20} />
                            </button>
                            <Button variant="ghost" size="sm" onClick={signOut} leftIcon={<LogOut size={16} />}>
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                                Sign In
                            </Button>
                            <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
                                Get Started
                            </Button>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
};

export const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <p className={styles.copyright}>© 2026 ProResponser AI. Professional B2B Communication.</p>
            </div>
        </footer>
    );
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className={styles.layout}>
            <Header />
            <main className={styles.main}>
                {children}
            </main>
            <Footer />
        </div>
    );
};
