'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArtworkCardProps } from '@/types/artwork';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

export default function ArtworkCard({ artwork }: ArtworkCardProps) {
    const { id, title, price, image_url, is_available, category } = artwork;

    return (
        <motion.div
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
        >
            <Link href={`/artwork/${id}`}>
                <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-0 relative aspect-[4/5] overflow-hidden">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                            className="h-full w-full"
                        >
                            <Image
                                src={image_url}
                                alt={title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        </motion.div>

                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm border-none font-medium">
                                {category}
                            </Badge>
                            {!is_available && (
                                <Badge variant="destructive" className="font-medium">
                                    Sold
                                </Badge>
                            )}
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col items-start p-4 bg-background">
                        <h3 className="font-semibold text-lg line-clamp-1">{title}</h3>
                        {price && (
                            <p className="text-muted-foreground font-medium mt-1">
                                ${price.toLocaleString()}
                            </p>
                        )}
                    </CardFooter>
                </Card>
            </Link>
        </motion.div>
    );
}
