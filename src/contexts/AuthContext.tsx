import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../services/supabaseClient';

interface Profile {
    id: string;
    email: string;
    business_name?: string;
    full_name?: string;
    default_business_type?: string;
    default_tone?: string;
    default_language?: string;
}

interface Subscription {
    status: 'free' | 'premium' | 'cancelled';
    plan_type?: 'monthly' | 'yearly';
}

interface AuthContextType {
    user: User | null;
    session: Session | null;
    profile: Profile | null;
    subscription: Subscription | null;
    isPremium: boolean;
    loading: boolean;
    signInWithGoogle: () => Promise<void>;
    signInWithEmail: (email: string, password: string) => Promise<{ error: Error | null }>;
    signUpWithEmail: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    session: null,
    profile: null,
    subscription: null,
    isPremium: false,
    loading: true,
    signInWithGoogle: async () => { },
    signInWithEmail: async () => ({ error: null }),
    signUpWithEmail: async () => ({ error: null }),
    signOut: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [subscription, setSubscription] = useState<Subscription | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchUserData = async (userId: string) => {
        if (!supabase) return;

        // Fetch profile
        const { data: profileData } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();

        // Fetch subscription
        const { data: subData } = await supabase
            .from('subscriptions')
            .select('*')
            .eq('user_id', userId)
            .single();

        if (profileData) setProfile(profileData);
        if (subData) setSubscription(subData);
    };

    useEffect(() => {
        if (!supabase) {
            setLoading(false);
            return;
        }

        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchUserData(session.user.id);
            } else {
                setLoading(false);
            }
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchUserData(session.user.id).finally(() => setLoading(false));
            } else {
                setProfile(null);
                setSubscription(null);
                setLoading(false);
            }
        });

        // SAFETY TIMEOUT: Force app to load if Supabase hangs (e.g. network issues/bad init)
        const safetyTimeout = setTimeout(() => {
            setLoading((currentLoading) => {
                if (currentLoading) {
                    console.warn('AuthContext: Loading timed out, forcing render.');
                    return false;
                }
                return currentLoading;
            });
        }, 3000);

        return () => {
            subscription.unsubscribe();
            clearTimeout(safetyTimeout);
        };
    }, []);

    const signInWithGoogle = async () => {
        if (!supabase) return;
        await supabase.auth.signInWithOAuth({
            provider: 'google',
        });
    };

    const signInWithEmail = async (email: string, password: string) => {
        if (!supabase) return { error: new Error("Supabase not configured") };
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        return { error };
    };

    const signUpWithEmail = async (email: string, password: string, fullName: string) => {
        if (!supabase) return { error: new Error("Supabase not configured") };
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
            },
        });
        return { error };
    };

    const signOut = async () => {
        if (supabase) {
            await supabase.auth.signOut();
        }
    };

    const isPremium = subscription?.status === 'premium';

    return (
        <AuthContext.Provider value={{
            user,
            session,
            profile,
            subscription,
            isPremium,
            loading,
            signInWithGoogle,
            signInWithEmail,
            signUpWithEmail,
            signOut
        }}>
            {children}
        </AuthContext.Provider>
    );
};
