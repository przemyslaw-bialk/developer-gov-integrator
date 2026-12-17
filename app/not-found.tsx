import Link from "next/link";
import { PiBuildingsLight, PiArrowLeft } from "react-icons/pi";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-primary">
          <PiBuildingsLight size={32} />
        </div>
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">
          404 — Nie znaleziono strony
        </p>
        <h1 className="font-heading text-6xl font-medium text-primary sm:text-7xl">
          Nie znaleźliśmy podanego adresu
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-7 text-muted">
          Strona, której szukasz, nie istnieje lub została przeniesiona. Sprawdź
          adres URL albo wróć na stronę główną.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          <PiArrowLeft size={17} />
          Wróć na stronę główną
        </Link>
        <div className="mt-16 border-t border-border pt-6">
          <p className="text-xs tracking-wide text-subtle">
            GOVINTEGRATOR · INTEGRACJE DANYCH
          </p>
        </div>
      </div>
    </main>
  );
}
