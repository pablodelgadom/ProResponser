import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../services/supabaseClient';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Card } from '../components/Card';
import { Save, User as UserIcon } from 'lucide-react';
import styles from './ProfileSettings.module.css';

export const ProfileSettings: React.FC = () => {
    const { user, profile } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const [defaults, setDefaults] = useState({
        business_type: '',
        tone: '',
        language: ''
    });

    useEffect(() => {
        if (profile) {
            setDefaults({
                business_type: profile.default_business_type || '',
                tone: profile.default_tone || 'Profesional',
                language: profile.default_language || 'Español'
            });
        }
    }, [profile]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !supabase) return;

        setLoading(true);
        setMessage(null);

        try {
            const { error } = await supabase
                .from('profiles')
                .update({
                    default_business_type: defaults.business_type,
                    default_tone: defaults.tone,
                    default_language: defaults.language
                })
                .eq('id', user.id);

            if (error) throw error;
            setMessage({ type: 'success', text: 'Settings saved successfully!' });
        } catch (error) {
            console.error('Error updating profile:', error);
            setMessage({ type: 'error', text: 'Failed to save settings.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Account Settings</h1>
                <p className={styles.subtitle}>Customize your default generation preferences.</p>
            </div>

            <Card className={styles.card}>
                <div className={styles.cardHeader}>
                    <UserIcon className={styles.icon} size={24} />
                    <h3>Default Preferences</h3>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <Input
                        label="Default Business Type"
                        placeholder="e.g. Real Estate Agent"
                        value={defaults.business_type}
                        onChange={(e) => setDefaults({ ...defaults, business_type: e.target.value })}
                        helperText="This will be pre-filled in the generator."
                    />

                    <div className={styles.row}>
                        <Select
                            label="Default Tone"
                            options={[
                                { label: 'Very Professional', value: 'Muy profesional' },
                                { label: 'Friendly / Close', value: 'Cercano' },
                                { label: 'Sales / Commercial', value: 'Comercial' },
                                { label: 'Firm but Polite', value: 'Firme pero educado' }
                            ]}
                            value={defaults.tone}
                            onChange={(e) => setDefaults({ ...defaults, tone: e.target.value })}
                        />
                        <Select
                            label="Default Language"
                            options={[
                                { label: 'Español', value: 'Español' },
                                { label: 'English', value: 'English' },
                                { label: 'Deutsch', value: 'Deutsch' },
                                { label: 'Français', value: 'Français' }
                            ]}
                            value={defaults.language}
                            onChange={(e) => setDefaults({ ...defaults, language: e.target.value })}
                        />
                    </div>

                    {message && (
                        <div className={`${styles.message} ${styles[message.type]}`}>
                            {message.text}
                        </div>
                    )}

                    <div className={styles.actions}>
                        <Button
                            type="submit"
                            disabled={loading}
                            leftIcon={<Save size={18} />}
                        >
                            {loading ? 'Saving...' : 'Save Settings'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};
