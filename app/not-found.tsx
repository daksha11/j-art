'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-9xl font-extrabold text-neutral-200 dark:text-neutral-800 tracking-tighter mb-4">404</h1>
                <h2 className="text-3xl font-bold mb-6">Lost in the Gallery?</h2>
                <p className="text-lg text-muted-foreground max-w-md mx-auto mb-10">
                    The artwork you're looking for seems to have escaped the canvas. Let's get you back to familiar grounds.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg" className="h-14 px-8 rounded-full">
                        <Link href="/">
                            <Home className="mr-2 h-5 w-5" />
                            Back to Home
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="h-14 px-8 rounded-full">
                        <Link href="/gallery">
                            <ArrowLeft className="mr-2 h-5 w-5" />
                            Browse Gallery
                        </Link>
                    </Button>
                </div>
            </motion.div>
        </div>
    );
}
