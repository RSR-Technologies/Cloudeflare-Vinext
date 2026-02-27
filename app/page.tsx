import { HeroSection } from "@/components/hero-section";

export default function Home() {
  return (
    <HeroSection
      badge="Crafted For Bold Teams"
      title="Build pages people remember before they even scroll."
      description="Aster is a visual framework for startups that move fast but still care about taste. Launch striking hero moments with measured rhythm, sharp typography, and production-ready components."
      primaryCta={{ href: "/launch", label: "Start Launch Plan" }}
      secondaryCta={{ href: "/studio", label: "Explore Studio" }}
      stats={[
        { label: "Conversion Lift", value: "+38%" },
        { label: "Production Time", value: "4 Days" },
        { label: "Design System", value: "Shadcn" },
      ]}
      themeClassName="hero-theme-home"
    />
  );
}
