import { loadStripe } from '@stripe/stripe-js';

const STRIPE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

export const redirectToCheckout = async (priceId: string) => {
    // MOCK MODE: If no Stripe key is configured, verify locally.
    if (!STRIPE_KEY || STRIPE_KEY === 'your_stripe_key_here') {
        console.warn('⚠️ Stripe Key missing. Using MOCK PAYMENT mode.');

        // Simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Redirect to success page directly
        window.location.href = '/payment-success?session_id=mock_session_123';
        return;
    }

    // REAL MODE
    const stripe = await loadStripe(STRIPE_KEY);
    if (!stripe) throw new Error('Failed to load Stripe');

    const { error } = await stripe.redirectToCheckout({
        lineItems: [{ price: priceId, quantity: 1 }],
        mode: 'subscription',
        successUrl: `${window.location.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${window.location.origin}/payment-cancel`,
    });

    if (error) {
        throw error;
    }
};
