import { supabase } from './supabaseClient';
import type { GenerateOptions } from './aiService';

export interface SavedResponse {
    id: string;
    user_id: string;
    original_message: string;
    generated_response: string;
    context: GenerateOptions;
    created_at: string;
}

export async function saveResponse(response: string, options: GenerateOptions): Promise<SavedResponse | null> {
    if (!supabase) return null;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
        .from('saved_responses')
        .insert({
            user_id: user.id,
            original_message: options.message,
            generated_response: response,
            context: options
        })
        .select()
        .single();

    if (error) {
        console.error('Error saving response:', error);
        throw error;
    }

    return data;
}
