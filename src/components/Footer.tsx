import { Radio, TerminalSquare } from "lucide-react";
import { site } from "@/data/content";
import { useT } from "@/i18n";

type FooterProps = {
  onOpenTerminal?: () => void;
  onOpenQuiz?: () => void;
};

const eggClass =
  "pressable font-mono-ui inline-flex min-h-11 items-center gap-2 rounded-lg border border-transparent px-3 text-xs text-[var(--text-muted)] hover:border-[var(--border-color)] hover:text-[var(--accent)]";

/** The games live here and in the terminal, off the main path. */
export default function Footer({ onOpenTerminal, onOpenQuiz }: FooterProps) {
  const t = useT();
  return (
    <footer className="border-t border-[var(--border-color)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-[var(--text-muted)] sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.domain}
        </p>
        {(onOpenTerminal || onOpenQuiz) && (
          <div className="flex flex-wrap items-center justify-center gap-1">
            {onOpenQuiz && (
              <button
                type="button"
                onClick={onOpenQuiz}
                className={eggClass}
                title={t("Signal or Noise: how well do you know me?", "Signal or Noise: hvor godt kender du mig? (på engelsk)")}
              >
                <Radio size={14} aria-hidden="true" />
                ./quiz.sh
              </button>
            )}
            {onOpenTerminal && (
              <button
                type="button"
                onClick={onOpenTerminal}
                className={eggClass}
                title={t("Open terminal (or press ` anywhere)", "Åbn terminalen (eller tryk ` hvor som helst)")}
              >
                <TerminalSquare size={14} aria-hidden="true" />
                guest@{site.domain}:~$
                <span className="sr-only">{t("Open hidden terminal", "Åbn den skjulte terminal")}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </footer>
  );
}
