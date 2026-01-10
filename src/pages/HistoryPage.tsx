import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Copy, Clock, MessageSquare, ArrowRight } from 'lucide-react';
import styles from './HistoryPage.module.css';

interface ResponseRecord {
    id: string;
    original_message: string;
    generated_response: string;
    business_type: string;
    channel: string;
    created_at: string;
}

export const HistoryPage: React.FC = () => {
    const { user } = useAuth();
    const [history, setHistory] = useState<ResponseRecord[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            if (!user || !supabase) return;

            const { data, error } = await supabase
                .from('responses')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (data) setHistory(data);
            if (error) console.error('Error fetching history:', error);
            setLoading(false);
        };

        fetchHistory();
    }, [user]);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        // Could add toast notification here
    };

    if (loading) {
        return <div className={styles.loading}>Loading history...</div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Response History</h1>
                <p className={styles.subtitle}>Your past generated responses</p>
            </div>

            {history.length === 0 ? (
                <div className={styles.emptyState}>
                    <MessageSquare size={48} className={styles.emptyIcon} />
                    <h3>No history yet</h3>
                    <p>Generate your first response to see it here.</p>
                    <Button onClick={() => window.location.href = '/'}>
                        Go to Generator
                    </Button>
                </div>
            ) : (
                <div className={styles.grid}>
                    {history.map((record) => (
                        <Card key={record.id} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <div className={styles.meta}>
                                    <span className={styles.badge}>{record.business_type}</span>
                                    <span className={styles.badge}>{record.channel}</span>
                                </div>
                                <span className={styles.date}>
                                    <Clock size={14} />
                                    {new Date(record.created_at).toLocaleDateString()}
                                </span>
                            </div>

                            <div className={styles.content}>
                                <p className={styles.originalMessage}>
                                    <strong>Client Message:</strong> {record.original_message?.substring(0, 80)}...
                                </p>
                            </div>

                            <div className={styles.actions}>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    leftIcon={<Copy size={16} />}
                                    onClick={() => copyToClipboard(record.generated_response)}
                                >
                                    Copy Response
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};
