'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Artwork } from '@/types/artwork';
import { getFeaturedArtworks } from '@/lib/supabase';
import ArtworkGrid from '../artwork/ArtworkGrid';

export default function FeaturedArtworks() {
    const [artworks, setArtworks] = useState<Artwork[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadFeatured() {
            try {
                const data = await getFeaturedArtworks();
                setArtworks(data);
            } catch (error) {
                console.error('Failed to load featured artworks:', error);
            } finally {
                setLoading(false);
            }
        }
        loadFeatured();
    }, []);

    return (
        <section className="py-24 bg-background border-y">
            <div className="container px-4 mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:max-w-xl"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                            Featured Creations
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            A curated selection of defining pieces that represent the core of my current artistic journey.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Button asChild variant="ghost" className="text-base font-semibold group h-12">
                            <Link href="/gallery">
                                View All Works
                                <ChevronRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>
                    </motion.div>
                </div>

                <ArtworkGrid artworks={artworks} isLoading={loading} />
            </div>
        </section>
    );
}
