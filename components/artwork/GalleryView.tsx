'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Artwork } from '@/types/artwork';
import ArtworkGrid from '@/components/artwork/ArtworkGrid';
import { Badge } from '@/components/ui/badge';

const categories = ['All', 'Digital', 'Sketch', 'Painting', 'Mixed Media'];

export default function GalleryView({ initialArtworks }: { initialArtworks: Artwork[] }) {
    const [artworks] = useState<Artwork[]>(initialArtworks);
    const [filteredArtworks, setFilteredArtworks] = useState<Artwork[]>(initialArtworks);
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        if (activeCategory === 'All') {
            setFilteredArtworks(artworks);
        } else {
            setFilteredArtworks(artworks.filter(art => art.category === activeCategory));
        }
    }, [activeCategory, artworks]);

    return (
        <div className="container px-4 py-20 mx-auto min-h-screen">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">Original Collection</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Explore the full catalog of works, spanning across digital experiments and traditional techniques.
                </p>
            </motion.div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                    >
                        <Badge
                            variant={activeCategory === category ? 'default' : 'outline'}
                            className="px-6 py-2 text-sm cursor-pointer transition-all hover:scale-105 rounded-full"
                        >
                            {category}
                        </Badge>
                    </button>
                ))}
            </div>

            <ArtworkGrid artworks={filteredArtworks} isLoading={false} />
        </div>
    );
}
