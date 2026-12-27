import { Fragment, type ReactNode } from "react";

/**
 * Subíndice escrito con `_` dentro de un rótulo: una letra (o ′, o una griega) seguida de `_` y de letras/cifras
 * (`X_s`, `P_Cu1`, `S_V`, `U_cc`) o de un grupo entre llaves (`x_{T2}`).
 */
const SUB = /([A-Za-zÀ-ÿΑ-Ωα-ωµ′'])_(\{([^}]+)\}|[A-Za-zÀ-ÿΑ-Ωα-ωµ0-9]+)/g;

/**
 * Subíndices y superíndices Unicode (U₂, rₜ, I₁ₙ, 10⁷, m²). La letra a mano (Caveat) no los trae y el navegador los
 * coge de Arial. Los índices numéricos usan los trazos de Eaxy Indices y las letras conservan Caveat.
 */
const SUB_CHARS: Record<string, string> = {
  "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
  "₊": "+", "₋": "−", "₌": "=", "₍": "(", "₎": ")",
  "ₐ": "a", "ₑ": "e", "ₒ": "o", "ₓ": "x", "ₕ": "h", "ₖ": "k", "ₗ": "l", "ₘ": "m", "ₙ": "n", "ₚ": "p", "ₛ": "s",
  "ₜ": "t", "ᵢ": "i", "ᵣ": "r", "ᵤ": "u", "ᵥ": "v", "ⱼ": "j",
};
const SUP_CHARS: Record<string, string> = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
  "⁺": "+", "⁻": "−", "⁼": "=", "⁽": "(", "⁾": ")", "ⁿ": "n", "ⁱ": "i",
};
const SCRIPT_RUN = new RegExp(`[${Object.keys(SUB_CHARS).join("")}]+|[${Object.keys(SUP_CHARS).join("")}]+|∥`, "g");
const HAS_SCRIPT = new RegExp(`[_∥·${Object.keys(SUB_CHARS).join("")}${Object.keys(SUP_CHARS).join("")}]`);

/*
 * Desplazamientos verticales con `dy` en vez de `baseline-shift`: Firefox ignora `baseline-shift` como atributo SVG,
 * mientras que `dy` funciona igual en todos los navegadores. Al dividir por `SCRIPT_SCALE` (`fontSize="72%"`), el
 * desplazamiento en `em` respecto al elemento padre queda exacto (`0,27` abajo para subíndices y `-0,54` arriba para
 * superíndices) y cada texto posterior recupera la línea base con el `dy` opuesto.
 */
const SCRIPT_SCALE = 0.72;
const SUB_SHIFT = 0.27;
const SUP_SHIFT = -0.54;
const fmtEm = (n: number) => `${Number(n.toFixed(4))}em`;

/**
 * Hueco antes del subíndice o superíndice: la U de Caveat acaba en un rabito que tocaba la cifra (U₁), y tras una
 * prima (U′₂) la ′ se inclina y montaba encima del subíndice, así que ahí se aparta más. En superíndices, un `dx`
 * normal evita que la inclinación de Caveat choque con el exponente, y tras letras altas inclinadas (`l` en `Cl⁻`)
 * se aparta aún más para que el signo no se pegue al trazo superior.
 */
const PRIME = /[′']$/;
const TALL_ASC = /[bdfhklt]$/;
const SUB_GAP = "0.1em";
const PRIME_GAP = "0.32em";
const SUP_GAP = "0.06em";
const TALL_SUP_GAP = "0.34em";

// Los extremos de H, K y X se acercan al índice. El pie del paréntesis
// de cierre, en cambio, deja más espacio a su derecha que a su izquierda.
function subGap(previous: string, digits: string | null) {
  if (PRIME.test(previous)) return PRIME_GAP;
  if (!digits) return SUB_GAP;
  if (previous.endsWith(")")) return "0.04em";
  // El 1 deja libre su esquina inferior izquierda, incluso junto a la X.
  if (/[HKX]$/.test(previous) && !digits.startsWith("1")) return "0.18em";
  if (/[FPT]$/.test(previous)) return "0em";
  return SUB_GAP;
}

type EmitState = { out: ReactNode[]; key: number; shift: number; afterNumber?: boolean };

/**
 * Punto de multiplicar (M·δ₁, c·x): el de Caveat es diminuto y queda pegado a las letras, así que se dibuja más gordo
 * y con un poco de aire a cada lado (salvo donde el rótulo ya pone espacios: «S_V = √3 · S₁»).
 */
const DOT_GAP = "0.16em";

function pushPlain(text: string, state: EmitState) {
  if (!text) return;
  if (text.includes("·")) {
    const parts = text.split("·");
    parts.forEach((part, k) => {
      if (k > 0) {
        const spaced = parts[k - 1]!.endsWith(" ");
        state.out.push(
          <tspan
            key={state.key++}
            data-hand-dot="true"
            fontWeight={800}
            fontSize="115%"
            dy={state.shift !== 0 ? fmtEm(-state.shift / 1.15) : undefined}
            dx={spaced ? undefined : DOT_GAP}
          >
            ·
          </tspan>,
        );
        state.shift = 0;
        if (part && !part.startsWith(" ")) {
          state.out.push(
            <tspan key={state.key++} dx={DOT_GAP}>
              {part}
            </tspan>,
          );
          return;
        }
      }
      pushPlainRun(part, state);
    });
    return;
  }
  pushPlainRun(text, state);
}

function pushPlainRun(text: string, state: EmitState) {
  if (!text) return;
  if (state.shift !== 0) {
    state.out.push(
      <tspan key={state.key++} data-script-reset="true" dy={fmtEm(-state.shift)} dx={state.afterNumber && text.startsWith(")") ? "0.06em" : undefined}>
        {text}
      </tspan>,
    );
    state.shift = 0;
  } else {
    state.out.push(text);
  }
}

function pushSub(text: string, state: EmitState, previous: string) {
  const numeric = /^\d+$/.test(text);
  const dy = (SUB_SHIFT - state.shift) / SCRIPT_SCALE;
  state.out.push(
    <tspan
      key={state.key++}
      data-script="sub"
      dy={fmtEm(dy)}
      fontSize="72%"
      data-digits={numeric || undefined}
      dx={subGap(previous, numeric ? text : null)}
    >
      {text}
    </tspan>,
  );
  state.shift = SUB_SHIFT;
  state.afterNumber = numeric;
}

function pushSup(text: string, state: EmitState, afterTall = false) {
  const dy = (SUP_SHIFT - state.shift) / SCRIPT_SCALE;
  state.out.push(
    <tspan key={state.key++} data-script="super" dy={fmtEm(dy)} fontSize="72%" dx={afterTall ? TALL_SUP_GAP : SUP_GAP}>
      {text}
    </tspan>,
  );
  state.shift = SUP_SHIFT;
  state.afterNumber = false;
}

function pushParallel(state: EmitState) {
  const reset = state.shift !== 0 ? fmtEm(-state.shift / 0.92) : undefined;
  state.out.push(
    <tspan key={state.key++} data-hand-parallel="true" fontSize="92%" dy={reset}>
      |<tspan dx="-0.18em">|</tspan>
    </tspan>,
  );
  state.shift = 0;
}

/** Trozo sin `_`: subíndices/superíndices Unicode y el símbolo `∥` con la letra a mano. */
function scripts(text: string, state: EmitState, before = "") {
  let last = 0;
  for (const match of text.matchAll(SCRIPT_RUN)) {
    if (match.index! > last) pushPlain(text.slice(last, match.index!), state);
    const run = match[0];
    if (run === "∥") {
      pushParallel(state);
      last = match.index! + run.length;
      continue;
    }
    const isSub = run[0]! in SUB_CHARS;
    const plain = Array.from(run, (ch) => (isSub ? SUB_CHARS[ch] : SUP_CHARS[ch]) ?? ch).join("");
    if (isSub) pushSub(plain, state, before + text.slice(0, match.index!));
    else pushSup(plain, state, TALL_ASC.test(before + text.slice(0, match.index!)));
    last = match.index! + run.length;
  }
  if (last < text.length) pushPlain(text.slice(last), state);
}

/**
 * Rótulo de un dibujo SVG con sus subíndices y superíndices bien puestos: `X_s` se dibuja como X con una «s» pequeña y
 * más baja (`<tspan>` con `dy`), en vez de con el guion bajo tal cual; y U₂ o m² con la cifra de la letra a mano.
 * Lo que no es texto se devuelve igual.
 *
 * Va en los hijos de `<text>`/`<tspan>` de las figuras de la libreta: `<text …>{hsub("S_V = √3 · S₁")}</text>`.
 */
export function hsub(node: ReactNode): ReactNode {
  if (typeof node !== "string" || !HAS_SCRIPT.test(node)) return node;
  const state: EmitState = { out: [], key: 0, shift: 0 };
  let last = 0;
  for (const match of node.matchAll(SUB)) {
    const start = match.index! + match[1]!.length;
    if (start > last) scripts(node.slice(last, start), state);
    pushSub(match[3] ?? match[2]!, state, match[1]!);
    last = match.index! + match[0].length;
  }
  if (last < node.length) scripts(node.slice(last), state, node.slice(0, last));
  return state.out.length === 1 && typeof state.out[0] === "string" ? node : <Fragment>{state.out}</Fragment>;
}
