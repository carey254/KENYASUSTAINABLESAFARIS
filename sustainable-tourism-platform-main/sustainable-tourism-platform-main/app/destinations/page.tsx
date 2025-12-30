import { DestinationGallery } from '@/components/destinations/DestinationGallery';
import { Container } from '@/components/ui/Layout';

export default function DestinationsPage() {
    return (
        <div className="pt-12">
            <Container className="text-center mb-4">
                <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Explore Our Packages</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    From budget-friendly camping to exclusive luxury lodges, find the perfect safari that fits your style.
                </p>
            </Container>

            <DestinationGallery />
        </div>
    );
}
