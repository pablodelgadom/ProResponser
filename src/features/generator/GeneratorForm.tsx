import React, { useState } from 'react';
import { Send, Zap } from 'lucide-react';
import { Button } from '../../components/Button';
import { Input, TextArea } from '../../components/Input';
import { Select } from '../../components/Select';
import { Card } from '../../components/Card';
import { ResponseDisplay } from './ResponseDisplay';
import { generateResponse, type GenerateOptions } from '../../services/aiService';
import styles from './GeneratorForm.module.css';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

export const GeneratorForm: React.FC = () => {
    const { isPremium, profile, user } = useAuth();
    const { t } = useLanguage();
    const [formData, setFormData] = useState<GenerateOptions>({
        businessType: '',
        channel: 'Email',
        message: '',
        goal: 'Resolver duda',
        tone: 'Profesional',
        length: 'Media',
        templateType: '',
        language: 'Español'
    });

    const [isGenerating, setIsGenerating] = useState(false);
    const [response, setResponse] = useState<string | null>(null);

    React.useEffect(() => {
        if (profile) {
            setFormData(prev => ({
                ...prev,
                businessType: profile.default_business_type || prev.businessType,
                tone: profile.default_tone || prev.tone,
                language: profile.default_language || prev.language
            }));
        }
    }, [profile]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.message || !formData.businessType) return;

        setIsGenerating(true);
        try {
            const res = await generateResponse(formData);
            setResponse(res);

            if (user) {
                const { supabase } = await import('../../services/supabaseClient');
                if (supabase) {
                    await supabase.from('responses').insert({
                        user_id: user.id,
                        original_message: formData.message,
                        generated_response: res,
                        business_type: formData.businessType,
                        channel: formData.channel,
                        goal: formData.goal,
                        tone: formData.tone
                    });
                }
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className={styles.container}>
            <Card className={styles.formCard}>
                <div className={styles.header}>
                    <div className={styles.iconWrapper}>
                        <Zap className={styles.headerIcon} size={24} />
                    </div>
                    <h2 className={styles.title}>{t('gen_title')}</h2>
                    <p className={styles.subtitle}>{t('gen_subtitle')}</p>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.grid}>
                        <Input
                            name="businessType"
                            label={t('gen_label_business')}
                            placeholder={t('gen_placeholder_message')}
                            value={formData.businessType}
                            onChange={handleChange}
                            required
                        />
                        <Select
                            name="language"
                            label={t('gen_label_language')}
                            options={[
                                { label: 'Español', value: 'Español' },
                                { label: 'English', value: 'English' },
                                { label: 'Deutsch', value: 'Deutsch' },
                                { label: 'Français', value: 'Français' }
                            ]}
                            value={formData.language}
                            onChange={handleChange}
                        />
                    </div>

                    <div className={styles.grid}>
                        <Select
                            name="channel"
                            label={t('gen_label_channel')}
                            options={[
                                { label: 'Email', value: 'Email' },
                                { label: 'WhatsApp', value: 'WhatsApp' },
                                { label: 'LinkedIn', value: 'LinkedIn' },
                                { label: 'Web Message', value: 'Mensaje web' }
                            ]}
                            value={formData.channel}
                            onChange={handleChange}
                        />
                    </div>

                    <TextArea
                        name="message"
                        label={t('gen_label_message')}
                        placeholder={t('gen_placeholder_message')}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                    />

                    <div className={styles.grid}>
                        <Select
                            name="goal"
                            label={t('gen_label_goal')}
                            options={[
                                { label: 'Close Sale', value: 'Cerrar venta' },
                                { label: 'Calm Client', value: 'Calmar cliente' },
                                { label: 'Answer Question', value: 'Resolver duda' },
                                { label: 'Reject Request', value: 'Rechazar petición' },
                                { label: 'Follow Up', value: 'Seguimiento' }
                            ]}
                            value={formData.goal}
                            onChange={handleChange}
                        />
                        <Select
                            name="tone"
                            label={t('gen_label_tone')}
                            options={[
                                { label: 'Very Professional', value: 'Muy profesional' },
                                { label: 'Friendly / Close', value: 'Cercano', disabled: !isPremium },
                                { label: 'Sales / Commercial', value: 'Comercial', disabled: !isPremium },
                                { label: 'Firm but Polite', value: 'Firme pero educado', disabled: !isPremium }
                            ]}
                            value={formData.tone}
                            onChange={handleChange}
                        />
                    </div>

                    <div className={styles.grid}>
                        <Select
                            name="length"
                            label={t('gen_label_length')}
                            options={[
                                { label: 'Short', value: 'Muy corta' },
                                { label: 'Medium', value: 'Media', disabled: !isPremium },
                                { label: 'Detailed', value: 'Detallada', disabled: !isPremium }
                            ]}
                            value={formData.length}
                            onChange={handleChange}
                        />
                        <Select
                            name="templateType"
                            label="Template (Optional)"
                            placeholder="None"
                            options={[
                                { label: 'Sales Pitch', value: 'Venta', disabled: !isPremium },
                                { label: 'Complaint Handling', value: 'Queja' },
                                { label: 'Budget Proposal', value: 'Presupuesto', disabled: !isPremium },
                                { label: 'Payment Reminder', value: 'Cobro' }
                            ]}
                            value={formData.templateType}
                            onChange={handleChange}
                        />
                    </div>

                    <div className={styles.actions}>
                        <Button
                            type="submit"
                            size="lg"
                            className={styles.submitBtn}
                            isLoading={isGenerating}
                            rightIcon={<Send size={18} />}
                        >
                            {t('gen_btn_generate')}
                        </Button>
                    </div>
                </form>
            </Card>

            {response && <ResponseDisplay content={response} context={formData} />}
        </div>
    );
};
