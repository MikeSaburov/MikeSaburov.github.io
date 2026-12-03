"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { terminal } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type RenderedLine = { kind: "cmd" | "out"; text: string };

/** Тайминги анимации, мс */
const CHAR_DELAY = 34;      // печать символа
const ERASE_DELAY = 22;     // стирание символа — чуть быстрее печати
const LINE_DELAY = 65;      // вывод строки результата
const AFTER_TYPING = 240;   // пауза перед выводом
const HOLD_RESULT = 2200;   // сколько держим результат на экране
const AFTER_CLEAR = 420;    // пауза перед следующей командой
const START_DELAY = 450;

const PROMPT = `${terminal.host}:~$`;

/**
 * Цвет статуса «(healthy)» внутри строки вывода.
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
 * Терминал первого экрана.
 *
 * Цикл бесконечный: команда печатается, выводится результат, потом
 * командная строка стирается посимвольно, экран очищается и печатается
 * следующая команда. Так терминал остаётся «живым», а не замирает
 * после третьей команды.
 *
 * При системной настройке «уменьшить движение» показывается статичный
 * первый результат — без анимации и без цикла.
 */
export function Terminal() {
  const [lines, setLines] = useState<RenderedLine[]>([]);
  const [partial, setPartial] = useState("");
  const [typing, setTyping] = useState(false);
  const [erasing, setErasing] = useState(false);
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
    setErasing(false);

    // Без анимации — показываем первую команду и её вывод
    if (reduced) {
      const first = terminal.steps[0];
      setLines([
        { kind: "cmd", text: first.cmd },
        ...first.output.map((text) => ({ kind: "out" as const, text })),
      ]);
      return;
    }

    async function play() {
      await wait(START_DELAY);
      if (cancelled) return;

      let index = 0;
      while (!cancelled) {
        const step = terminal.steps[index % terminal.steps.length];
        index += 1;

        // 1. Печать команды посимвольно
        setTyping(true);
        for (let i = 1; i <= step.cmd.length; i += 1) {
          if (cancelled) return;
          setPartial(step.cmd.slice(0, i));
          await wait(CHAR_DELAY);
        }
        if (cancelled) return;

        // 2. Команда зафиксирована, начинается вывод
        setTyping(false);
        setLines([{ kind: "cmd", text: step.cmd }]);
        setPartial("");
        await wait(AFTER_TYPING);

        for (const text of step.output) {
          if (cancelled) return;
          setLines((prev) => [...prev, { kind: "out", text }]);
          await wait(LINE_DELAY);
        }

        // 3. Держим результат, чтобы его успели прочитать
        await wait(HOLD_RESULT);
        if (cancelled) return;

        // 4. Стираем саму командную строку посимвольно.
        // Вывод при этом остаётся на экране — видно, что удаляется команда,
        // а не весь результат.
        setErasing(true);
        for (let i = step.cmd.length - 1; i >= 0; i -= 1) {
          if (cancelled) return;
          setLines((prev) =>
            prev.map((line, lineIndex) =>
              lineIndex === 0 ? { kind: "cmd" as const, text: step.cmd.slice(0, i) } : line,
            ),
          );
          await wait(ERASE_DELAY);
        }
        setErasing(false);

        // 5. Экран пуст — цикл начинается заново
        await wait(AFTER_CLEAR);
        if (cancelled) return;
        setLines([]);
      }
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
        {/* Расшифровка для скринридеров: анимацию они не читают */}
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

          {/* Командная строка: печать, стирание или мигающий курсор */}
          <div className="whitespace-pre-wrap break-words">
            <span className="text-term-prompt">{PROMPT} </span>
            <span className="font-medium text-term-cmd">{partial}</span>
            <span
              className={`ml-px inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-accent ${
                typing || erasing ? "opacity-90" : "animate-pulse"
              }`}
            />
          </div>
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
