import React from 'react';
import { useNavigate } from 'react-router-dom';
import { XCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export const PaymentCancel: React.FC = () => {
    const navigate = useNavigate();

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
                <XCircle size={64} style={{ margin: '0 auto 1rem', color: 'var(--color-text-muted)' }} />
                <h2 style={{ marginBottom: '0.5rem' }}>Payment Cancelled</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                    No worries, you haven't been charged. You can try again whenever you like.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                    <Button variant="primary" fullWidth onClick={() => navigate('/pricing')}>
                        Try Again
                    </Button>
                    <Button variant="ghost" fullWidth onClick={() => navigate('/')}>
                        Return Home
                    </Button>
                </div>
            </Card>
        </div>
    );
};
