import React, { useState } from 'react';
import { Copy, Check, ThumbsUp, ThumbsDown, Save } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import styles from './ResponseDisplay.module.css';
import { useAuth } from '../../contexts/AuthContext';
import { saveResponse } from '../../services/historyService';
import type { GenerateOptions } from '../../services/aiService';

interface ResponseDisplayProps {
    content: string;
    context: GenerateOptions;
    onFeedback?: (positive: boolean) => void;
}

export const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ content, context, onFeedback }) => {
    const [copied, setCopied] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const { user } = useAuth();

    const handleCopy = async () => {
        await navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSave = async () => {
        if (!user) return;
        setSaving(true);
        try {
            await saveResponse(content, context);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (e) {
            console.error(e);
            alert('Failed to save response. Check console.');
        } finally {
            setSaving(false);
        }
    };

    if (!content) return null;

    return (
        <Card
            className={styles.container}
            actions={
                <div className={styles.topActions} style={{ gap: '0.5rem' }}>
                    {user && (
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={handleSave}
                            disabled={saved || saving}
                            leftIcon={saved ? <Check size={16} /> : <Save size={16} />}
                        >
                            {saved ? 'Saved' : 'Save'}
                        </Button>
                    )}
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleCopy}
                        leftIcon={copied ? <Check size={16} /> : <Copy size={16} />}
                    >
                        {copied ? 'Copied' : 'Copy Text'}
                    </Button>
                </div>
            }
        >
            <div className={styles.contentWrapper}>
                <pre className={styles.responseContent}>{content}</pre>
            </div>

            <div className={styles.feedback}>
                <span className={styles.feedbackLabel}>Was this helpful?</span>
                <div className={styles.feedbackButtons}>
                    <Button variant="ghost" size="sm" onClick={() => onFeedback?.(true)}>
                        <ThumbsUp size={16} />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => onFeedback?.(false)}>
                        <ThumbsDown size={16} />
                    </Button>
                </div>
            </div>
        </Card>
    );
};
