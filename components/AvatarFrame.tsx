import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { hero, site } from "@/lib/content";

/**
 * Рамка под портрет.
 * Если в public/avatar.jpg появится файл — он подставится автоматически
 * при следующей сборке. Пока файла нет, показываем монограмму: пустая
 * серая заглушка выглядит дешевле, чем аккуратный ID-бейдж.
 */
export function AvatarFrame() {
  const photoPath = path.join(process.cwd(), "public", "avatar.jpg");
  const hasPhoto = existsSync(photoPath);

  return (
    <div className="relative">
      <div className="hud hud-scan relative aspect-[4/5] w-[6.75rem] shrink-0 overflow-hidden rounded-3xl sm:w-[10.5rem]">
        {hasPhoto ? (
          <Image
            src="/avatar.jpg"
            alt={`${site.name} — портрет`}
            fill
            sizes="170px"
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span
              aria-hidden="true"
              className="font-mono text-2xl font-semibold tracking-tight text-muted/70 sm:text-3xl"
            >
              {site.initials}
            </span>
            <span className="sr-only">{site.name}</span>
          </div>
        )}

        {/* Метка слота — как в HUD-интерфейсе */}
        <span className="absolute left-2 top-1.5 hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70 sm:block">
          IMG.SLOT // 01
        </span>
      </div>

      {/* Индикатор статуса, свисает с рамки */}
      <div className="absolute -bottom-3 left-1.5 flex items-center gap-1.5 rounded-full border border-line bg-bg px-2 py-1 sm:left-2 sm:px-2.5">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-2" />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent-2">
          {hero.status}
        </span>
      </div>
    </div>
  );
}
