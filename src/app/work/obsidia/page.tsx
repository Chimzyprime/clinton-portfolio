import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { brandSystems } from "@/data/site";

export const metadata: Metadata = {
  title: "Obsidia",
  description: "A dark, single-accent crypto investment landing page, designed and built as a portfolio concept piece.",
};

function Shot({ name, alt }: { name: string; alt: string }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
      <Image src={`/work/obsidia-case/${name}.webp`} alt={alt} fill sizes="(min-width: 768px) 70vw, 92vw" className="object-cover object-top" />
    </div>
  );
}

export default function Obsidia() {
  const next = brandSystems[0];

  return (
    <article className="page-x pb-24 pt-32 md:pt-40" aria-labelledby="case-heading">
      <Link href="/#web-builds" className="label link inline-flex items-center gap-1">
        <ArrowLeft size={14} aria-hidden="true" /> Web builds
      </Link>
      <p className="label mt-8">Concept site · 2026</p>
      <h1 id="case-heading" className="mt-2 text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.035em]">
        Obsidia
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        A fictional crypto investment platform, built as a portfolio piece: an obsidian-dark base with one acid-green
        accent, no dual-neon or metallic noise. I designed and built the whole thing, restyling the section structure
        of a Dribbble reference under a new name and a different visual language.
      </p>

      <dl className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 text-sm sm:grid-cols-3">
        <div><dt className="label">Role</dt><dd className="mt-1">Design &amp; development</dd></div>
        <div><dt className="label">Stack</dt><dd className="mt-1">Next.js, Tailwind, Framer Motion</dd></div>
        <div><dt className="label">Status</dt><dd className="mt-1">Portfolio concept</dd></div>
      </dl>

      <section className="mt-14 space-y-12">
        <figure>
          <Shot name="hero" alt="Obsidia hero: dark obsidian background with a single acid-green accent and headline" />
          <figcaption className="label mt-3">Hero</figcaption>
        </figure>
        <figure>
          <Shot name="bento" alt="Obsidia thematic baskets and auto-invest cards, dark theme with green accent charts" />
          <figcaption className="label mt-3">Thematic baskets &amp; auto-invest</figcaption>
        </figure>
        <figure>
          <Shot name="ecosystem" alt="Obsidia high-conviction asset table with a glowing green crystal shard" />
          <figcaption className="label mt-3">High-conviction holdings</figcaption>
        </figure>
      </section>

      <p className="mt-10 max-w-xl text-muted">
        It&apos;s a fictional platform, built to show how I&apos;d approach a crypto product end to end: structure, type,
        motion and a single disciplined accent colour, rather than the dual-neon look most Web3 templates default to.
      </p>

      <a
        href="https://obsidia-site-chi.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary mt-8 inline-flex items-center gap-2"
      >
        View the live site <ArrowUpRight size={16} aria-hidden="true" />
      </a>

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
