import { Hero } from "@/components/home/Hero";
import { SocialProof } from "@/components/home/SocialProof";
import { FeaturedDestinations } from "@/components/home/FeaturedDestinations";

export default function Home() {
  return (
    <main>
      <Hero />
      <SocialProof />
      <FeaturedDestinations />
    </main>
  );
}
