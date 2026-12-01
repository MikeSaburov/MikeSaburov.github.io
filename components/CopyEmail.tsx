"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Копирование с двумя путями: современный Clipboard API и старый execCommand.
 * Второй нужен для http-страниц, старых браузеров и встроенных webview,
 * где Clipboard API запрещён.
 */
async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // падаем в запасной путь ниже
    }
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Почта с копированием в один клик.
 * Если браузер запрещает доступ к буферу (например, по http или в приватном
 * режиме), открываем почтовый клиент — действие пользователя не теряется.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    const ok = await copyToClipboard(email);
    if (ok) {
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } else {
      // Последний рубеж: открываем почтовый клиент — адрес всё равно попадёт
      // в письмо, действие пользователя не теряется.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="mt-1 flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="font-mono text-lg text-fg underline-offset-4 transition-colors hover:text-accent sm:text-xl"
      >
        {email}
      </a>

      <button
        type="button"
        onClick={copy}
        className="bracket-btn"
        aria-label={copied ? "Адрес скопирован" : "Скопировать адрес почты"}
      >
        {copied ? (
          <Check size={13} aria-hidden="true" />
        ) : (
          <Copy size={13} aria-hidden="true" />
        )}
        {copied ? "Скопировано" : "Копировать"}
      </button>

      {/* Сообщение для скринридеров: визуально дублирует текст кнопки */}
      <span aria-live="polite" className="sr-only">
        {copied ? "Адрес скопирован в буфер обмена" : ""}
      </span>
    </div>
  );
}
