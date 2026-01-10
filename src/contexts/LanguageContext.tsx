import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';
import type { Language, TranslationKey } from '../i18n/translations';
import { useAuth } from './AuthContext';
import { supabase } from '../services/supabaseClient';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => Promise<void>;
    t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType>({
    language: 'en',
    setLanguage: async () => { },
    t: (key) => key,
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { profile, user } = useAuth();
    // Initialize immediately from localStorage or Browser to avoid blocking render
    const [language, setLan] = useState<Language>(() => {
        const savedLang = localStorage.getItem('app_language') as Language;
        if (savedLang && (savedLang === 'en' || savedLang === 'es')) {
            return savedLang;
        }
        return navigator.language.startsWith('es') ? 'es' : 'en';
    });

    // Sync with Profile in background (does not block render)
    useEffect(() => {
        if (profile?.default_language) {
            const dbLangRaw = profile.default_language.toLowerCase();
            if (dbLangRaw.includes('español') || dbLangRaw === 'es') {
                if (language !== 'es') setLan('es');
            } else if (dbLangRaw.includes('english') || dbLangRaw === 'en') {
                if (language !== 'en') setLan('en');
            }
        }
    }, [profile]);

    const setLanguage = async (lang: Language) => {
        setLan(lang);
        localStorage.setItem('app_language', lang);

        if (user && supabase) {
            try {
                // Update Supabase Profile (fire and forget / background)
                // Map code 'en'/'es' to the full string stored in DB if needed, 
                // OR just store the code. The previous schema used 'Español' as text.
                // Let's stick to the text convention established in settings to avoid breaking the generator pre-fill.
                const dbValue = lang === 'es' ? 'Español' : 'English';

                await supabase
                    .from('profiles')
                    .update({ default_language: dbValue })
                    .eq('id', user.id);
            } catch (err) {
                console.error('Failed to sync language to profile:', err);
            }
        }
    };

    const t = (key: TranslationKey): string => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};
