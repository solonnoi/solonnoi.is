import { TerminalSquare } from "lucide-react";
import { site } from "@/data/content";

type FooterProps = {
  onOpenTerminal: () => void;
};

export default function Footer({ onOpenTerminal }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border-color)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-[var(--text-muted)] sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.domain}
        </p>
        <button
          type="button"
          onClick={onOpenTerminal}
          className="font-mono-ui inline-flex items-center gap-2 rounded-lg border border-transparent px-3 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-color)] hover:text-[var(--accent)]"
          title="Open terminal (or press ` anywhere)"
        >
          <TerminalSquare size={14} aria-hidden="true" />
          guest@{site.domain}:~$
          <span className="sr-only">Open hidden terminal</span>
        </button>
      </div>
    </footer>
  );
}
