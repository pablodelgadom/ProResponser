import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '../../components/Button';
import styles from './AuthForms.module.css';
import { useNavigate } from 'react-router-dom';

export const LoginForm: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const { signInWithEmail } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const result = await signInWithEmail(email, password);
        if (result.error) {
            setError(result.error.message);
            setLoading(false);
        } else {
            navigate('/');
        }
    };

    return (
        <div className={styles.authContainer}>
            <h2 className={styles.title}>Welcome Back</h2>
            <p className={styles.subtitle}>Sign in to access your professional tools</p>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                    <Mail className={styles.inputIcon} size={20} />
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className={styles.input}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <Lock className={styles.inputIcon} size={20} />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className={styles.input}
                    />
                </div>

                {error && <div className={styles.error}>{error}</div>}

                <Button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={loading}
                    leftIcon={loading ? <Loader2 className="animate-spin" size={20} /> : undefined}
                >
                    {loading ? 'Signing In...' : 'Sign In'}
                </Button>
            </form>

            <div className={styles.footer}>
                Don't have an account? <a href="/register" className={styles.link}>Sign up</a>
            </div>
        </div>
    );
};

export const RegisterForm: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const { signUpWithEmail } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const result = await signUpWithEmail(email, password, fullName);
        if (result.error) {
            setError(result.error.message);
            setLoading(false);
        } else {
            // Usually Supabase requires email verification, but we'll redirect for now
            navigate('/');
        }
    };

    return (
        <div className={styles.authContainer}>
            <h2 className={styles.title}>Create Account</h2>
            <p className={styles.subtitle}>Start generating professional responses today</p>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                    <User className={styles.inputIcon} size={20} />
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className={styles.input}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <Mail className={styles.inputIcon} size={20} />
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className={styles.input}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <Lock className={styles.inputIcon} size={20} />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                        className={styles.input}
                    />
                </div>

                {error && <div className={styles.error}>{error}</div>}

                <Button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={loading}
                    rightIcon={!loading ? <ArrowRight size={20} /> : undefined}
                >
                    {loading ? 'Creating Account...' : 'Get Started'}
                </Button>
            </form>

            <div className={styles.footer}>
                Already have an account? <a href="/login" className={styles.link}>Sign in</a>
            </div>
        </div>
    );
};
