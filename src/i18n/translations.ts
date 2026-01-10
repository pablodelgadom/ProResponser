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
        gen_label_business: "Business",
        gen_label_channel: "Channel",
        gen_label_goal: "Goal",
        gen_label_tone: "Tone",
        gen_label_length: "Length",
        gen_label_language: "Language",
        gen_label_template: "Template (Optional)",
        gen_label_message: "Message",
        gen_placeholder_message: "Paste the email or message you received here...",
        gen_btn_generate: "Generate Response",
        gen_btn_copy: "Copy to Clipboard",

        // Options
        opt_tone_prof: "Very Professional",
        opt_tone_friendly: "Friendly / Close",
        opt_tone_sales: "Sales / Commercial",
        opt_tone_firm: "Firm but Polite",

        opt_goal_sale: "Close Sale",
        opt_goal_calm: "Calm Client",
        opt_goal_answer: "Answer Question",
        opt_goal_reject: "Reject Request",
        opt_goal_followup: "Follow Up",

        opt_len_short: "Short",
        opt_len_medium: "Medium",
        opt_len_detail: "Detailed",

        opt_temp_sales: "Sales Pitch",
        opt_temp_complaint: "Complaint Handling",
        opt_temp_budget: "Budget Proposal",
        opt_temp_payment: "Payment Reminder",

        // History
        hist_title: "Response History",
        hist_empty: "No history yet",
        hist_empty_desc: "Generate your first response to see it here.",

        // Settings
        set_title: "Profile Settings",
        set_saved: "Settings saved successfully!",
        set_label_business: "Default Business",
        set_label_tone: "Default Tone",
        set_label_lang: "App Language",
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

        // Footer
        footer_terms: "Terms & Conditions",
        footer_privacy: "Privacy Policy",
        footer_copyright: "© 2026 ProResponser AI. Professional B2B Communication.",

        // Legal
        legal_terms_title: "Terms & Conditions",
        legal_privacy_title: "Privacy Policy",
        legal_last_updated: "Last updated: January 2026",
        legal_placeholder: "This is a generic placeholder legal document. For a real product, you should consult with a lawyer.",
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
        gen_label_business: "Negocio",
        gen_label_channel: "Canal",
        gen_label_goal: "Objetivo",
        gen_label_tone: "Tono",
        gen_label_length: "Longitud",
        gen_label_language: "Idioma",
        gen_label_template: "Plantilla (Opcional)",
        gen_label_message: "Mensaje",
        gen_placeholder_message: "Pega aquí el correo o mensaje que has recibido...",
        gen_btn_generate: "Generar Respuesta",
        gen_btn_copy: "Copiar al Portapapeles",

        // Options
        opt_tone_prof: "Muy Profesional",
        opt_tone_friendly: "Cercano / Amable",
        opt_tone_sales: "Comercial / Ventas",
        opt_tone_firm: "Firme pero educado",

        opt_goal_sale: "Cerrar Venta",
        opt_goal_calm: "Calmar Cliente",
        opt_goal_answer: "Resolver Duda",
        opt_goal_reject: "Rechazar Petición",
        opt_goal_followup: "Seguimiento",

        opt_len_short: "Corta",
        opt_len_medium: "Media",
        opt_len_detail: "Detallada",

        opt_temp_sales: "Discurso de Venta",
        opt_temp_complaint: "Gestión de Quejas",
        opt_temp_budget: "Propuesta de Presupuesto",
        opt_temp_payment: "Recordatorio de Cobro",

        // History
        hist_title: "Historial de Respuestas",
        hist_empty: "Aún no hay historial",
        hist_empty_desc: "Genera tu primera respuesta para verla aquí.",

        // Settings
        set_title: "Ajustes de Perfil",
        set_saved: "¡Ajustes guardados correctamente!",
        set_label_business: "Negocio por Defecto",
        set_label_tone: "Tono por Defecto",
        set_label_lang: "Idioma de la App",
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

        // Footer
        footer_terms: "Términos y Condiciones",
        footer_privacy: "Política de Privacidad",
        footer_copyright: "© 2026 ProResponser AI. Comunicación B2B Profesional.",

        // Legal
        legal_terms_title: "Términos y Condiciones",
        legal_privacy_title: "Política de Privacidad",
        legal_last_updated: "Última actualización: Enero 2026",
        legal_placeholder: "Este es un documento legal genérico de ejemplo. Para un producto real, deberías consultar con un abogado.",
    }
};

export type Language = 'en' | 'es';
export type TranslationKey = keyof typeof translations.en;
