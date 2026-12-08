"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpenIcon, CornerDownLeftIcon, LayersIcon, SearchIcon, SchoolIcon } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SUBJECT_ICONS } from "@/components/layout/subject-icons";
import { SUBJECT_THEME } from "@/lib/navigation/subjects";
import {
  prepareSearchIndex,
  searchEntries,
  type SearchEntry,
  type SearchEntryKind,
  type SearchResult,
} from "@/lib/search/search";
import { STUDY_PROFILE_COOKIE, parseStudyProfile } from "@/lib/study-profile/profile";
import { cn } from "@/lib/utils";

/** Evento global para abrir el buscador desde cualquier botón de la página. */
export const OPEN_SEARCH_EVENT = "ohara-open-search";

export function openSearch() {
  window.dispatchEvent(new Event(OPEN_SEARCH_EVENT));
}

const KIND_LABEL: Record<SearchEntryKind, string> = {
  topic: "Temas",
  lesson: "Lecciones",
  course: "Cursos",
};

const KIND_ICON: Record<SearchEntryKind, typeof LayersIcon> = {
  topic: LayersIcon,
  lesson: BookOpenIcon,
  course: SchoolIcon,
};

const SUGGESTIONS = ["Fracciones", "Ecuaciones", "Derivadas", "Movimiento", "Circuitos", "Diédrico"];

let indexPromise: Promise<SearchEntry[]> | null = null;

function loadIndex(): Promise<SearchEntry[]> {
  indexPromise ??= fetch("/api/buscar")
    .then((response) => (response.ok ? response.json() : []))
    .catch(() => {
      indexPromise = null;
      return [];
    });
  return indexPromise;
}

function readPreferredLevel() {
  const raw = document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${STUDY_PROFILE_COOKIE}=`))
    ?.slice(STUDY_PROFILE_COOKIE.length + 1);
  return parseStudyProfile(raw)?.level ?? null;
}

type SearchCommandProps = {
  tone?: "light" | "dark";
};

/** Botón «Buscar  Ctrl K» de la cabecera y el cuadro de búsqueda que abre. */
export function SearchCommand({ tone = "light" }: SearchCommandProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [active, setActive] = useState(0);
  const [level, setLevel] = useState<ReturnType<typeof readPreferredLevel>>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const show = useCallback(() => {
    setLevel(readPreferredLevel());
    setOpen(true);
    void loadIndex().then(setEntries);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, show);
    };
  }, [show]);

  const prepared = useMemo(() => (entries ? prepareSearchIndex(entries) : []), [entries]);
  const results = useMemo(
    () => searchEntries(prepared, query, { level }, 24),
    [prepared, query, level],
  );

  // Resultados agrupados: temas primero, luego lecciones y cursos.
  const groups = useMemo(() => {
    const order: SearchEntryKind[] = ["topic", "lesson", "course"];
    return order
      .map((kind) => ({
        kind,
        items: results.filter((result) => result.kind === kind).slice(0, kind === "lesson" ? 8 : 6),
      }))
      .filter((group) => group.items.length > 0);
  }, [results]);
  const flat = useMemo(() => groups.flatMap((group) => group.items), [groups]);

  const changeQuery = (value: string) => {
    setQuery(value);
    setActive(0);
  };

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (result: SearchResult | undefined) => {
    if (!result) return;
    setOpen(false);
    setQuery("");
    router.push(result.href);
  };

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => Math.min(value + 1, flat.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(value - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(flat[active]);
    }
  };

  const dark = tone === "dark";

  return (
    <>
      <button
        type="button"
        onClick={show}
        onMouseEnter={() => void loadIndex()}
        data-testid="search-trigger"
        aria-label="Buscar temas y lecciones"
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-full border px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-brand/40",
          dark
            ? "border-white/12 bg-white/[0.06] text-white/60 hover:bg-white/[0.12] hover:text-white"
            : "border-border bg-white text-ink-muted hover:border-indigo-brand/30 hover:text-ink",
        )}
      >
        <SearchIcon className="size-4" aria-hidden />
        <span className="hidden xl:inline">Buscar</span>
        <kbd
          className={cn(
            "hidden rounded-md border px-1.5 font-sans text-[10px] font-semibold lg:inline",
            dark ? "border-white/15 text-white/50" : "border-border text-ink-muted",
          )}
        >
          Ctrl K
        </kbd>
      </button>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setQuery("");
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="top-[12vh] w-[min(42rem,calc(100vw-2rem))] max-w-none translate-y-0 gap-0 overflow-hidden rounded-[1.5rem] p-0 sm:max-w-none"
          data-testid="search-dialog"
        >
          <DialogTitle className="sr-only">Buscar en illi school</DialogTitle>
          <div className="flex items-center gap-3 border-b border-border px-5">
            <SearchIcon className="size-5 shrink-0 text-indigo-brand" aria-hidden />
            <input
              autoFocus
              value={query}
              onChange={(event) => changeQuery(event.target.value)}
              onKeyDown={onInputKey}
              placeholder="¿Qué quieres estudiar? Fracciones, derivadas, fuerzas…"
              className="h-14 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-muted/70"
              data-testid="search-input"
              aria-label="Buscar"
              role="combobox"
              aria-expanded={flat.length > 0}
              aria-controls="search-results"
              aria-activedescendant={flat[active] ? `search-option-${active}` : undefined}
            />
            <kbd className="rounded-md border border-border px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted">
              Esc
            </kbd>
          </div>

          <div
            ref={listRef}
            id="search-results"
            role="listbox"
            className="max-h-[60vh] overflow-y-auto p-2 scrollbar-subtle"
          >
            {query.trim() === "" ? (
              <div className="px-3 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Prueba con
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => changeQuery(suggestion)}
                      className="rounded-full border border-border px-3 py-1 text-sm text-ink transition hover:border-indigo-brand/30 hover:bg-cobalt-tint hover:text-indigo-brand"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : entries === null ? (
              <p className="px-3 py-6 text-center text-sm text-ink-muted">Cargando el temario…</p>
            ) : flat.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm text-ink-muted" data-testid="search-empty">
                No hay nada con «{query.trim()}». Prueba con otra palabra.
              </p>
            ) : (
              groups.map((group) => (
                <div key={group.kind} className="pb-2">
                  <p className="px-3 pb-1 pt-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ink-muted">
                    {KIND_LABEL[group.kind]}
                  </p>
                  {group.items.map((result) => {
                    const index = flat.indexOf(result);
                    const SubjectIcon = SUBJECT_ICONS[result.subject];
                    const KindIcon = KIND_ICON[result.kind];
                    const isActive = index === active;
                    return (
                      <button
                        key={result.id}
                        id={`search-option-${index}`}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        data-index={index}
                        data-testid="search-result"
                        onMouseMove={() => setActive(index)}
                        onClick={() => go(result)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition",
                          isActive ? "bg-cobalt-tint" : "hover:bg-paper",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-lg",
                            SUBJECT_THEME[result.subject].badge,
                          )}
                          aria-hidden
                        >
                          {result.kind === "lesson" ? (
                            <KindIcon className="size-4" />
                          ) : (
                            <SubjectIcon className="size-4" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-ink">
                            {result.title}
                          </span>
                          <span className="block truncate text-xs text-ink-muted">{result.context}</span>
                        </span>
                        {level && result.level === level ? (
                          <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-indigo-brand">
                            Tu curso
                          </span>
                        ) : null}
                        {isActive ? (
                          <CornerDownLeftIcon className="size-4 shrink-0 text-indigo-brand" aria-hidden />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/** Campo grande que abre el buscador (para el inicio «Mi curso»). */
export function SearchLauncher({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openSearch}
      data-testid="search-launcher"
      className={cn(
        "flex w-full items-center gap-3 rounded-[1.25rem] border border-border bg-white px-5 py-4 text-left text-ink-muted shadow-[0_14px_34px_-28px_rgb(18_26_61/0.5)] outline-none transition hover:border-indigo-brand/30 focus-visible:ring-2 focus-visible:ring-indigo-brand/40",
        className,
      )}
    >
      <SearchIcon className="size-5 text-indigo-brand" aria-hidden />
      <span className="flex-1">¿Qué quieres estudiar hoy? Busca un tema o una lección…</span>
      <kbd className="rounded-md border border-border px-1.5 py-0.5 text-[10px] font-semibold">Ctrl K</kbd>
    </button>
  );
}
