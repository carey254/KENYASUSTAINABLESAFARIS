"use client";

import { Container, Section } from '../ui/Layout';
import { Star, CheckCircle } from 'lucide-react';

const reviews = [
    {
        author: "Justin M.",
        location: "Diani Beach",
        text: "Booked Diani in 5 mins. The whatsapp team was super responsive!",
        rating: 5,
    },
    {
        author: "Sarah K.",
        location: "Masai Mara",
        text: "Incredible definition of luxury on a budget. The camp was perfect.",
        rating: 5,
    },
    {
        author: "David O.",
        location: "Mt Kenya",
        text: "Safe, well organized, and exactly as promised. Highly recommend.",
        rating: 5,
    },
    {
        author: "Amani T.",
        location: "Tsavo West",
        text: "Saw the big 5! The driver was very knowledgeable.",
        rating: 4,
    },
];

export function SocialProof() {
    return (
        <Section className="bg-gray-50 border-y border-gray-100/50">
            <Container>
                <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="font-serif text-3xl font-bold mb-2">Trusted by 2,000+ Explorers</h2>
                        <p className="text-gray-500">Real stories from the wild.</p>
                    </div>
                    <div className="flex gap-2 text-primary font-medium bg-white px-6 py-3 rounded-full shadow-sm">
                        <CheckCircle className="w-5 h-5" />
                        <span>Verified Reviews</span>
                    </div>
                </div>

                {/* Horizontal Scroll Feed */}
                <div className="flex gap-6 overflow-x-auto pb-8 snap-x scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                    {reviews.map((review, i) => (
                        <div
                            key={i}
                            className="min-w-[300px] md:min-w-[350px] bg-white p-6 rounded-2xl shadow-sm border border-gray-100 snap-center transform hover:-translate-y-1 transition duration-300"
                        >
                            <div className="flex gap-1 mb-4 text-yellow-400">
                                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-700 italic mb-6">"{review.text}"</p>
                            <div className="flex justify-between items-center text-sm border-t border-gray-50 pt-4">
                                <span className="font-bold text-gray-900">{review.author}</span>
                                <span className="text-primary font-medium">{review.location}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
