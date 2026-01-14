'use client';

import { motion } from 'framer-motion';

export default function AboutArtist() {
    return (
        <section id="about" className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
            <div className="container px-4 mx-auto">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative aspect-square bg-neutral-200 dark:bg-neutral-800 rounded-2xl overflow-hidden shadow-2xl"
                        >
                            {/* Profile placeholder - This can be replaced with an actual image in Supabase or public folder */}
                            <div className="absolute inset-0 flex items-center justify-center text-7xl font-bold text-neutral-400 select-none italic">
                                J
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl font-bold mb-6 tracking-tight">The Artist Behind the Lens</h2>
                            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    As an artist, my journey is driven by the perpetual curiosity of light, form, and emotion.
                                    Whether through digital tools or physical brushes, I strive to capture moments that feel
                                    both timeless and ephemeral.
                                </p>
                                <p>
                                    My work explores themes of connectivity, solitude, and the inherent beauty found in
                                    imperfection. Every piece is a conversation between my internal world and the
                                    observable reality.
                                </p>
                                <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800">
                                    <h4 className="font-bold text-foreground mb-2 italic">The Philosophy</h4>
                                    <p className="italic text-base">
                                        "Art should not only be seen, it should be felt. It is a bridge across the gaps
                                        of human experience, rendering the complex simple and the silent audible."
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
