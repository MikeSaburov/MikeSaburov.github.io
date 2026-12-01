import { Contacts } from "@/components/Contacts";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Stack } from "@/components/Stack";
import { Telemetry } from "@/components/Telemetry";
import { site } from "@/lib/content";

export default function Page() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Telemetry />
        <Stack />
        <Projects />
        <Experience />
        <Contacts />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {site.name} · {site.city}
          </p>
          <p className="font-mono text-xs text-muted">
            собрано на Next.js · стили Tailwind · деплой GitHub Pages
          </p>
        </div>
      </footer>
    </>
  );
}
