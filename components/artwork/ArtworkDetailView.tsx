'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MessageCircle,
    ChevronLeft,
    Maximize2,
    X,
    Share2,
    CheckCircle2,
    Tag
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Artwork } from '@/types/artwork';

export default function ArtworkDetailView({ artwork }: { artwork: Artwork }) {
    const router = useRouter();
    const [isZoomed, setIsZoomed] = useState(false);
    const [showCopyFeedback, setShowCopyFeedback] = useState(false);

    const handleWhatsAppInquiry = () => {
        const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '1234567890';
        const message = encodeURIComponent(`Hi, I'm interested in buying "${artwork.title}" (ID: ${artwork.id}). Is it still available?`);
        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
    };

    const copyToClipboard = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(window.location.href);
            setShowCopyFeedback(true);
            setTimeout(() => setShowCopyFeedback(false), 2000);
        }
    };

    return (
        <div className="container px-4 py-20 mx-auto min-h-screen">
            <button
                onClick={() => router.back()}
                className="flex items-center text-muted-foreground hover:text-foreground transition-colors mb-12 group"
            >
                <ChevronLeft className="h-5 w-5 mr-1 transition-transform group-hover:-translate-x-1" />
                Back to Gallery
            </button>

            <div className="flex flex-col lg:flex-row gap-16 items-start">
                {/* Artwork Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full lg:w-2/3"
                >
                    <div className="relative aspect-square lg:aspect-auto lg:h-[700px] w-full bg-neutral-100 dark:bg-neutral-900 rounded-3xl overflow-hidden group">
                        <Image
                            src={artwork.image_url}
                            alt={artwork.title}
                            fill
                            className="object-contain"
                            sizes="(max-width: 1024px) 100vw, 66vw"
                            priority
                        />
                        <button
                            onClick={() => setIsZoomed(true)}
                            className="absolute bottom-6 right-6 p-4 bg-background/80 backdrop-blur-md rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                            <Maximize2 className="h-6 w-6" />
                        </button>
                    </div>
                </motion.div>

                {/* Artwork Info Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full lg:w-1/3 space-y-8"
                >
                    <div>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <Badge variant="outline" className="rounded-full px-4 py-1">
                                {artwork.category}
                            </Badge>
                            {!artwork.is_available && (
                                <Badge variant="destructive" className="rounded-full px-4 py-1">
                                    Sold
                                </Badge>
                            )}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{artwork.title}</h1>
                        <p className="text-2xl font-medium text-primary">
                            {artwork.price ? `$${artwork.price.toLocaleString()}` : "Price upon request"}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-bold flex items-center">
                            <Tag className="h-5 w-5 mr-2" />
                            About the Piece
                        </h3>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {artwork.description || "No description provided for this artwork."}
                        </p>
                        {artwork.medium && (
                            <div className="text-sm text-muted-foreground pt-4 border-t">
                                <strong>Medium:</strong> {artwork.medium}
                            </div>
                        )}
                    </div>

                    <div className="pt-8 space-y-4">
                        <Button
                            onClick={handleWhatsAppInquiry}
                            disabled={!artwork.is_available}
                            size="lg"
                            className="w-full h-16 text-lg font-bold rounded-2xl group"
                        >
                            <MessageCircle className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
                            Buy via WhatsApp
                        </Button>

                        <div className="grid grid-cols-2 gap-4">
                            <Button
                                variant="outline"
                                onClick={copyToClipboard}
                                className="h-14 rounded-2xl"
                            >
                                {showCopyFeedback ? (
                                    <CheckCircle2 className="mr-2 h-5 w-5 text-green-500" />
                                ) : (
                                    <Share2 className="mr-2 h-5 w-5" />
                                )}
                                {showCopyFeedback ? "Link Copied" : "Share Piece"}
                            </Button>
                            <Button
                                variant="outline"
                                className="h-14 rounded-2xl"
                                onClick={() => window.open(`https://instagram.com/${process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE}`, '_blank')}
                            >
                                DM on Instagram
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Zoom Modal */}
            <AnimatePresence>
                {isZoomed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
                    >
                        <button
                            onClick={() => setIsZoomed(false)}
                            className="absolute top-10 right-10 p-4 text-white hover:bg-white/10 rounded-full transition-colors"
                        >
                            <X className="h-10 w-10" />
                        </button>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-6xl h-[80vh]"
                        >
                            <Image
                                src={artwork.image_url}
                                alt={artwork.title}
                                fill
                                className="object-contain"
                                sizes="100vw"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
