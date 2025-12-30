"use client";

import { useState, FormEvent } from 'react';
import { Container, Section } from '@/components/ui/Layout';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        budget: 'Mid-Range',
        destination: '',
        message: ''
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const text = `Hi, I'm ${formData.name}. I'm planning a ${formData.budget} trip to ${formData.destination || 'Kenya'}. ${formData.message}`;
        window.open(`https://wa.me/254700000000?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <div className="min-h-screen bg-gray-50/50">
            <Section>
                <Container>
                    <div className="flex flex-col lg:flex-row gap-16">

                        {/* Text Content */}
                        <div className="flex-1 space-y-8">
                            <div>
                                <span className="text-primary font-bold uppercase tracking-wider text-sm">Get in Touch</span>
                                <h1 className="font-serif text-5xl font-bold mt-2 mb-6">Memories won't make themselves.</h1>
                                <p className="text-gray-600 text-lg">
                                    Let us help you craft the perfect sustainable safari. Chat with our experts directly.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <div className="bg-primary/10 p-3 rounded-full text-primary"><Phone /></div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase font-bold">WhatsApp / Call</p>
                                        <p className="font-medium">+254 798 660 259</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <div className="bg-primary/10 p-3 rounded-full text-primary"><Mail /></div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase font-bold">Email</p>
                                        <p className="font-medium">hello@sustainabletourism.co.ke</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="flex-1 bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100">
                            <h3 className="font-serif text-2xl font-bold mb-6">Plan Your Trip</h3>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
                                        placeholder="Isaac Rob"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget Tier</label>
                                    <select
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition bg-white"
                                        value={formData.budget}
                                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                    >
                                        <option value="Budget Saver">Budget Saver</option>
                                        <option value="Mid-Range">Mid-Range</option>
                                        <option value="Luxury">Luxury</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Destination</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
                                        placeholder="e.g., Masai Mara"
                                        value={formData.destination}
                                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
                                    <textarea
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition resize-none"
                                        placeholder="Tell us about yourself..."
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    />
                                </div>

                                <Button type="submit" size="lg" className="w-full">
                                    Start Chat on WhatsApp
                                </Button>
                                <p className="text-xs text-center text-gray-400">
                                    By clicking above, you'll be redirected to WhatsApp to speak with an agent.
                                </p>
                            </form>
                        </div>

                    </div>
                </Container>
            </Section>
        </div>
    );
}
