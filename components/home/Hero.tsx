'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-background">
            {/* Background visual elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 -left-20 w-80 h-80 bg-neutral-200/50 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-neutral-200/50 rounded-full blur-3xl" />
            </div>

            <div className="container relative z-10 px-4 py-32 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-8"
                >
                    <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-muted rounded-full">
                        Available for Commission
                    </span>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter mb-6">
                        <span className="bg-gradient-to-r from-neutral-900 via-neutral-600 to-neutral-400 dark:from-neutral-100 dark:via-neutral-400 dark:to-neutral-600 bg-clip-text text-transparent italic">
                            J
                        </span>
                        <span className="text-neutral-900 dark:text-neutral-100">.ART</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed font-normal">
                        Exploring the intersection of digital precision and handcrafted soul.
                        Original artworks that transcend mediums and capture the unseen.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Button asChild size="lg" className="h-14 px-8 text-base font-semibold group rounded-full">
                        <Link href="/gallery">
                            View Collection
                            <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base font-semibold rounded-full border-2">
                        <Link href="/#about">The Philosophy</Link>
                    </Button>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-1 h-12 rounded-full bg-muted flex items-start justify-center p-1">
                    <motion.div
                        animate={{ y: [0, 24, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-full h-3 rounded-full bg-neutral-400"
                    />
                </div>
            </motion.div>
        </section>
    );
}
