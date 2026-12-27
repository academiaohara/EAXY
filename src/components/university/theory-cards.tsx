"use client";

import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { TheoryCard } from "@/content/university/theory-cards";
import { cn } from "@/lib/utils";

/** Teoría escrita de un tema: las preguntas y sus puntos, en lista o en tarjetas que se giran. */
export function TheoryCards({ cards }: { cards: TheoryCard[] }) {
  const [view, setView] = useState<"lista" | "tarjetas">("lista");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = cards[index]!;
  const go = (step: number) => {
    setIndex((index + step + cards.length) % cards.length);
    setFlipped(false);
  };

  return (
    <section className="space-y-4 rounded-[1.5rem] border border-border bg-white p-5" aria-label="Teoría escrita" data-testid="university-theory">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h3 className="font-brand text-2xl font-medium text-ink">Teoría escrita</h3>
          <p className="text-[13px] text-ink-muted">Preguntas que se contestan redactando. Repásalas y di la respuesta con tus palabras.</p>
        </div>
        <div role="radiogroup" aria-label="Ver la teoría como" className="flex shrink-0 rounded-full border border-border bg-paper p-1">
          {(["lista", "tarjetas"] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={view === value}
              onClick={() => {
                setView(value);
                setFlipped(false);
              }}
              className={cn("h-8 rounded-full px-3.5 text-xs font-semibold capitalize", view === value ? "bg-university-gradient text-white" : "text-ink-muted hover:text-ink")}
            >
              {value}
            </button>
          ))}
        </div>
      </header>

      {view === "lista" ? (
        <ul className="space-y-2">
          {cards.map((c) => (
            <li key={c.question}>
              <details className="rounded-2xl border border-border px-5 py-3.5">
                <summary className="cursor-pointer font-semibold text-ink">{c.question}</summary>
                <Points points={c.points} />
              </details>
            </li>
          ))}
        </ul>
      ) : (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setFlipped((v) => !v)}
            aria-pressed={flipped}
            className={cn(
              "flex min-h-52 w-full flex-col items-center justify-center rounded-2xl border px-8 py-6 text-center transition",
              flipped ? "border-university/35 bg-university/[0.05]" : "border-border bg-paper hover:border-university/30",
            )}
            data-testid="university-theory-card"
          >
            {flipped ? <Points points={card.points} /> : <span className="font-brand text-2xl text-ink">{card.question}</span>}
            <span className="mt-4 text-xs text-ink-muted">{flipped ? "Pulsa para ver la pregunta" : "Pulsa para ver la respuesta"}</span>
          </button>
          {cards.length > 1 ? (
            <div className="flex items-center justify-center gap-3 text-sm tabular-nums text-ink-muted">
              <button type="button" onClick={() => go(-1)} aria-label="Tarjeta anterior" className="rounded-full border border-border p-1.5">
                <ChevronLeftIcon className="size-4" aria-hidden />
              </button>
              {`${index + 1} de ${cards.length}`}
              <button type="button" onClick={() => go(1)} aria-label="Tarjeta siguiente" className="rounded-full border border-border p-1.5">
                <ChevronRightIcon className="size-4" aria-hidden />
              </button>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-left text-sm text-ink/85">
      {points.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );
}
