"use client";

import Image from 'next/image';
import { Clock, Check } from 'lucide-react';
import { Button } from '../ui/Button';

export interface PackageProps {
    id: string;
    title: string;
    duration: string;
    price: number; // in KES
    image: string;
    highlights: string[];
    category: 'budget' | 'mid-range' | 'luxury';
}

export function PackageCard({ pkg }: { pkg: PackageProps }) {
    const whatsappUrl = `https://wa.me/254700000000?text=${encodeURIComponent(`I'm interested in the ${pkg.title} package starting at KES ${pkg.price.toLocaleString()}`)}`;

    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col h-full group">
            <div className="relative h-64 overflow-hidden">
                <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-primary shadow-sm">
                    {pkg.category}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-xl font-bold text-gray-900">{pkg.title}</h3>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <Clock size={16} />
                    <span>{pkg.duration}</span>
                </div>

                <div className="space-y-2 mb-6 flex-1">
                    {pkg.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex gap-2 items-start text-sm text-gray-600">
                            <Check size={16} className="text-primary mt-0.5 shrink-0" />
                            <span>{highlight}</span>
                        </div>
                    ))}
                </div>

                <div className="pt-6 border-t border-gray-50 flex items-center justify-between mt-auto">
                    <div>
                        <p className="text-xs text-gray-400 uppercase">Starts from</p>
                        <p className="text-lg font-bold text-primary">KES {pkg.price.toLocaleString()}</p>
                    </div>
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(whatsappUrl, '_blank')}
                    >
                        Get Itinerary
                    </Button>
                </div>
            </div>
        </div>
    );
}
