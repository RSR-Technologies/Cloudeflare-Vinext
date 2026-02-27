import { HeroSection } from "@/components/hero-section";

export default function LaunchPage() {
  return (
    <HeroSection
      badge="Launch Route"
      title="Turn your next release into a visual event, not just a deploy."
      description="Coordinate reveal timing, CTA hierarchy, and social-ready highlights from a single hero strategy. Ship with confidence and momentum the moment your campaign goes live."
      primaryCta={{ href: "/", label: "Open Home" }}
      secondaryCta={{ href: "/studio", label: "Refine In Studio" }}
      stats={[
        { label: "Launch Prep", value: "48h" },
        { label: "Assets Synced", value: "100%" },
        { label: "Audience Reach", value: "1.8M" },
      ]}
      themeClassName="hero-theme-launch"
    />
  );
}
