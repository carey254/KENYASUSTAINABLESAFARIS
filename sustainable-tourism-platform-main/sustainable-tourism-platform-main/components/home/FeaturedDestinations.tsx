"use client";

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Container, Section } from '../ui/Layout';
import { Button } from '../ui/Button';

const destinations = [
    {
        title: "3 Days Tsavo West",
        category: "Safari",
        price: "189,000",
        image: "/images/tsavo.png",
        description: "A bunch of red elephants and Kilimanjaro views.",
        link: "https://wa.me/254798660259?text=I'm%20interested%20in%20Tsavo%20West"
    },
    {
        title: "Diani Beach Retreat",
        category: "Coast",
        price: "85,000",
        image: "/images/diani.png",
        description: "Pristine white sands and turquoise waters.",
        link: "https://wa.me/254798660259?text=I'm%20interested%20in%20Diani"
    },
    {
        title: "Mt Kenya Adventure",
        category: "Hiking",
        price: "45,000",
        image: "/images/hiking.png",
        description: "Conquer the second highest peak in Africa.",
        link: "https://wa.me/254798660259?text=I'm%20interested%20in%20Hiking"
    }
];

export function FeaturedDestinations() {
    return (
        <Section>
            <Container>
                <div className="text-center mb-16">
                    <span className="text-primary font-medium tracking-wider uppercase text-sm">Curated Experiences</span>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-6">Popular Itineraries</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Handpicked packages that blend adventure with sustainability.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {destinations.map((dest) => (
                        <div key={dest.title} className="group cursor-pointer">
                            <div className="relative h-[450px] rounded-2xl overflow-hidden mb-6">
                                <Image
                                    src={dest.image}
                                    alt={dest.title}
                                    fill
                                    className="object-cover transition duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-primary">
                                    {dest.category}
                                </div>

                                <div className="absolute bottom-6 left-6 right-6 text-white">
                                    <h3 className="font-serif text-2xl font-bold mb-2">{dest.title}</h3>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-light opacity-90">Starting from</span>
                                        <span className="font-bold text-lg text-primary-light">KES {dest.price}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <p className="text-gray-600 font-medium group-hover:text-primary transition">Get Itinerary</p>
                                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition">
                                    <ArrowRight size={18} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Button variant="outline" size="lg" onClick={() => window.open('https://wa.me/254798660259', '_blank')}>
                        View All Destinations
                    </Button>
                </div>
            </Container>
        </Section>
    );
}
