import { MetadataRoute } from 'next';
import { getArtworks } from '@/lib/supabase';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://j-art.vercel.app'; // Replace with actual URL

    const artworks = await getArtworks();

    const artworkUrls = artworks.map((artwork) => ({
        url: `${baseUrl}/artwork/${artwork.id}`,
        lastModified: new Date(artwork.updated_at),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${baseUrl}/gallery`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        ...artworkUrls,
    ];
}
