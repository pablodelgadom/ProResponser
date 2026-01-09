import React from 'react';
import { Layers } from 'lucide-react';
import styles from './Layout.module.css';

interface LayoutProps {
    children: React.ReactNode;
}

import { useAuth } from '../contexts/AuthContext';
import { Button } from './Button';
import { LogIn, LogOut } from 'lucide-react';

export const Header: React.FC = () => {
    const { user, signInWithGoogle, signOut } = useAuth();

    return (
        <header className={styles.header}>
            <div className={`container ${styles.headerContainer}`}>
                <div className={styles.brand}>
                    <Layers className={styles.logo} size={28} />
                    <span className={styles.brandName}>ProResponser</span>
                </div>
                <nav className={styles.nav}>
                    <a href="#" className={styles.navLink}>Generator</a>
                    {user && <a href="#" className={styles.navLink}>History</a>}

                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{user.email}</span>
                            <Button variant="ghost" size="sm" onClick={signOut} leftIcon={<LogOut size={16} />}>
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <Button variant="secondary" size="sm" onClick={signInWithGoogle} leftIcon={<LogIn size={16} />}>
                            Sign In
                        </Button>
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
