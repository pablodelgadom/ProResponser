import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../services/supabaseClient';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Card } from '../components/Card';
import { Save, User as UserIcon } from 'lucide-react';
import styles from './ProfileSettings.module.css';

export const ProfileSettings: React.FC = () => {
    const { user, profile } = useAuth();
    const { t, setLanguage, language } = useLanguage();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const [defaults, setDefaults] = useState({
        business_type: '',
        tone: '',
        app_language: '' // Renamed to clarify it affects App UI
    });

    useEffect(() => {
        if (profile) {
            setDefaults({
                business_type: profile.default_business_type || '',
                tone: profile.default_tone || 'Profesional',
                app_language: profile.default_language || (language === 'es' ? 'Español' : 'English')
            });
        }
    }, [profile, language]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !supabase) return;

        setLoading(true);
        setMessage(null);

        try {
            // 1. Update Profile in DB
            const { error } = await supabase
                .from('profiles')
                .update({
                    default_business_type: defaults.business_type,
                    default_tone: defaults.tone,
                    default_language: defaults.app_language
                })
                .eq('id', user.id);

            if (error) throw error;

            // 2. Update Global App Language
            // Map the "Español"/"English" string back to 'es'/'en' code
            const langCode = defaults.app_language === 'Español' ? 'es' : 'en';
            await setLanguage(langCode);

            setMessage({ type: 'success', text: t('set_saved') });
        } catch (error) {
            console.error('Error updating profile:', error);
            setMessage({ type: 'error', text: t('error_generic') });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>{t('set_title')}</h1>
                <p className={styles.subtitle}>{t('gen_subtitle')}</p>
            </div>

            <Card className={styles.card}>
                <div className={styles.cardHeader}>
                    <UserIcon className={styles.icon} size={24} />
                    <h3>{t('set_title')}</h3>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <Input
                        label={t('set_label_business')}
                        placeholder="e.g. Real Estate Agent"
                        value={defaults.business_type}
                        onChange={(e) => setDefaults({ ...defaults, business_type: e.target.value })}
                    />

                    <div className={styles.row}>
                        <Select
                            label={t('set_label_tone')}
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
                            label={t('set_label_lang')}
                            options={[
                                { label: 'Español', value: 'Español' },
                                { label: 'English', value: 'English' }
                            ]}
                            value={defaults.app_language}
                            onChange={(e) => setDefaults({ ...defaults, app_language: e.target.value })}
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
                            {loading ? t('loading') : t('set_btn_save')}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};
