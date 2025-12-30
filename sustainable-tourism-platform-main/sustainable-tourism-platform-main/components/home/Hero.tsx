"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Calendar, MapPin, Users, Search } from 'lucide-react';
import { Container } from '../ui/Layout';
import { Button } from '../ui/Button';

export function Hero() {
    const [location, setLocation] = useState('');
    const [date, setDate] = useState('');
    const [guests, setGuests] = useState('');

    const handleSearch = () => {
        const text = `Hi, I'm interested in a trip to ${location || 'Kenya'} around ${date || 'anytime'} for ${guests || 'my group'}.`;
        window.open(`https://wa.me/254798660259?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <div className="relative h-screen min-h-[600px] flex items-center justify-center text-white overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero.png"
                    alt="Safari Sunset"
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            <Container className="relative z-10 w-full pt-16">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight animate-fade-in-up">
                        Experience Kenya's <br className="hidden md:block" />
                        <span className="text-primary-light italic">Wild Side</span>, Responsibly.
                    </h1>
                    <p className="text-lg md:text-2xl font-light text-gray-200 tracking-wide">
                        Luxury for All.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="mt-12 bg-white rounded-3xl p-4 md:p-2 shadow-2xl max-w-4xl mx-auto transform translate-y-8 animate-fade-in-up delay-200">
                    <div className="flex flex-col md:flex-row gap-4 items-center">

                        {/* Location Input */}
                        <div className="flex-1 w-full px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 flex items-center gap-3">
                            <MapPin className="text-primary w-5 h-5 shrink-0" />
                            <div className="flex-1">
                                <label className="block text-xs text-gray-400 font-medium uppercase tracking-wider">Destination</label>
                                <select
                                    className="w-full text-gray-800 font-medium focus:outline-none bg-transparent appearance-none cursor-pointer"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                >
                                    <option value="" disabled>Where to?</option>
                                    <option value="Masai Mara">Masai Mara</option>
                                    <option value="Diani Beach">Diani Beach</option>
                                    <option value="Amboseli">Amboseli</option>
                                    <option value="Tsavo">Tsavo</option>
                                </select>
                            </div>
                        </div>

                        {/* Date Input */}
                        <div className="flex-1 w-full px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 flex items-center gap-3">
                            <Calendar className="text-primary w-5 h-5 shrink-0" />
                            <div className="flex-1">
                                <label className="block text-xs text-gray-400 font-medium uppercase tracking-wider">When</label>
                                <input
                                    type="date"
                                    className="w-full text-gray-800 font-medium focus:outline-none bg-transparent"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Guests Input */}
                        <div className="flex-1 w-full px-4 py-2 flex items-center gap-3">
                            <Users className="text-primary w-5 h-5 shrink-0" />
                            <div className="flex-1">
                                <label className="block text-xs text-gray-400 font-medium uppercase tracking-wider">Guests</label>
                                <input
                                    type="number"
                                    placeholder="How many?"
                                    min="1"
                                    className="w-full text-gray-800 font-medium focus:outline-none bg-transparent"
                                    value={guests}
                                    onChange={(e) => setGuests(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Search Button */}
                        <Button
                            size="lg"
                            className="w-full md:w-auto md:aspect-square !p-4 rounded-full flex items-center justify-center shrink-0"
                            onClick={handleSearch}
                        >
                            <Search className="w-6 h-6" />
                        </Button>
                    </div>
                </div>
            </Container>
        </div>
    );
}
