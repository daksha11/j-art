import { createClient } from '@supabase/supabase-js';
import { Artwork } from '@/types/artwork';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const isPlaceholder = supabaseUrl === 'https://your-project-url-here.supabase.co' || !supabaseUrl;

if (isPlaceholder) {
    console.warn('⚠️ Supabase URL is not configured. Please add your credentials to .env.local');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Fetch all artworks from the database
 */
export async function getArtworks(): Promise<Artwork[]> {
    if (isPlaceholder) return [];

    const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching artworks:', error.message || error);
        return [];
    }

    return data || [];
}

/**
 * Fetch only featured artworks
 */
export async function getFeaturedArtworks(): Promise<Artwork[]> {
    if (isPlaceholder) return [];

    const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(9);

    if (error) {
        console.error('Error fetching featured artworks:', error.message || error);
        return [];
    }

    return data || [];
}

/**
 * Fetch a single artwork by ID
 */
export async function getArtworkById(id: string): Promise<Artwork | null> {
    if (isPlaceholder) return null;

    const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching artwork:', error.message || error);
        return null;
    }

    return data;
}

/**
 * Fetch artworks by category
 */
export async function getArtworksByCategory(category: string): Promise<Artwork[]> {
    if (isPlaceholder) return [];

    const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .eq('category', category)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching artworks by category:', error);
        return [];
    }

    return data || [];
}

/**
 * Fetch only available artworks
 */
export async function getAvailableArtworks(): Promise<Artwork[]> {
    if (isPlaceholder) return [];

    const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .eq('is_available', true)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching available artworks:', error);
        return [];
    }

    return data || [];
}
