import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const TERMINAL_LINES = [
  "serra-jr@uerj:~$ cd /esta-pagina",
  "bash: cd: /esta-pagina: Arquivo não encontrado",
  "serra-jr@uerj:~$ ls /404",
  "computacao  mecanica  serraLab  sobreNos  contatos  home",
  "serra-jr@uerj:~$ open /home",
] as const;

const CHAR_DELAY_MS = 30;
const LINE_END_PAUSE_MS = 400;

type TerminalState = {
  currentLineIndex: number;
  charCount: number;
};

export default function ErrorPage() {
  const reduceMotion = usePrefersReducedMotion();
  const [state, setState] = useState<TerminalState>(() => ({
    currentLineIndex: reduceMotion ? TERMINAL_LINES.length : 0,
    charCount: reduceMotion ? TERMINAL_LINES[0]?.length ?? 0 : 0,
  }));
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (reduceMotion) return;

    if (state.currentLineIndex >= TERMINAL_LINES.length) return;

    const currentLineText = TERMINAL_LINES[state.currentLineIndex] ?? "";
    const isLineComplete = state.charCount >= currentLineText.length;

    if (isLineComplete) {
      timerRef.current = window.setTimeout(() => {
        setState((prev) => ({
          currentLineIndex: prev.currentLineIndex + 1,
          charCount: 0,
        }));
      }, LINE_END_PAUSE_MS);
    } else {
      timerRef.current = window.setTimeout(() => {
        setState((prev) => ({ ...prev, charCount: prev.charCount + 1 }));
      }, CHAR_DELAY_MS);
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state, reduceMotion]);

  const isAnimating = !reduceMotion && state.currentLineIndex < TERMINAL_LINES.length;

  const completedLines = TERMINAL_LINES.slice(
    0,
    isAnimating ? state.currentLineIndex : TERMINAL_LINES.length,
  );
  const currentLineText = isAnimating
    ? (TERMINAL_LINES[state.currentLineIndex] ?? "").slice(0, state.charCount)
    : "";

  return (
    <section
      aria-label="Página não encontrada"
      className="dot-grid-bg flex flex-col items-center justify-center min-h-[calc(100vh-90px-280px)] px-margin-mobile py-16 max-[1100px]:py-12 min-[1101px]:px-margin-desktop gap-8"
    >
      <span className="bg-tertiary-fixed text-black font-black text-sm uppercase tracking-wider py-1.5 px-3 border-4 border-black shadow-brutalist-1 rotate-3 inline-block">
        Página não encontrada
      </span>

      <h1 className="text-primary font-black uppercase leading-[0.85] tracking-tighter text-[80px] min-[1101px]:text-[160px] [text-shadow:6px_6px_0_#000]">
        404
      </h1>

      <div
        aria-label="Log do terminal"
        className="w-full max-w-xl bg-black border-4 border-black shadow-brutalist-2"
      >
        <div className="flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] border-b-2 border-[#333]">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-[11px] text-[#888]">serra-jr@uerj — bash</span>
        </div>

        <div className="px-4 py-3 text-[10px] min-[1101px]:text-sm leading-relaxed">
          {completedLines.map((linha, i) => (
            <LinhaTerminal key={i} linha={linha} />
          ))}
          {isAnimating && currentLineText && (
            <LinhaParcial linha={TERMINAL_LINES[state.currentLineIndex]} textoParcial={currentLineText} />
          )}
          {!isAnimating && (
            <span className="inline-block w-2 h-[1em] bg-[#7CFC7C] align-middle animate-blink" />
          )}
        </div>
      </div>

      <Link
        to="/"
        className="brutalist-button bg-primary text-white px-6 py-3 text-base uppercase inline-flex items-center gap-2 no-underline"
      >
        Voltar para página principal →
      </Link>
    </section>
  );
}

function LinhaTerminal({ linha }: { linha: string }) {
  const cmdStart = linha.indexOf("$ ") + 2;
  const isPrompt = linha.includes("serra-jr@uerj:~$");
  if (isPrompt) {
    return (
      <div className="text-[#7CFC7C]">
        <span className="text-[#888]">{linha.slice(0, cmdStart)}</span>
        {linha.slice(cmdStart)}
      </div>
    );
  }
  return <div className="text-[#7CFC7C]">{linha}</div>;
}

function LinhaParcial({ linha, textoParcial }: { linha: string; textoParcial: string }) {
  const cmdStart = linha.indexOf("$ ") + 2;
  const isPrompt = linha.includes("serra-jr@uerj:~$");
  if (isPrompt) {
    return (
      <div className="text-[#7CFC7C]">
        <span className="text-[#888]">{linha.slice(0, cmdStart)}</span>
        {textoParcial.slice(cmdStart)}
      </div>
    );
  }
  return <div className="text-[#7CFC7C]">{textoParcial}</div>;
}

function usePrefersReducedMotion(): boolean {
  const [reduce, setReduce] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduce(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduce;
}