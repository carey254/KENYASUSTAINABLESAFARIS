"use client";

import { useState } from 'react';
import { Container, Section } from '../ui/Layout';
import { PackageCard, PackageProps } from './PackageCard';
import { clsx } from 'clsx';

const packages: PackageProps[] = [
    // Budget
    {
        id: 'b1',
        title: '3-Day Mara Group Join',
        duration: '3 Days / 2 Nights',
        price: 35000,
        image: '/images/tsavo.png', // reusing tsavo image as generic safari
        category: 'budget',
        highlights: ['Transport in Tour Van', 'Budget Camp Accommodation', 'Shared Game Drives'],
    },
    {
        id: 'b2',
        title: 'Naivasha Weekend Gateaway',
        duration: '2 Days / 1 Night',
        price: 18000,
        image: '/images/hiking.png', // reusing hiking/nature
        category: 'budget',
        highlights: ['Boat Ride Included', 'Hells Gate Hike', 'Budget Hotel'],
    },
    // Mid-Range
    {
        id: 'm1',
        title: '4-Day Tsavo & Salt Lick',
        duration: '4 Days / 3 Nights',
        price: 85000,
        image: '/images/tsavo.png',
        category: 'mid-range',
        highlights: ['Stay at Salt Lick Lodge', 'Private Safari Minivan', 'Unlimited Game Drives'],
    },
    {
        id: 'm2',
        title: 'Diani Beach Relaxation',
        duration: '5 Days / 4 Nights',
        price: 95000,
        image: '/images/diani.png',
        category: 'mid-range',
        highlights: ['Half Board Resort', 'SGR Transfers Included', 'Glass Bottom Boat Trip'],
    },
    // Luxury
    {
        id: 'l1',
        title: '7-Day Magical Kenya Fly-in',
        duration: '7 Days / 6 Nights',
        price: 460000,
        image: '/images/tsavo.png',
        category: 'luxury',
        highlights: ['Fly-in to all parks', 'Luxury Tented Camps (SOPA/Serena)', 'Private 4x4 Landcruiser'],
    },
    {
        id: 'l2',
        title: 'Exclusive Masai Mara Honeymoon',
        duration: '4 Days / 3 Nights',
        price: 360000,
        image: '/images/tsavo.png',
        category: 'luxury',
        highlights: ['Hot Air Balloon Ride', 'Private Bush Dinner', '5-Star Luxury Lodge'],
    },
];

const tabs = [
    { id: 'budget', label: 'Budget Saver' },
    { id: 'mid-range', label: 'Mid-Range' },
    { id: 'luxury', label: 'Luxury' },
];

export function DestinationGallery() {
    const [activeTab, setActiveTab] = useState('mid-range');

    const filtered = packages.filter(p => p.category === activeTab);

    return (
        <Section>
            <Container>
                {/* Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="flex p-1 bg-gray-100/80 backdrop-blur-sm rounded-full overflow-x-auto max-w-full">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={clsx(
                                    'px-6 py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 whitespace-nowrap',
                                    activeTab === tab.id
                                        ? 'bg-white text-primary shadow-sm'
                                        : 'text-gray-500 hover:text-gray-900'
                                )}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
                    {filtered.map((pkg) => (
                        <PackageCard key={pkg.id} pkg={pkg as any} />
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        <p>No packages found in this category yet.</p>
                    </div>
                )}
            </Container>
        </Section>
    );
}
