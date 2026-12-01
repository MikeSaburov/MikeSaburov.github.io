# Сайт-портфолио — Михаил Сабуров

Одностраничный сайт-визитка: инфраструктура, информационная безопасность и DevOps.
Собирается в статику и публикуется на GitHub Pages.

**Адрес:** https://mikesaburov.github.io/

## Стек

| Слой | Что используется |
|---|---|
| Фреймворк | Next.js 16 (App Router), TypeScript, статический экспорт |
| Стили | Tailwind CSS 4 + CSS-переменные для тем |
| Шрифты | Inter и JetBrains Mono, подключены локально через npm |
| Иконки | lucide-react + один свой SVG (знак GitHub) |
| Анимации | чистый CSS и Web Animations, без библиотек анимации |

Библиотек вроде Three.js, xterm.js и Framer Motion нет намеренно: страница должна
открываться мгновенно и держать 60 FPS на слабом телефоне.

## Запуск

```bash
npm install          # один раз
npm run dev          # http://localhost:3000
npm run build        # статика в out/
npm run preview      # посмотреть собранное локально
```

## Где что менять

| Что | Где |
|---|---|
| Все тексты, стек, проекты, опыт | `lib/content.ts` — единственный источник данных |
| Цвета, отступы, HUD-рамки | `app/globals.css` |
| Портрет | положить `public/avatar.jpg` — подставится сам при сборке |
| Резюме PDF | `public/resume.pdf`, пересборка: `npm run resume` |
| Метаданные, OG-картинка | `app/layout.tsx`, `public/og.png` |

Правило: тексты не живут в компонентах. Если нужно поправить формулировку —
правится `lib/content.ts`, вёрстка не трогается.

## Публичная версия резюме

`scripts/resume.html` — исходник PDF. Телефона и года рождения в нём нет
намеренно: файл лежит в открытом доступе и индексируется поисковиками.
Полная версия с телефоном хранится отдельно, в личной папке, и отправляется
работодателю при отклике.

Пересборка:

```bash
npm run resume
```

## Публикация на GitHub Pages

1. Создать на GitHub репозиторий **`MikeSaburov.github.io`** (публичный).
   Имя репозитория должно совпадать с ником — тогда адрес будет коротким,
   без `/portfolio` в пути.
2. В настройках репозитория: **Settings → Pages → Source: GitHub Actions**.
3. Отправить код:

   ```bash
   git remote add origin git@github.com:MikeSaburov/MikeSaburov.github.io.git
   git push -u origin main
   ```

Дальше всё делает workflow `.github/workflows/deploy.yml`: на каждый push
в `main` он ставит зависимости, собирает статику и публикует её.

### Свой домен (по желанию)

Купить домен, в DNS сделать CNAME на `mikesaburov.github.io`, затем в
**Settings → Pages → Custom domain** вписать его. Сайт при этом не переезжает.

## Структура

```text
app/                 layout, страница, 404, иконка, стили
components/          Header, Hero, Terminal, Telemetry, Stack, Projects,
                     Experience, Contacts, AvatarFrame, CopyEmail
components/ui/       Reveal, SectionHeading, Sparkline, GithubIcon
lib/                 content.ts — данные сайта; usePrefersReducedMotion
public/              resume.pdf, og.png, robots.txt, sitemap.xml, avatar.jpg
scripts/             resume.html — исходник PDF
```

## Проверено

- Сборка без ошибок типов, статический экспорт.
- Нет горизонтального переполнения на 390 / 768 / 1024 / 1440 px.
- Контраст текста — от 4.9 до 17.3 (норма WCAG AA начинается с 4.5).
- Все шрифты и скрипты раздаются с самого сайта, внешних запросов нет.
- Работает без JavaScript: контент виден, ссылки и почта доступны.
- Поддержано «уменьшить движение»: анимации отключаются.

## Лицензия

Личный проект. Код открыт для просмотра; тексты, фото и резюме —
собственность автора.
