"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { terminal } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type RenderedLine = { kind: "cmd" | "out"; text: string };

/** Скорость печати, паузы между блоками — в миллисекундах */
const CHAR_DELAY = 32;
const LINE_DELAY = 65;
const BLOCK_PAUSE = 240;
const START_DELAY = 450;

const PROMPT = `${terminal.host}:~$`;

/**
 * Выделение цветом статуса «(healthy)» внутри строки вывода.
 * Возвращаем массив узлов, чтобы сохранить моноширинный текст как есть.
 */
function highlight(line: string) {
  const marker = "(healthy)";
  const index = line.indexOf(marker);
  if (index === -1) return line;

  return (
    <>
      {line.slice(0, index)}
      <span className="font-medium text-term-ok">{marker}</span>
      {line.slice(index + marker.length)}
    </>
  );
}

/**
 * Терминал первого экрана: печатает три команды и их вывод.
 * Анимация — последовательность таймеров без библиотек, вся цепочка
 * отменяется при размонтировании или при нажатии «Повторить».
 */
export function Terminal() {
  const [lines, setLines] = useState<RenderedLine[]>([]);
  const [partial, setPartial] = useState("");
  const [typing, setTyping] = useState(false);
  const [finished, setFinished] = useState(false);
  const [runId, setRunId] = useState(0);
  const reduced = usePrefersReducedMotion();
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, ms);
        timers.push(timer);
      });

    setLines([]);
    setPartial("");
    setTyping(false);
    setFinished(false);

    // Без анимации — сразу полный вывод
    if (reduced) {
      const all: RenderedLine[] = terminal.steps.flatMap((step) => [
        { kind: "cmd" as const, text: step.cmd },
        ...step.output.map((text) => ({ kind: "out" as const, text })),
      ]);
      setLines(all);
      setFinished(true);
      return;
    }

    async function play() {
      await wait(START_DELAY);
      if (cancelled) return;

      for (const step of terminal.steps) {
        if (cancelled) return;

        // Печать команды посимвольно
        setTyping(true);
        for (let i = 1; i <= step.cmd.length; i += 1) {
          if (cancelled) return;
          setPartial(step.cmd.slice(0, i));
          await wait(CHAR_DELAY);
        }
        if (cancelled) return;

        setTyping(false);
        setLines((prev) => [...prev, { kind: "cmd", text: step.cmd }]);
        setPartial("");
        await wait(BLOCK_PAUSE);

        // Построчный вывод результата
        for (const text of step.output) {
          if (cancelled) return;
          setLines((prev) => [...prev, { kind: "out", text }]);
          await wait(LINE_DELAY);
        }
        await wait(BLOCK_PAUSE - 60);
      }

      if (!cancelled) setFinished(true);
    }

    void play();

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [runId, reduced]);

  // Автопрокрутка вниз, если вывод перестал помещаться
  useEffect(() => {
    const node = bodyRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines, partial]);

  function replay() {
    setRunId((value) => value + 1);
  }

  return (
    <div
      className="terminal"
      role="group"
      aria-label="Терминал: демонстрация профиля командами whoami, grep и docker ps"
    >
      {/* Заголовок окна */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-white/25" />
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-white/15" />
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-white/10" />
        <span className="ml-2 truncate font-mono text-[11px] text-term-dim">
          {terminal.host}: ~
        </span>

        <button
          type="button"
          onClick={replay}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-term-dim transition-colors hover:border-accent hover:text-accent"
        >
          <RotateCcw size={12} aria-hidden="true" />
          Повторить
        </button>
      </div>

      {/* Тело терминала */}
      <div
        ref={bodyRef}
        className="h-[18rem] overflow-y-auto px-3.5 py-3 font-mono text-[12px] leading-[1.65] text-term-fg sm:h-[21rem] sm:px-4 sm:text-[13px]"
      >
        {/* Текстовая расшифровка для скринридеров — анимацию они не читают */}
        <p className="sr-only">
          {terminal.steps
            .map((step) => `Команда ${step.cmd}. Результат: ${step.output.join(". ")}`)
            .join(" ")}
        </p>

        <div aria-hidden="true">
          {lines.map((line, index) =>
            line.kind === "cmd" ? (
              <div key={index} className="whitespace-pre-wrap break-words">
                <span className="text-term-prompt">{PROMPT} </span>
                <span className="font-medium text-term-cmd">{line.text}</span>
              </div>
            ) : (
              <div key={index} className="whitespace-pre-wrap break-words text-term-out">
                {highlight(line.text)}
              </div>
            ),
          )}

          {/* Текущая печатаемая команда или мигающий курсор */}
          {!finished && (
            <div className="whitespace-pre-wrap break-words">
              <span className="text-term-prompt">{PROMPT} </span>
              <span className="font-medium text-term-cmd">{partial}</span>
              <span
                className={`ml-px inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-accent ${
                  typing ? "opacity-90" : "animate-pulse"
                }`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Подпись: честно говорим, что это запись, а не живой мониторинг */}
      <div className="border-t border-white/10 px-3.5 py-2 sm:px-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-term-dim">
          {terminal.caption}
        </p>
      </div>
    </div>
  );
}
