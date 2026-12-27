/**
 * Panel del modo de edición de rótulos. Solo existe mientras se edita
 * (Ctrl + Alt + E o `?rotulos=editar`); en lectura no hay nada en la página.
 */

import { clearAllPins, exportPins, forgetLocalPins, isEditing, setEditing, subscribeLabels } from "./store";

let hooked = false;
let panel: HTMLDivElement | null = null;

const BUTTON =
  "font:inherit;font-size:12px;padding:3px 10px;border-radius:999px;border:1px solid #c9cde6;background:#fff;color:#121a3d;cursor:pointer";

function button(text: string, onClick: () => void | Promise<void>) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = text;
  b.setAttribute("style", BUTTON);
  b.addEventListener("click", () => void onClick());
  return b;
}

function render() {
  if (!isEditing()) {
    panel?.remove();
    panel = null;
    return;
  }
  if (panel) return;
  panel = document.createElement("div");
  panel.setAttribute("data-label-hud", "");
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", "Edición de rótulos");
  panel.setAttribute(
    "style",
    "position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:1000;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:520px;padding:8px 12px;border-radius:14px;background:#f6f7fcee;border:1px solid #d6d9ee;box-shadow:0 6px 24px #121a3d22;font:13px/1.35 system-ui,sans-serif;color:#121a3d",
  );
  const info = document.createElement("span");
  info.textContent = "Rótulos: arrastra para colocar; doble clic, automático.";
  info.style.marginRight = "4px";
  const status = document.createElement("span");
  status.setAttribute("aria-live", "polite");
  status.style.color = "#5a6385";
  const say = (t: string) => {
    status.textContent = t;
  };
  panel.append(
    info,
    button("Copiar posiciones", async () => {
      try {
        await navigator.clipboard.writeText(`${JSON.stringify(exportPins(), null, 2)}\n`);
        say("Copiadas; pégalas en labels/positions.json.");
      } catch {
        say("No se pudo copiar.");
      }
    }),
  );
  if (process.env.NODE_ENV === "development") {
    panel.append(
      button("Guardar en el proyecto", async () => {
        try {
          const res = await fetch("/api/dev/rotulos", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(exportPins()),
          });
          if (!res.ok) throw new Error(String(res.status));
          forgetLocalPins();
          say("Guardadas en positions.json.");
        } catch {
          say("No se pudo guardar.");
        }
      }),
    );
  }
  panel.append(
    button("Todo automático", () => {
      clearAllPins();
      say("Todas las posiciones vuelven a automático.");
    }),
    button("Salir", () => setEditing(false)),
    status,
  );
  document.body.append(panel);
}

export function ensureLabelHud() {
  if (hooked || typeof document === "undefined") return;
  hooked = true;
  subscribeLabels(render);
  render();
}
