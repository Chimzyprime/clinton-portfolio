import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page-x flex items-center justify-between gap-6 py-8 md:py-10">
        <div className="min-w-0 space-y-1.5">
          <p className="label">
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="label">{site.location}</p>
        </div>
        <a
          href="#main"
          aria-label="Back to top"
          className="icon-btn h-12 w-12 shrink-0 border border-line-strong transition-[transform,background-color,border-color] duration-200 hover:-translate-y-1 hover:border-fg focus-visible:border-fg"
        >
          <ArrowUp size={20} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
