'use client';

import Link from 'next/link';
import { Instagram, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
    const instagramHandle = process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || 'j_art';
    const email = process.env.NEXT_PUBLIC_ARTIST_EMAIL || 'contact@j-art.com';

    return (
        <footer className="border-t bg-background">
            <div className="container py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-neutral-100 dark:to-neutral-400 bg-clip-text text-transparent">
                            J
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            Original Digital & Handcrafted Art
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-semibold mb-4">Quick Links</h4>
                        <nav className="flex flex-col space-y-2">
                            <Link
                                href="/"
                                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                                Home
                            </Link>
                            <Link
                                href="/gallery"
                                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                                Gallery
                            </Link>
                            <Link
                                href="/#about"
                                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                                About
                            </Link>
                        </nav>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="text-sm font-semibold mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            {whatsappNumber && (
                                <a
                                    href={`https://wa.me/${whatsappNumber}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                    aria-label="WhatsApp"
                                >
                                    <MessageCircle className="h-5 w-5" />
                                </a>
                            )}
                            <a
                                href={`https://instagram.com/${instagramHandle}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a
                                href={`mailto:${email}`}
                                className="text-muted-foreground hover:text-primary transition-colors"
                                aria-label="Email"
                            >
                                <Mail className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-8 border-t text-center">
                    <p className="text-sm text-muted-foreground">
                        © {currentYear} J. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
