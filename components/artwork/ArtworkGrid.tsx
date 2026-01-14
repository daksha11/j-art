import { ArtworkGridProps } from '@/types/artwork';
import ArtworkCard from './ArtworkCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function ArtworkGrid({ artworks, isLoading = false }: ArtworkGridProps) {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex flex-col space-y-3">
                        <Skeleton className="aspect-[4/5] w-full rounded-xl" />
                        <Skeleton className="h-6 w-3/4 rounded-md" />
                        <Skeleton className="h-4 w-1/4 rounded-md" />
                    </div>
                ))}
            </div>
        );
    }

    if (artworks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <h3 className="text-xl font-medium text-muted-foreground">No artworks found</h3>
                <p className="mt-2 text-muted-foreground">Check back later for new additions to the collection.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {artworks.map((artwork) => (
                <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
        </div>
    );
}
