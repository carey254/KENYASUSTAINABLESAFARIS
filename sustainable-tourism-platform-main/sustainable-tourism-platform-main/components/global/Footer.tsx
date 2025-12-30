"use client";

import Link from 'next/link';
import { Container } from '../ui/Layout';
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-[#1A2F1A] text-white pt-16 pb-8">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-2xl font-bold text-primary">Sustainable Tourism</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Minimizing negative impacts by striking a balance between conservation and economic viability.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition"><Facebook size={18} /></a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition"><Instagram size={18} /></a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition"><Twitter size={18} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6">Explore</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/destinations" className="hover:text-primary transition">Safari Packages</Link></li>
                            <li><Link href="/destinations?filter=coastal" className="hover:text-primary transition">Coastal Getaways</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition">Our Mission</Link></li>
                            <li><Link href="#stories" className="hover:text-primary transition">Travel Stories</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6">Contact</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex gap-3 items-start">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span>Westlands, Nairobi, Kenya</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span>hello@sustainabletourism.co.ke</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <span>+254 798 660 259</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6">Join the Journey</h4>
                        <p className="text-gray-400 text-sm mb-4">Get the latest eco-travel tips and exclusive offers.</p>
                        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition text-white"
                            />
                            <button className="w-full bg-primary text-white font-medium py-3 rounded-lg hover:bg-[#257548] transition cursor-pointer">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Sustainable Tourism. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white transition">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition">Terms of Service</Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
