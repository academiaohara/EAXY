/**
 * Posiciones fijadas a mano y modo de edición de los rótulos.
 *
 * - `positions.json` guarda las posiciones del proyecto (las ven todos los alumnos).
 * - `localStorage` guarda las que el autor mueve en su navegador hasta llevarlas al proyecto.
 *
 * Cada posición es el desplazamiento del centro del rótulo respecto a su ancla,
 * en unidades del `<svg>`. `null` en local significa «vuelve a automático»
 * aunque el proyecto tenga una posición guardada.
 */

import baked from "./positions.json";
import type { Vec } from "./geometry";

export type Pin = [number, number];
type PinMap = Record<string, Pin | null>;

const LOCAL_KEY = "eaxy:rotulos:v1";
const EDIT_KEY = "eaxy:rotulos:editar";

let local: PinMap = {};
let loaded = false;
let editing = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    local = JSON.parse(window.localStorage.getItem(LOCAL_KEY) ?? "{}") ?? {};
  } catch {
    local = {};
  }
  try {
    const param = new URLSearchParams(window.location.search).get("rotulos");
    if (param === "editar") window.sessionStorage.setItem(EDIT_KEY, "1");
    if (param === "leer") window.sessionStorage.removeItem(EDIT_KEY);
    editing = window.sessionStorage.getItem(EDIT_KEY) === "1";
  } catch {
    editing = false;
  }
  window.addEventListener("keydown", (e) => {
    // Ctrl + Alt + E (⌘ + ⌥ + E): entrar o salir del modo de edición de rótulos.
    if ((e.ctrlKey || e.metaKey) && e.altKey && e.code === "KeyE") {
      e.preventDefault();
      setEditing(!editing);
    }
  });
  window.addEventListener("storage", (e) => {
    if (e.key !== LOCAL_KEY) return;
    try {
      local = JSON.parse(e.newValue ?? "{}") ?? {};
    } catch {
      local = {};
    }
    emit();
  });
}

const emit = () => listeners.forEach((l) => l());

const persist = () => {
  try {
    window.localStorage.setItem(LOCAL_KEY, JSON.stringify(local));
  } catch {
    /* Sin almacenamiento, la posición dura lo que la pestaña. */
  }
};

export function subscribeLabels(listener: () => void) {
  load();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const isEditing = () => {
  load();
  return editing;
};

export function setEditing(on: boolean) {
  load();
  editing = on;
  try {
    if (on) window.sessionStorage.setItem(EDIT_KEY, "1");
    else window.sessionStorage.removeItem(EDIT_KEY);
  } catch {
    /* El modo dura lo que la página. */
  }
  emit();
}

const bakedPins = baked as PinMap;

export function getPin(key: string): Vec | null {
  load();
  const pin = key in local ? local[key] : bakedPins[key];
  return pin ? { x: pin[0], y: pin[1] } : null;
}

const round = (v: number) => Math.round(v * 10) / 10;

export function setPin(key: string, offset: Vec, save = true) {
  load();
  local[key] = [round(offset.x), round(offset.y)];
  if (save) persist();
  emit();
}

/** Devuelve el rótulo a la colocación automática. */
export function clearPin(key: string) {
  load();
  if (bakedPins[key]) local[key] = null;
  else delete local[key];
  persist();
  emit();
}

export function clearAllPins() {
  load();
  local = Object.fromEntries(Object.keys(bakedPins).map((k) => [k, null]));
  persist();
  emit();
}

/** Posiciones del proyecto con los cambios locales aplicados, listas para `positions.json`. */
export function exportPins(): Record<string, Pin> {
  load();
  const merged: PinMap = { ...bakedPins, ...local };
  return Object.fromEntries(
    Object.entries(merged)
      .filter((e): e is [string, Pin] => !!e[1])
      .sort(([a], [b]) => a.localeCompare(b)),
  );
}

/** Tras llevar las posiciones al proyecto, las locales sobran. */
export function forgetLocalPins() {
  local = {};
  persist();
  emit();
}

/** Solo para tests. */
export function resetLabelStore() {
  local = {};
  loaded = false;
  editing = false;
  listeners.clear();
}
