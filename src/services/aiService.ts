export interface GenerateOptions {
    businessType: string;
    channel: string;
    message: string;
    goal: string;
    tone: string;
    length: string;
    templateType?: string;
    language: string;
}

const MOCK_RESPONSE = `Hola [Nombre del Cliente],

Gracias por contactarnos. Entiendo que estás buscando [Tema del mensaje].

Para poder ayudarte mejor, me gustaría proponerte [Solución/Propuesta]. Nuestro objetivo es [Beneficio Clave].

Quedo a la espera de tus comentarios para avanzar.

Un saludo,
[Tu Nombre]`;

export async function generateResponse(options: GenerateOptions, apiKey: string = ''): Promise<string> {
    // Real implementation would use fetch to OpenAI/Gemini/Anthropic
    const systemPrompt = `Actúas como un experto senior en comunicación profesional B2B.
    Tu misión es redactar RESPUESTAS PROFESIONALES A CLIENTES en el idioma: ${options.language}.`;

    await new Promise(resolve => setTimeout(resolve, 1500));

    if (options.message.includes('error')) {
        throw new Error('Simulated generation error.');
    }

    return `*** MOCK RESPONSE [${options.language}] ***\n\n${MOCK_RESPONSE}`;
}
