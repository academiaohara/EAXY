"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Block } from "./control";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { Cable, Device, duration, type Kind } from "./redes";

/** Tecnología 3.º ESO · 07 Redes y dispositivos digitales · 7. Seguridad y uso crítico. */

export const CIPHERS = ["abierta", "WEP", "WPA2", "WPA3"] as const;
/** Claves: símbolos posibles y longitud. La de fábrica está publicada. */
export const KEYS = [
  { name: "la de fábrica", size: 0, len: 0 },
  { name: "8 cifras", size: 10, len: 8 },
  { name: "8 letras", size: 26, len: 8 },
  { name: "12 letras y cifras", size: 36, len: 12 },
  { name: "16 letras", size: 26, len: 16 },
] as const;
export const PER_SECOND = 1e9;
export const YEAR = 365 * 86400;
export const crack = (k: number) => (KEYS[k].size ? KEYS[k].size ** KEYS[k].len / PER_SECOND : 0);
/** Aparatos de la casa. */
export const THINGS: readonly { name: string; kind: Kind }[] = [
  { name: "portátil", kind: "portatil" },
  { name: "impresora", kind: "impresora" },
  { name: "cámara", kind: "camara" },
  { name: "visita", kind: "movil" },
];
/** `guest[k]`: el aparato está en la red de invitados, donde nadie ve a los demás. */
export type Shield = { cipher: number; key: number; guest: readonly boolean[] };

export const shieldTests = (s: Shield) => [s.cipher >= 2, crack(s.key) > YEAR, !s.guest[0] && !s.guest[1], (s.guest[0] || s.guest[2]) && (s.guest[0] || s.guest[3])];

export function checkShield(s: Shield) {
  if (s.cipher === 0) return { ok: false, message: "El vecino entra sin escribir nada: una red abierta no pide clave ni cifra los datos." };
  if (s.cipher === 1) return { ok: false, message: "El vecino rompe el cifrado WEP en unos minutos, sea cual sea la clave. Es un sistema anticuado." };
  if (s.key === 0) return { ok: false, message: "El vecino entra a la primera: las claves de fábrica de muchos modelos están publicadas en Internet." };
  if (crack(s.key) <= YEAR) return { ok: false, message: `Probando mil millones de claves por segundo, el vecino acierta la tuya en ${duration(crack(s.key))} como máximo. Hace falta una más larga.` };
  if (s.guest[0] || s.guest[1]) return { ok: false, message: "El portátil no puede imprimir: en la red de invitados, cada aparato está aislado de los demás." };
  if (!s.guest[2]) return { ok: false, message: "Un fallo de la cámara, que no se actualiza, permite saltar desde ella al portátil, porque comparten red." };
  if (!s.guest[3]) return { ok: false, message: "El móvil de la visita trae un programa dañino y llega al portátil, porque comparten red." };
  return { ok: true, message: `La red resiste los ataques: adivinar la clave costaría hasta ${duration(crack(s.key))} y los aparatos de riesgo están apartados.` };
}

type State = { cipher: number; key: number; guest: boolean[]; checked: boolean };
const INITIAL: State = { cipher: 1, key: 0, guest: [false, false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const g = Array.isArray(s.guest) ? s.guest : [];
  return { cipher: index(s.cipher, 4, 1), key: index(s.key, 5, 0), guest: [0, 1, 2, 3].map((k) => g[k] === true), checked: s.checked === true };
};

function DoorScene({ beat }: { beat: number }) {
  const rows = [
    { t: "clave propia", s: "no la de fábrica" },
    { t: "WPA2 o WPA3", s: "datos cifrados" },
    { t: "actualizado", s: "fallos corregidos" },
  ];
  return (
    <Lienzo label="Tres medidas para proteger el router: clave propia, cifrado y actualizaciones">
      {() => (
        <>
          <Device x={96} y={146} kind="router" k={2.6} label="router" color={TPAL.ok} size={16} />
          {rows.map((r, k) =>
            beat >= k ? (
              <g key={r.t}>
                <Flecha x1={272} y1={74 + k * 78} x2={170} y2={128 + k * 22} width={2.4} color={TPAL.ok} />
                <Block x={360} y={74 + k * 78} w={164} h={58} title={r.t} sub={r.s} color={TPAL.ok} />
              </g>
            ) : null,
          )}
        </>
      )}
    </Lienzo>
  );
}

function KeysScene({ beat }: { beat: number }) {
  const rows = [
    { t: "4 letras", s: "456 976 claves", w: 24, time: "0,0005 s" },
    { t: "8 letras", s: "209 000 millones", w: 90, time: "209 s" },
    { t: "12 letras", s: "95 000 billones", w: 200, time: "3 años" },
  ];
  return (
    <Lienzo label="Tiempo para probar todas las claves de 4, 8 y 12 letras minúsculas">
      {() => (
        <>
          {rows.map((r, k) =>
            beat >= k ? (
              <g key={r.t}>
                <T x={24} y={76 + k * 78} size={16.5} bold anchor="start" color={TPAL.accent}>
                  {r.t}
                </T>
                <rect x={114} y={58 + k * 78} width={r.w} height={26} rx={4} fill={k === 2 ? TPAL.okSoft : TPAL.warnSoft} stroke={k === 2 ? TPAL.ok : TPAL.warn} strokeWidth={2} />
                <T x={114 + r.w + 14} y={77 + k * 78} size={16.5} bold anchor="start" color={k === 2 ? TPAL.ok : TPAL.warn}>
                  {r.time}
                </T>
                <T x={114} y={103 + k * 78} size={14} anchor="start" color={TPAL.muted}>
                  {r.s}
                </T>
              </g>
            ) : null,
          )}
          <T x={240} y={298} size={13} color={TPAL.muted}>
            barras sin escala
          </T>
        </>
      )}
    </Lienzo>
  );
}

function MessageScene({ beat }: { beat: number }) {
  const mark = (y: number, text: string) => (
    <g>
      <Flecha x1={330} y1={y} x2={304} y2={y} width={2.2} color={TPAL.warn} />
      <T x={338} y={y + 5} size={15} bold anchor="start" color={TPAL.warn}>
        {text}
      </T>
    </g>
  );
  return (
    <Lienzo label="Mensaje sospechoso: mete prisa y su enlace lleva a otro dominio">
      {() => (
        <>
          <rect x={30} y={48} width={268} height={176} rx={14} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={2.2} />
          <T x={50} y={78} size={16} bold anchor="start" color={TPAL.blueprint}>
            Tu paquete está retenido
          </T>
          <T x={50} y={116} size={15} anchor="start">
            Paga hoy 1,99 € o se devuelve.
          </T>
          <T x={50} y={166} size={15} bold anchor="start" color={TPAL.water}>
            paqueteria.envio-pago.example
          </T>
          <T x={50} y={204} size={14} anchor="start" color={TPAL.muted}>
            Reenvía este aviso a todos.
          </T>
          {mark(111, "mete prisa")}
          {beat >= 1 && mark(161, "otro dominio")}
          {beat >= 2 && <Badge x={164} y={262} text="comprobar en la web oficial" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function ShieldScene({ state, onChange }: { state: State; onChange: (s: Omit<State, "checked">) => void }) {
  const tested = state.checked;
  const res = checkShield(state);
  const pass = shieldTests(state);
  const set = (d: Partial<State>) => onChange({ cipher: state.cipher, key: state.key, guest: state.guest, ...d });
  return (
    <Lienzo label={`Red ${CIPHERS[state.cipher]} con clave ${KEYS[state.key].name}; en invitados: ${THINGS.filter((_, k) => state.guest[k]).map((t) => t.name).join(", ") || "nadie"}`}>
      {() => (
        <>
          <Device x={122} y={38} kind="router" k={1.1} color={TPAL.ok} />
          <Cable x1={110} y1={54} x2={62} y2={74} />
          <Cable x1={134} y1={54} x2={182} y2={74} />
          {[false, true].map((g) => (
            <g key={String(g)} pointerEvents="none">
              <rect x={g ? 126 : 8} y={74} width={110} height={186} rx={10} fill={g ? TPAL.accentSoft : TPAL.blueprintSoft} stroke={g ? TPAL.accent : TPAL.blueprint} strokeWidth={1.8} strokeDasharray={g ? "6 4" : undefined} />
              <T x={g ? 181 : 63} y={91} size={13} bold color={g ? TPAL.accent : TPAL.blueprint}>
                {g ? "invitados" : "principal"}
              </T>
            </g>
          ))}
          {THINGS.map((t, k) => {
            const g = state.guest[k];
            const x = g ? 181 : 63;
            const y = 117 + k * 40;
            return (
              <Press key={t.name} label={`${t.name}: red ${g ? "de invitados" : "principal"}`} pressed={g} onPress={() => set({ guest: state.guest.map((v, i) => (i === k ? !v : v)) })}>
                <rect x={x - 48} y={y - 17} width={96} height={35} rx={7} fill="#ffffff" stroke={g ? TPAL.accent : TPAL.blueprint} strokeWidth={1.6} />
                <Device x={x - 30} y={y} kind={t.kind} k={0.75} color={g ? TPAL.accent : TPAL.blueprint} />
                <T x={x + 14} y={y + 5} size={13} bold color={g ? TPAL.accent : TPAL.blueprint}>
                  {t.name}
                </T>
              </Press>
            );
          })}
          {tested && <Badge x={122} y={284} text={res.ok ? "red protegida" : !pass[0] || !pass[1] ? "el vecino ha entrado" : !pass[2] ? "no se puede imprimir" : "ataque desde dentro"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Cifrado del Wi-Fi" />
          {CIPHERS.map((c, k) => (
            <Chip key={c} x={256 + k * 53} y={32} w={49} text={c} label={`cifrado: ${c}`} active={state.cipher === k} onPress={() => set({ cipher: k })} />
          ))}
          <Caption x={256} y={78} text="Clave" />
          {KEYS.map((c, k) => (
            <Chip key={c.name} x={256 + (k % 2) * 105} y={84 + Math.floor(k / 2) * 28} w={101} text={c.name} label={`clave: ${c.name}`} active={state.key === k} onPress={() => set({ key: k })} />
          ))}
          <Caption x={256} y={186} text="Pruebas" />
          <SpecRow x={256} y={192} w={208} label="cifrado actual" value={tested ? (pass[0] ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : pass[0] ? "ok" : "fail"} />
          <SpecRow x={256} y={219} w={208} label="la clave aguanta 1 año" value={tested ? (pass[1] ? "sí" : "no") : ""} status={!tested ? "pending" : pass[1] ? "ok" : "fail"} />
          <SpecRow x={256} y={246} w={208} label="el portátil imprime" value={tested ? (pass[2] ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : pass[2] ? "ok" : "fail"} />
          <SpecRow x={256} y={273} w={208} label="portátil a salvo" value={tested ? (pass[3] ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : pass[3] ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L50SeguridadRed() {
  const [state, setState] = useNotebookState("tec3-50", INITIAL, validate);
  const result = state.checked ? checkShield(state) : null;
  const pages: NotebookPage[] = [
    { title: "Cerrar la puerta del router", beats: 3, tutor: { say: ["Quien entra en el router controla toda la red de casa."], doubts: [{ id: "publica", label: "¿Y en un Wi-Fi público?", message: "Evita entrar en el banco o comprar. Si no hay más remedio, usa los datos del móvil." }] } },
    { title: "Cada letra multiplica", beats: 3, tutor: { say: ["Alargar una clave ayuda más que añadirle un símbolo raro."], doubts: [{ id: "repetir", label: "¿Puedo repetir una clave muy buena?", message: "No conviene. Si se filtra en un sitio, abre todos los demás. Un gestor de contraseñas las recuerda por ti." }] } },
    { title: "Comprobar antes de actuar", beats: 3, tutor: { say: ["Estos engaños funcionan porque llegan en un momento de prisa."], doubts: [{ id: "caer", label: "¿Y si ya he pulsado?", message: "Cambia la contraseña cuanto antes, avisa a un adulto y, si has dado datos de pago, llamad al banco." }, { id: "acoso", label: "¿Qué hago ante un acoso en línea?", message: "Guarda las pruebas, bloquea a quien lo hace y pide ayuda a una persona adulta de confianza. En España, el 017 atiende estos casos gratis." }] } },
    { title: "Protege la red de casa", done: result?.ok === true, tutor: { say: ["Algunos ataques vienen de fuera y otros, de un aparato que ya está dentro."], doubts: [{ id: "pista", label: "Dame una pista", message: "En la red de invitados, cada aparato solo sale a Internet. ¿Cuáles necesitan verse entre sí y cuáles no?" }] } },
  ];
  return (
    <Notebook lessonId="tec3-50" title="Seguridad y uso crítico" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; proteger la red"
              title="Cerrar la puerta del router"
              beat={beat}
              steps={[
                <p key="a">Las claves de fábrica se conocen. Lo primero es cambiar la del Wi-Fi y la del propio router.</p>,
                <p key="b">El cifrado <strong>WPA2</strong> o <strong>WPA3</strong> impide leer lo que viaja por el aire.</p>,
                <p key="c">Las actualizaciones corrigen fallos por los que se podría entrar.</p>,
              ]}
            >
              <DoorScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; contraseñas"
              title="Cada letra multiplica"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Con 26 letras posibles en cada lugar, una clave de 4 tiene:</p>
                  <Formula tex={String.raw`26^4 = 456\,976`} />
                  <p>Un programa que pruebe mil millones por segundo las recorre al instante.</p>
                </div>,
                <p key="b">Con 8 letras necesita unos minutos.</p>,
                <p key="c">Con 12 letras, tres años. Cada letra añadida multiplica el tiempo por 26.</p>,
              ]}
            >
              <KeysScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; uso crítico"
              title="Comprobar antes de actuar"
              beat={beat}
              steps={[
                <p key="a">El <strong>phishing</strong> imita a una empresa para robar datos. Suele meter prisa.</p>,
                <p key="b">El enlace lo delata: el <strong>dominio</strong> es la parte final de la dirección, y aquí no es el de la empresa.</p>,
                <div key="c">
                  <p>Se comprueba entrando en la web oficial, sin usar el enlace.</p>
                  <Note tone="blue">Con las noticias ocurre igual: antes de compartir una, búscala en otras fuentes fiables.</Note>
                </div>,
              ]}
            >
              <MessageScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="defender una red"
            title="Protege la red de casa"
            lead={<>La red debe resistir los ataques, y el portátil tiene que poder usar la impresora.</>}
            hint="Pulsa un aparato para cambiarlo de red. La cámara ya no recibe actualizaciones."
            action="Simular los ataques"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <ShieldScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
