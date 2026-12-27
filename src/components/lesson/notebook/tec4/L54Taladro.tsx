"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";
import { Caja } from "./control";
import { Fila, mark } from "./fila";
import { Leccion } from "./programacion";
import { Taladro } from "./taller";

/** Tecnología 4.º ESO · 08 Taller, simulación y fabricación · 2. Herramientas, máquinas y seguridad. */

/** Velocidad de corte del acero (m/min), broca (mm) y giros que dan las poleas. */
export const VC = 25;
export const DRILL = 8;
export const SPEEDS = [350, 1000, 2800] as const;
export const rpmFor = (vc: number, d: number) => (1000 * vc) / (Math.PI * d);
/** `risky`: se ha tocado la correa con la máquina enchufada; se corrige al desenchufar. */
export type Setup = { plugged: boolean; key: boolean; clamp: number; hands: number; eyes: number; belt: number; risky: boolean };

export const setPlug = (s: Setup, plugged: boolean): Setup => ({ ...s, plugged, risky: plugged ? s.risky : false });
export const setBelt = (s: Setup, belt: number): Setup => (belt === s.belt ? s : { ...s, belt, risky: s.risky || s.plugged });

export function checkSetup(s: Setup) {
  if (s.risky) return { ok: false, message: "Has cambiado la correa con el taladro enchufado: si arranca, te atrapa los dedos. Desenchúfalo y repasa la correa." };
  if (s.key) return { ok: false, message: "La llave sigue en el portabrocas. Al arrancar sale despedida. Quítala antes." };
  if (s.hands === 0) return { ok: false, message: "La broca engancha el guante y arrastra la mano. Junto a una máquina que gira se trabaja sin guantes." };
  if (s.clamp === 0) return { ok: false, message: "La broca se clava, la placa gira con ella y corta la mano. Tiene que sujetarla una mordaza." };
  if (s.eyes === 0) return { ok: false, message: "Las virutas de acero saltan a la cara. Faltan las gafas." };
  if (!s.plugged) return { ok: false, message: "Todo está preparado, pero el taladro sigue desenchufado." };
  if (s.belt === 0) return { ok: false, message: "A 350\u00a0rpm la broca corta muy despacio. Para 8\u00a0mm en acero hacen falta unas 1000." };
  if (s.belt === 2) return { ok: false, message: "A 2800\u00a0rpm la broca se pone al rojo y pierde el filo. Para 8\u00a0mm en acero hacen falta unas 1000." };
  return { ok: true, message: "Agujero limpio a 1000\u00a0rpm, con la placa sujeta, las gafas puestas y nada que se pueda enganchar." };
}

const DANGERS = [
  { risk: "la viruta salta", fix: "gafas" },
  { risk: "la pieza gira", fix: "mordaza" },
  { risk: "se engancha el pelo", fix: "pelo recogido" },
];

function DangerScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tres peligros de un taladro" : "Cada peligro tiene su protección"}>
      {() => (
        <>
          <T x={125} y={46} size={18} bold color={TPAL.warn}>
            peligro
          </T>
          {beat >= 1 && (
            <T x={365} y={46} size={18} bold color={TPAL.ok}>
              protección
            </T>
          )}
          {DANGERS.map((d, k) => (
            <g key={d.risk}>
              <Caja x={125} y={92 + k * 78} w={194} h={52} size={17} text={d.risk} color={TPAL.warn} fill={TPAL.warnSoft} />
              {beat >= 1 && (
                <g>
                  <Flecha x1={228} y1={92 + k * 78} x2={270} y2={92 + k * 78} width={2.2} head={7} />
                  <Caja x={365} y={92 + k * 78} w={178} h={52} size={17} text={d.fix} color={TPAL.ok} fill={TPAL.okSoft} />
                </g>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function GloveScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una chapa con bordes cortantes se coge con guantes" : "Junto a una broca que gira se trabaja sin guantes"}>
      {() => (
        <>
          <path d="M40,206 L66,96 H196 L170,206 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
          <path d="M40,206 l8,-8 l8,8 l8,-8 l8,8 l8,-8 l8,8 l8,-8 l8,8 l8,-8 l8,8 l8,-8 l8,8 l8,-8 l8,8 l8,-8 l10,8" fill="none" stroke={TPAL.warn} strokeWidth={2.4} />
          <T x={118} y={244} size={17} bold>
            chapa cortante
          </T>
          <T x={118} y={272} size={18} bold color={TPAL.ok}>
            con guantes
          </T>
          {beat >= 1 && (
            <g>
              <rect x={336} y={62} width={48} height={42} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={2} />
              <path d="M348,104 H372 V188 L360,204 L348,188 Z" fill={TPAL.steelLight} stroke={TPAL.ink} strokeWidth={2} />
              <path d="M348,124 L372,140 M348,146 L372,162 M348,168 L372,184" stroke={TPAL.steelStroke} strokeWidth={2} />
              <path d="M322,132 A42,14 0 0 0 398,132" fill="none" stroke={TPAL.accent} strokeWidth={2.6} />
              <Flecha x1={394} y1={138} x2={402} y2={124} color={TPAL.accent} width={2.6} head={7} />
              <T x={360} y={244} size={17} bold>
                broca que gira
              </T>
              <T x={360} y={272} size={18} bold color={TPAL.warn}>
                sin guantes
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RpmScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const bits = [
    { x: 130, d: 10, v: rpmFor(30, 10) },
    { x: 350, d: 5, v: rpmFor(30, 5) },
  ];
  return (
    <Lienzo label={beat === 0 ? "Una broca de 10 milímetros a 955 vueltas por minuto" : "Una broca de 5 milímetros necesita el doble de vueltas"}>
      {() => (
        <>
          {bits.slice(0, beat + 1).map((b) => {
            const r = b.d * 6.4;
            const a = (t * b.v) / 700;
            return (
              <g key={b.d}>
                <circle cx={b.x} cy={128} r={r} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
                <path d={`M${q(b.x - r * Math.cos(a))},${q(128 - r * Math.sin(a))} L${q(b.x + r * Math.cos(a))},${q(128 + r * Math.sin(a))}`} stroke={TPAL.warn} strokeWidth={4} />
                <T x={b.x} y={226} size={18} bold>
                  {`broca de ${b.d} mm`}
                </T>
                <T x={b.x} y={258} size={20} bold color={TPAL.blueprint}>
                  {`${n(b.v, 0)} rpm`}
                </T>
              </g>
            );
          })}
          <T x={240} y={300} size={16} color={TPAL.muted}>
            el filo avanza igual; 30 m por minuto
          </T>
        </>
      )}
    </Lienzo>
  );
}

function SetupScene({ s, tested, onChange }: { s: Setup; tested: boolean; onChange: (s: Setup) => void }) {
  const res = checkSetup(s);
  const t = useLiveClock(tested && res.ok, 1);
  const tip = tested && res.ok ? 200 + 14 * (1 - Math.cos(t * 1.6)) : 190;
  const person = s.hands === 1 && s.eyes === 1;
  const machine = s.plugged && !s.key && !s.risky;
  return (
    <Lienzo label={`Taladro ${s.plugged ? "enchufado" : "desenchufado"}, ${s.key ? "con la llave puesta" : "sin la llave"} y a ${SPEEDS[s.belt]} vueltas por minuto`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Taladro de columna" />
          <Taladro tip={tip} spin={t} />
          <rect x={86} y={214} width={76} height={12} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.4} />
          {s.clamp === 1 ? (
            <path d="M74,226 V208 H90 M174,226 V208 H158" fill="none" stroke={TPAL.copperMid} strokeWidth={8} />
          ) : (
            <g pointerEvents="none">
              <rect x={156} y={206} width={62} height={18} rx={9} fill={s.hands === 0 ? "#fbbf24" : "#f1c7a5"} stroke={TPAL.ink} strokeWidth={1.5} />
            </g>
          )}
          <Press label={s.key ? "guardar la llave" : "poner la llave"} onPress={() => onChange({ ...s, key: !s.key })}>
            <g transform={s.key ? `translate(134 ${q(tip - 47)})` : "translate(176 118)"}>
              <rect x={-4} y={-14} width={54} height={28} fill="#ffffff" fillOpacity={0.01} />
              <path d="M0,0 H34 M34,-12 V12" stroke={TPAL.warn} strokeWidth={5} strokeLinecap="round" />
            </g>
          </Press>
          <T x={194} y={s.key ? 118 : 96} size={12.5} bold color={s.key ? TPAL.warn : TPAL.ok}>
            {s.key ? "llave puesta" : "llave quitada"}
          </T>
          <Press label={s.plugged ? "desenchufar" : "enchufar"} onPress={() => onChange(setPlug(s, !s.plugged))}>
            <rect x={14} y={272} width={216} height={34} rx={7} fill="#ffffff" stroke={s.plugged ? TPAL.ok : TPAL.muted} strokeWidth={1.6} />
            <rect x={22} y={278} width={24} height={22} rx={4} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.4} />
            <path d={`M${s.plugged ? 42 : 58},289 h22 M${s.plugged ? 42 : 58},284 h-8 M${s.plugged ? 42 : 58},294 h-8`} stroke={TPAL.ink} strokeWidth={3.4} />
            <T x={152} y={294} size={13} bold color={s.plugged ? TPAL.ok : TPAL.muted}>
              {s.plugged ? "enchufado" : "desenchufado"}
            </T>
          </Press>

          <Fila y={20} title="La placa la sujeta" options={["la mano", "una mordaza"]} active={s.clamp} name="sujeta" onPick={(clamp) => onChange({ ...s, clamp })} />
          <Fila y={66} title="Manos" options={["con guantes", "sin guantes"]} active={s.hands} name="manos" onPick={(hands) => onChange({ ...s, hands })} />
          <Fila y={112} title="Ojos" options={["sin gafas", "con gafas"]} active={s.eyes} name="ojos" onPick={(eyes) => onChange({ ...s, eyes })} />
          <Fila y={158} title="Correa; vueltas por minuto" options={SPEEDS.map(String)} active={s.belt} name="correa" onPick={(belt) => onChange(setBelt(s, belt))} />
          <SpecRow x={256} y={191} w={208} label="máquina lista" value={!tested ? "sin probar" : machine ? "sí" : "no"} status={mark(tested, machine)} />
          <SpecRow x={256} y={215} w={208} label="placa sujeta" value={!tested ? "sin probar" : s.clamp ? "sí" : "no"} status={mark(tested, s.clamp === 1)} />
          <SpecRow x={256} y={239} w={208} label="manos y ojos a salvo" value={!tested ? "sin probar" : person ? "sí" : "no"} status={mark(tested, person)} />
          <SpecRow x={256} y={263} w={208} label="giro adecuado" value={!tested ? "sin probar" : s.belt === 1 ? "sí" : "no"} status={mark(tested, s.belt === 1)} />
          {tested && <Badge x={360} y={306} text={res.ok ? "agujero limpio" : "no arranques"} tone={res.ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

export default function L54Taladro() {
  return (
    <Leccion<Setup>
      id="tec4-54"
      title="Máquinas y seguridad"
      teoria={[
        {
          eyebrow: "riesgos",
          title: "Cada peligro, su protección",
          steps: [
            <p key="a">Antes de arrancar una máquina se piensa qué puede salir mal. En un taladro, casi todo viene de que algo <strong>gira</strong>.</p>,
            <div key="b">
              <p>Los <strong>EPI</strong> son los equipos de protección individual, como las gafas. La mordaza protege porque quita la mano de en medio.</p>
              <Note tone="blue">Es mejor quitar el peligro que protegerse de él.</Note>
            </div>,
          ],
          scene: (beat) => <DangerScene beat={beat} />,
          tutor: { say: ["Localiza la parada de emergencia antes de empezar. Trabaja siempre con una persona adulta que conozca la máquina."] },
        },
        {
          eyebrow: "guantes",
          title: "Los guantes no van con todo",
          steps: [
            <p key="a">Los guantes protegen de los bordes cortantes al mover chapa.</p>,
            <div key="b">
              <p>Junto a una broca, un torno o una pulidora son peligrosos: se <strong>enganchan</strong> y arrastran la mano. Lo mismo pasa con mangas sueltas y anillos.</p>
              <Note tone="red">Para cambiar la broca o la correa, desenchufa la máquina.</Note>
            </div>,
          ],
          scene: (beat) => <GloveScene beat={beat} />,
          tutor: { say: ["Las virutas se quitan con un cepillo y la máquina parada, nunca con la mano."] },
        },
        {
          eyebrow: "corte",
          title: "Cuántas vueltas necesita",
          steps: [
            <div key="a">
              <p>Cada material admite una <strong>velocidad de corte</strong>, la del filo. Con 30&nbsp;m/min y una broca de 10&nbsp;mm:</p>
              <Formula tex={String.raw`n = \dfrac{1000 \cdot 30}{\pi \cdot 10} \approx 955\ \text{rpm}`} />
            </div>,
            <p key="b">Una broca con la mitad de diámetro recorre la mitad en cada vuelta. Necesita el <strong>doble de rpm</strong>.</p>,
          ],
          scene: (beat) => <RpmScene beat={beat} />,
          tutor: { say: ["Broca gruesa, despacio; broca fina, deprisa."], doubts: [{ id: "rapido", label: "¿Y si gira demasiado?", message: "La punta se calienta, pierde dureza y deja de cortar. En acero ayuda una gota de aceite de corte." }] },
        },
      ]}
      reto={{
        eyebrow: "un taladro de columna",
        title: "Prepara el taladro",
        lead: <>Hay que hacer un agujero de {DRILL}&nbsp;mm en una placa de acero, a {VC}&nbsp;m/min. Deja el taladro listo y seguro.</>,
        hint: "Pulsa la llave y el enchufe en el dibujo, y elige lo demás a la derecha. El orden también cuenta.",
        action: "Arrancar el taladro",
        initial: { plugged: true, key: true, clamp: 0, hands: 0, eyes: 0, belt: 2, risky: false },
        read: (s) => ({ plugged: s.plugged !== false, key: s.key !== false, clamp: index(s.clamp, 2, 0), hands: index(s.hands, 2, 0), eyes: index(s.eyes, 2, 0), belt: index(s.belt, 3, 2), risky: s.risky === true }),
        check: checkSetup,
        scene: (s, tested, onChange) => <SetupScene s={s} tested={tested} onChange={(v) => onChange({ ...s, ...v })} />,
        tutor: { say: ["Imagina qué pasa en el primer segundo después de arrancar."], doubts: [{ id: "pista", label: "Dame una pista", message: "Calcula las vueltas con la fórmula de la hoja anterior. Y antes de tocar la correa, mira el enchufe." }] },
      }}
    />
  );
}
