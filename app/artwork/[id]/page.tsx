import { getArtworkById } from '@/lib/supabase';
import ArtworkDetailView from '@/components/artwork/ArtworkDetailView';
import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

type Props = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const artwork = await getArtworkById(id);

    if (!artwork) {
        return {
            title: 'Artwork Not Found',
        };
    }

    return {
        title: artwork.title,
        description: artwork.description || `Exquisite ${artwork.category} artwork by J.`,
        openGraph: {
            title: artwork.title,
            description: artwork.description || `Exquisite ${artwork.category} artwork by J.`,
            images: [
                {
                    url: artwork.image_url,
                    width: 800,
                    height: 800,
                    alt: artwork.title,
                },
            ],
        },
    };
}

export default async function ArtworkDetailPage({ params }: Props) {
    const { id } = await params;
    const artwork = await getArtworkById(id);

    if (!artwork) {
        return (
            <div className="container px-4 py-32 mx-auto text-center">
                <h1 className="text-3xl font-bold mb-4">Artwork Not Found</h1>
                <p className="text-muted-foreground mb-8">The piece you're looking for doesn't exist or has been removed.</p>
                <Button asChild>
                    <Link href="/gallery">Return to Gallery</Link>
                </Button>
            </div>
        );
    }

    return <ArtworkDetailView artwork={artwork} />;
}
