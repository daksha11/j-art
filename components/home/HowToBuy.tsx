'use client';

import { motion } from 'framer-motion';
import { Search, MessageCircle, Wallet } from 'lucide-react';

export default function HowToBuy() {
    const steps = [
        {
            icon: <Search className="h-8 w-8" />,
            title: "Explore",
            description: "Browse through the gallery and find a piece that resonates with your space and spirit."
        },
        {
            icon: <MessageCircle className="h-8 w-8" />,
            title: "Inquire",
            description: "Click the WhatsApp or Inquiry button on any piece to start a direct conversation with me."
        },
        {
            icon: <Wallet className="h-8 w-8" />,
            title: "Secure",
            description: "We'll finalize details and shipping manually. Once confirmed, your new art begins its journey."
        }
    ];

    return (
        <section className="py-24 bg-background">
            <div className="container px-4 mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 tracking-tight">How to Own a Piece</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Acquiring original art is a personal experience. I keep the process simple and direct to ensure
                        every collector feels a connection to their new acquisition.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.8 }}
                            className="group"
                        >
                            <div className="mb-6 flex justify-center">
                                <div className="w-20 h-20 flex items-center justify-center rounded-3xl bg-neutral-50 dark:bg-neutral-900 border-2 border-neutral-100 dark:border-neutral-800 transition-all duration-300 group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-neutral-100 dark:group-hover:text-black group-hover:rotate-6">
                                    {step.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
