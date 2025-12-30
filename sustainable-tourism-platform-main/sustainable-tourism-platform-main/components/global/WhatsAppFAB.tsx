"use client";

import { MessageCircle } from 'lucide-react';

export function WhatsAppFAB() {
    return (
        <a
            href="https://wa.me/254798660259?text=Hi,%20I'm%20interested%20in%20a%20safari%20trip!"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20bd5a] hover:scale-105 transition-all duration-300 flex items-center gap-2 group"
        >
            <MessageCircle className="w-6 h-6 fill-current" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-medium">
                Chat with us
            </span>
        </a>
    );
}
