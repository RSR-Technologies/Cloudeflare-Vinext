import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/studio", label: "Studio" },
  { href: "/launch", label: "Launch" },
];

type HeroStat = {
  label: string;
  value: string;
};

type HeroSectionProps = {
  badge: string;
  title: string;
  description: string;
  primaryCta: {
    href: string;
    label: string;
  };
  secondaryCta: {
    href: string;
    label: string;
  };
  stats: HeroStat[];
  themeClassName?: string;
};

export function HeroSection({
  badge,
  title,
  description,
  primaryCta,
  secondaryCta,
  stats,
  themeClassName,
}: HeroSectionProps) {
  return (
    <section
      className={`hero-theme relative isolate min-h-screen overflow-hidden px-6 py-8 sm:px-10 lg:px-16 ${themeClassName ?? ""}`}
    >
      <div className="hero-glow hero-glow-one" aria-hidden />
      <div className="hero-glow hero-glow-two" aria-hidden />

      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col">
        <header className="hero-fade-in flex items-center justify-between rounded-full border border-white/35 bg-white/65 px-3 py-2 backdrop-blur-md">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-xl leading-none tracking-tight"
          >
            Aster
          </Link>
          <nav className="flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <Button asChild key={item.href} variant="ghost" className="rounded-full">
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </nav>
        </header>

        <main className="flex flex-1 items-center">
          <div className="w-full">
            <Badge className="hero-fade-in-delay mb-6 rounded-full border border-white/50 bg-white/80 px-4 py-1.5 text-[0.7rem] tracking-[0.2em] uppercase text-zinc-700">
              {badge}
            </Badge>

            <h1 className="hero-fade-in-delay-2 max-w-4xl font-[family-name:var(--font-display)] text-5xl leading-[0.9] tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl">
              {title}
            </h1>

            <p className="hero-fade-in-delay-3 mt-6 max-w-2xl text-base leading-7 text-zinc-700 sm:text-lg">
              {description}
            </p>

            <div className="hero-fade-in-delay-4 mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-zinc-400/70 bg-white/70 px-7">
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            </div>

            <div className="hero-fade-in-delay-4 mt-10 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/40 bg-white/70 p-4 backdrop-blur-sm"
                >
                  <p className="text-xs tracking-[0.18em] uppercase text-zinc-500">{stat.label}</p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-3xl leading-none text-zinc-900">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}
