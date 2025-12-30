import Image from 'next/image';
import { Container, Section } from '@/components/ui/Layout';
import { Leaf, ShoppingBag, TreeDeciduous, Heart, Globe, DollarSign, Users } from 'lucide-react';

export default function AboutPage() {
    return (
        <div>
            {/* Mission Section */}
            <Section className="pb-0">
                <Container>
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="flex-1 relative h-[500px] w-full rounded-2xl overflow-hidden shadow-xl">
                            <Image
                                src="/images/culture.png"
                                alt="Maasai Culture"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="flex-1 space-y-6">
                            <span className="text-primary font-bold uppercase tracking-wider text-sm">Our Mission</span>
                            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
                                Striking a balance between conservation and culture.
                            </h1>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Started in 2013, Sustainable Tourism offers services to conservation-minded travelers.
                                We focus on minimizing negative impacts by fostering economic viability for local communities
                                while preserving the breathtaking environment that makes Kenya unique.
                            </p>
                            <div className="grid grid-cols-2 gap-6 pt-4">
                                <div className="space-y-2">
                                    <div className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center text-primary">
                                        <Heart size={20} />
                                    </div>
                                    <h4 className="font-bold">Cultural Respect</h4>
                                </div>
                                <div className="space-y-2">
                                    <div className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center text-primary">
                                        <Globe size={20} />
                                    </div>
                                    <h4 className="font-bold">Eco Awareness</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* Why Us Benefits */}
            <Section className="bg-gray-50 mt-16">
                <Container>
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl font-bold">Why Choose Us?</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Leaf, title: "Environmental", text: "Reducing degradation of ecosystems." },
                            { icon: Users, title: "Cultural", text: "Preserving unique traditions." },
                            { icon: DollarSign, title: "Economic", text: "Fair income for locals." },
                            { icon: Heart, title: "Social", text: "Enhancing community well-being." },
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                                <item.icon className="text-primary w-8 h-8 mb-4" />
                                <h3 className="font-bold text-lg mb-2">{item.title} Benefits</h3>
                                <p className="text-gray-600 text-sm">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Our Promise */}
            <Section>
                <Container>
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl font-bold">Our Promise</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center space-y-4 px-4">
                            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-primary mb-4">
                                <Leaf size={32} />
                            </div>
                            <h3 className="font-serif text-xl font-bold">Sustainable Stays</h3>
                            <p className="text-gray-600">We collaborate with eco-lodges that use renewable energy and water-saving methods.</p>
                        </div>
                        <div className="text-center space-y-4 px-4">
                            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-primary mb-4">
                                <ShoppingBag size={32} />
                            </div>
                            <h3 className="font-serif text-xl font-bold">Green Travel Gear</h3>
                            <p className="text-gray-600">Recommendations for zero-waste kits and solar chargers for your journey.</p>
                        </div>
                        <div className="text-center space-y-4 px-4">
                            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-primary mb-4">
                                <TreeDeciduous size={32} />
                            </div>
                            <h3 className="font-serif text-xl font-bold">Carbon Offsetting</h3>
                            <p className="text-gray-600">Tree planting initiatives and emission-reduced vehicles to neutralize your footprint.</p>
                        </div>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
