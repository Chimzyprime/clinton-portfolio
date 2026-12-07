import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { brandSystems } from "@/data/site";

export const metadata: Metadata = {
  title: "Abia Fashion Week 2026",
  description: "Flyer, designer announcement and countdown series for Abia Fashion Week 2026, Street Edition.",
};

const countdown = [
  { src: "countdown-5", alt: "Countdown graphic: 5 days to go" },
  { src: "countdown-4", alt: "Countdown graphic: 4 days to go" },
  { src: "countdown-3", alt: "Countdown graphic: 3 days to go" },
  { src: "countdown-2", alt: "Countdown graphic: 2 days to go" },
  { src: "countdown-1", alt: "Countdown graphic: 1 day to go" },
  { src: "dday", alt: "Countdown graphic: it's D-Day" },
];

function Poster({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
      <Image src={`/work/abia/${name}.webp`} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

export default function AbiaFashionWeek() {
  const i = brandSystems.findIndex((x) => x.slug === "abia-fashion-week");
  const next = brandSystems[(i + 1) % brandSystems.length];

  return (
    <article className="page-x pb-24 pt-32 md:pt-40" aria-labelledby="case-heading">
      <Link href="/#design-work" className="label link inline-flex items-center gap-1">
        <ArrowLeft size={14} aria-hidden="true" /> Design work
      </Link>
      <p className="label mt-8">Event design · 2026</p>
      <h1 id="case-heading" className="mt-2 text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.035em]">
        Abia Fashion Week 2026
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        Street Edition, presented with Naveda World Bites and Brews on 4 December 2026. I designed the main flyer, the
        confirmed-designers announcement and a six-part countdown for social media.
      </p>

      <dl className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 text-sm sm:grid-cols-3">
        <div><dt className="label">Event</dt><dd className="mt-1">Street Edition</dd></div>
        <div><dt className="label">Date</dt><dd className="mt-1">4 December 2026</dd></div>
        <div><dt className="label">Venue</dt><dd className="mt-1">Naveda, Ahia Eke</dd></div>
      </dl>

      <section className="mt-14 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start" aria-label="Main flyer and event footage">
        <figure>
          <Poster name="flyer" alt="Abia Fashion Week 2026 Street Edition flyer with two models, gold title, ticket price 2K and sponsor strip" sizes="(min-width: 768px) 45vw, 92vw" />
          <figcaption className="label mt-3">Main flyer</figcaption>
        </figure>
        <figure>
          <video
            className="aspect-[9/16] w-full rounded-2xl border border-line bg-surface object-cover md:max-h-[80vh]"
            controls
            playsInline
            preload="none"
            poster="/work/abia/runway-poster.webp"
            aria-label="Footage from the Abia Fashion Week runway on the day"
          >
            <source src="/work/abia/runway.mp4" type="video/mp4" />
          </video>
          <figcaption className="label mt-3">On the day: runway footage</figcaption>
        </figure>
      </section>

      <section className="mt-16" aria-labelledby="designers-heading">
        <h2 id="designers-heading" className="text-2xl font-semibold tracking-tight">Confirmed designers</h2>
        <p className="mt-3 max-w-xl text-muted">
          One graphic that introduces all seven designers, each logo on its own panel, in the same gold-and-black look as the flyer.
        </p>
        <div className="mt-6 max-w-md">
          <Poster name="designers" alt="Confirmed Designers graphic showing seven designer logos: UDC Wears, Royalty Handmade, Zaram's Wears, Nion, Ropa, Vee's Vogue and Ceejay Chris Collections" sizes="(min-width: 768px) 28rem, 92vw" />
        </div>
      </section>

      <section className="mt-16" aria-labelledby="countdown-heading">
        <h2 id="countdown-heading" className="text-2xl font-semibold tracking-tight">Countdown series</h2>
        <p className="mt-3 max-w-xl text-muted">
          Six posts, one a day from five days out to the day itself. Only the badge changes, so the set reads as one run.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {countdown.map((c) => (
            <li key={c.src}>
              <Poster name={c.src} alt={c.alt} sizes="(min-width: 1024px) 30vw, 46vw" />
            </li>
          ))}
        </ul>
      </section>

      <Link href={`/work/${next.slug}`} className="brand-card group mt-16 flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <span>
          <span className="label block">Next project</span>
          <span className="mt-1 block text-xl font-semibold tracking-tight">{next.title}</span>
        </span>
        <ArrowUpRight size={20} aria-hidden="true" className="text-muted transition-transform duration-300 group-hover:text-highlight" />
      </Link>
    </article>
  );
}
