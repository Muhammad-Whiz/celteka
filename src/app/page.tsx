import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Story } from "@/components/site/story";
import { Pillars } from "@/components/site/pillars";
import { Market } from "@/components/site/market";
import { Transport } from "@/components/site/transport";
import { Explore } from "@/components/site/explore";
import { PlantStory } from "@/components/site/plant-story";
import { Stats } from "@/components/site/stats";
import { Location } from "@/components/site/location";
import { CTA } from "@/components/site/cta";
import { Footer } from "@/components/site/footer";
import { PathDivider } from "@/components/site/path-divider";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Story />
        <PathDivider />
        <Pillars />
        <Market />
        <Transport />
        <Explore />
        <PlantStory />
        <Stats />
        <Location />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
