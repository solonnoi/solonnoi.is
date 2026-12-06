import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { projects, site, skillGroups } from "@/data/content";

type Line = { kind: "cmd" | "out" | "err"; text: string };

type TerminalProps = {
  open: boolean;
  onClose: () => void;
  onLaunchGame: () => void;
  onLaunchQuiz: () => void;
};

const WELCOME: Line[] = [
  { kind: "out", text: `solonnoi.is — guest shell v1.0` },
  { kind: "out", text: `Type 'help' to list commands.` },
];

function runCommand(raw: string, onLaunchGame: () => void, onLaunchQuiz: () => void): Line[] | "clear" | "exit" {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case "":
      return [];
    case "help":
      return [
        { kind: "out", text: "available commands:" },
        { kind: "out", text: "  whoami            who is this guy" },
        { kind: "out", text: "  projects          list project work" },
        { kind: "out", text: "  skills            list skill groups" },
        { kind: "out", text: "  contact           how to reach me" },
        { kind: "out", text: "  cv                open the CV (pdf)" },
        { kind: "out", text: "  quiz              how well do you know me?" },
        { kind: "out", text: "  clear             clear the screen" },
        { kind: "out", text: "  exit              close the terminal" },
        { kind: "out", text: "  sudo detect-drone ???" },
      ];
    case "whoami":
      return [
        { kind: "out", text: `${site.name} — software & automation engineer.` },
        { kind: "out", text: "Icelandic, based in Copenhagen. EE + CS background." },
        { kind: "out", text: "Builds software for airports, district heating, and small computers with cameras." },
      ];
    case "projects":
      return projects.map((p) => ({
        kind: "out" as const,
        text: `  ${p.title}  [${p.context}]`,
      }));
    case "skills":
      return skillGroups.map((g) => ({
        kind: "out" as const,
        text: `  ${g.title}: ${g.items.slice(0, 5).join(", ")}${g.items.length > 5 ? ", …" : ""}`,
      }));
    case "contact":
      return [
        { kind: "out", text: `  email:    ${site.email}` },
        { kind: "out", text: `  linkedin: ${site.linkedin}` },
        { kind: "out", text: `  github:   ${site.github}` },
      ];
    case "cv":
      window.open(site.cvPath, "_blank");
      return [{ kind: "out", text: "opening CV_en.pdf …" }];
    case "clear":
      return "clear";
    case "exit":
      return "exit";
    case "detect-drone":
      return [
        { kind: "err", text: "detect-drone: permission denied" },
        { kind: "out", text: "hint: have you tried sudo?" },
      ];
    case "sudo detect-drone":
      onLaunchGame();
      return [
        { kind: "out", text: "[sudo] password for guest: ********" },
        { kind: "out", text: "loading YOLO weights … ok" },
        { kind: "out", text: "starting camera feed … ok" },
        { kind: "out", text: "UNIDENTIFIED DRONE IN AIRSPACE — good luck." },
      ];
    case "quiz":
    case "signal":
      onLaunchQuiz();
      return [{ kind: "out", text: "tuning in … seven questions, thirty seconds each." }];
    case "sudo":
      return [{ kind: "err", text: "usage: sudo <command> — e.g. sudo detect-drone" }];
    case "ls":
      return [{ kind: "out", text: "about/  experience/  projects/  education/  skills/  contact/  drone.bin  quiz.sh" }];
    default:
      return [
        { kind: "err", text: `command not found: ${cmd}` },
        { kind: "out", text: "type 'help' for available commands." },
      ];
  }
}

export default function Terminal({ open, onClose, onLaunchGame, onLaunchQuiz }: TerminalProps) {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines, open]);

  if (!open) return null;

  const submit = () => {
    const raw = value;
    setValue("");
    setHistIdx(-1);
    if (raw.trim()) setHistory((h) => [raw, ...h].slice(0, 50));

    const result = runCommand(raw, onLaunchGame, onLaunchQuiz);
    if (result === "clear") {
      setLines([]);
      return;
    }
    if (result === "exit") {
      setLines(WELCOME);
      onClose();
      return;
    }
    setLines((prev) => [...prev, { kind: "cmd", text: raw }, ...result]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHistIdx(next);
        setValue(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = histIdx - 1;
      setHistIdx(next);
      setValue(next >= 0 ? history[next] : "");
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-3 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Hidden terminal"
        className="terminal-panel flex h-[60vh] w-full max-w-2xl flex-col rounded-xl text-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[rgba(111,211,184,0.2)] px-4 py-2.5">
          <p className="text-xs opacity-80">guest@{site.domain} — bash</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="rounded p-1 opacity-70 transition-opacity hover:opacity-100"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 space-y-1 overflow-y-auto px-4 py-3"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((line, i) => (
            <p
              key={i}
              className={
                line.kind === "cmd"
                  ? "text-[var(--terminal-accent)]"
                  : line.kind === "err"
                    ? "text-red-400"
                    : "opacity-90"
              }
            >
              {line.kind === "cmd" ? `$ ${line.text}` : line.text}
            </p>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-[rgba(111,211,184,0.2)] px-4 py-3">
          <label htmlFor="terminal-input" className="text-[var(--terminal-accent)]">
            $
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            className="w-full bg-transparent outline-none placeholder:opacity-40"
            placeholder="type 'help'"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
