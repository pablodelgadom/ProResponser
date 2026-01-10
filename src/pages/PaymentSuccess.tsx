import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { supabase } from '../services/supabaseClient';
import { useAuth } from '../contexts/AuthContext';

export const PaymentSuccess: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

    useEffect(() => {
        const sessionId = searchParams.get('session_id');
        if (!sessionId || !user) {
            setStatus('error');
            return;
        }

        const activateSubscription = async () => {
            if (!supabase) {
                console.error("Supabase client not initialized");
                setStatus('error');
                return;
            }

            try {
                // INSECURE: Client-side update for MVP/Demo purposes only.
                // In production, this MUST be done via Stripe Webhooks.
                const { error } = await supabase
                    .from('subscriptions')
                    .update({
                        status: 'premium',
                        plan_type: 'monthly',
                        updated_at: new Date().toISOString()
                    })
                    .eq('user_id', user.id);

                if (error) throw error;
                setStatus('success');
            } catch (err) {
                console.error('Failed to activate subscription:', err);
                setStatus('error');
            }
        };

        activateSubscription();
    }, [user, searchParams]);

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-bg-base)',
            padding: '1rem'
        }}>
            <Card style={{ maxWidth: '400px', textAlign: 'center', padding: '2rem' }}>
                {status === 'loading' && (
                    <>
                        <Loader2 size={48} className="animate-spin" style={{ margin: '0 auto 1rem', color: 'var(--color-primary)' }} />
                        <h2>Activating Subscription...</h2>
                        <p style={{ color: 'var(--color-text-muted)' }}>Please wait while we confirm your payment.</p>
                    </>
                )}

                {status === 'success' && (
                    <>
                        <CheckCircle size={64} style={{ margin: '0 auto 1rem', color: '#10b981' }} />
                        <h2 style={{ marginBottom: '0.5rem' }}>Welcome to Pro!</h2>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                            Your subscription is now active. You have access to all professional tones and unlimited history.
                        </p>
                        <Button fullWidth onClick={() => navigate('/')}>
                            Start Generating
                        </Button>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <h2 style={{ marginBottom: '0.5rem' }}>Something went wrong</h2>
                        <p style={{ color: 'var(--color-error)', marginBottom: '2rem' }}>
                            We couldn't activate your subscription automatically.
                        </p>
                        <Button variant="secondary" fullWidth onClick={() => navigate('/pricing')}>
                            Return to Pricing
                        </Button>
                    </>
                )}
            </Card>
        </div>
    );
};
