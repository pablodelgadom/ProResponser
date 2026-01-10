export const translations = {
    en: {
        // Navigation
        nav_generator: "Generator",
        nav_history: "History",
        nav_pricing: "Pricing",
        nav_settings: "Settings",
        nav_get_pro: "Get Pro",
        nav_logout: "Logout",
        nav_signin: "Sign In",
        nav_start: "Get Started",

        // Generator
        gen_title: "AI Response Generator",
        gen_subtitle: "Create professional business responses in seconds.",
        gen_label_business: "Business Type",
        gen_label_channel: "Channel",
        gen_label_goal: "Goal",
        gen_label_tone: "Tone",
        gen_label_length: "Length",
        gen_label_language: "Response Language",
        gen_label_message: "Client Message",
        gen_placeholder_message: "Paste the email or message you received here...",
        gen_btn_generate: "Generate Response",
        gen_btn_copy: "Copy to Clipboard",

        // History
        hist_title: "Response History",
        hist_empty: "No history yet",
        hist_empty_desc: "Generate your first response to see it here.",

        // Settings
        set_title: "Profile Settings",
        set_saved: "Settings saved successfully!",
        set_label_business: "Default Business Type",
        set_label_tone: "Default Tone",
        set_label_lang: "App Language (UI)",
        set_btn_save: "Save Settings",

        // Pricing
        price_title: "Simple, Transparent Pricing",
        price_subtitle: "Choose the plan that fits your business needs.",
        price_free_title: "Starter",
        price_pro_title: "Professional",
        price_btn_current: "Current Plan",
        price_btn_upgrade: "Upgrade to Pro",
        price_btn_processing: "Processing...",

        // Common
        loading: "Loading...",
        error_generic: "Something went wrong.",
    },
    es: {
        // Navigation
        nav_generator: "Generador",
        nav_history: "Historial",
        nav_pricing: "Precios",
        nav_settings: "Ajustes",
        nav_get_pro: "Hazte Pro",
        nav_logout: "Cerrar Sesión",
        nav_signin: "Iniciar Sesión",
        nav_start: "Empezar",

        // Generator
        gen_title: "Generador de Respuestas IA",
        gen_subtitle: "Crea respuestas de negocios profesionales en segundos.",
        gen_label_business: "Tipo de Negocio",
        gen_label_channel: "Canal",
        gen_label_goal: "Objetivo",
        gen_label_tone: "Tono",
        gen_label_length: "Longitud",
        gen_label_language: "Idioma de Respuesta",
        gen_label_message: "Mensaje del Cliente",
        gen_placeholder_message: "Pega aquí el correo o mensaje que has recibido...",
        gen_btn_generate: "Generar Respuesta",
        gen_btn_copy: "Copiar al Portapapeles",

        // History
        hist_title: "Historial de Respuestas",
        hist_empty: "Aún no hay historial",
        hist_empty_desc: "Genera tu primera respuesta para verla aquí.",

        // Settings
        set_title: "Ajustes de Perfil",
        set_saved: "¡Ajustes guardados correctamente!",
        set_label_business: "Tipo de Negocio por Defecto",
        set_label_tone: "Tono por Defecto",
        set_label_lang: "Idioma de la App (Interfaz)",
        set_btn_save: "Guardar Ajustes",

        // Pricing
        price_title: "Precios Simples y Transparentes",
        price_subtitle: "Elige el plan que mejor se adapte a tu negocio.",
        price_free_title: "Inicial",
        price_pro_title: "Profesional",
        price_btn_current: "Plan Actual",
        price_btn_upgrade: "Mejorar a Pro",
        price_btn_processing: "Procesando...",

        // Common
        loading: "Cargando...",
        error_generic: "Algo salió mal.",
    }
};

export type Language = 'en' | 'es';
export type TranslationKey = keyof typeof translations.en;
