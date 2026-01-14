import { getArtworks } from '@/lib/supabase';
import GalleryView from '@/components/artwork/GalleryView';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Gallery',
    description: 'Explore the full collection of original artworks by J. Browse through digital paintings, sketches, and more.',
    openGraph: {
        title: 'Gallery | J.ART',
        description: 'Explore the full collection of original artworks by J.',
    },
};

export default async function GalleryPage() {
    const artworks = await getArtworks();
    return <GalleryView initialArtworks={artworks} />;
}
