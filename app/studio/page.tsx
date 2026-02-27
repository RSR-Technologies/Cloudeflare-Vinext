import { HeroSection } from "@/components/hero-section";

export default function StudioPage() {
  return (
    <HeroSection
      badge="Studio Route"
      title="From moodboard to polished interface in one focused sprint."
      description="Use the Studio flow to lock visual direction, align copy tone, and move directly into UI assembly. Every section is tuned for expressive brand storytelling and clean implementation."
      primaryCta={{ href: "/launch", label: "Prepare Release" }}
      secondaryCta={{ href: "/", label: "Back Home" }}
      stats={[
        { label: "Design Tracks", value: "12" },
        { label: "Prototype Speed", value: "2x" },
        { label: "Team Alignment", value: "94%" },
      ]}
      themeClassName="hero-theme-studio"
    />
  );
}
