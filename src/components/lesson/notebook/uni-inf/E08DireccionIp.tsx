"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, Tabla } from "./dibujo";
import { Aparato, Bus, Cable, Pulsador } from "./hardware";
import { aBits } from "./tema1";
import { CAMPOS_8, LEVEL_5, NADA, checkR8, numeros, red, renglones, siguiente } from "./tema5";
import { E08_DOUBTS } from "./tema5-dudas";

/** Fundamentos de Informática · Tema 5 · 8. Dirección IP, máscara y DNS. */

type State = { c: string[]; checked: boolean };
const INITIAL: State = { c: CAMPOS_8.map(() => NADA), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.c) && s.c.length === CAMPOS_8.length && s.c.every((v, k) => (CAMPOS_8[k]!.v as readonly string[]).includes(v)) ? { c: s.c, checked: s.checked === true } : INITIAL;
};

function IpFigure({ beat }: { beat: number }) {
  const ip = beat >= 1 ? [156, 35, 14, 259] : [156, 35, 14, 7];
  return (
    <Hoja label={`Dirección ${ip.join(".")}, con cuatro grupos de 8 bits`}>
      {ip.map((v, k) => {
        const mal = v > 255;
        const x = 12 + k * 116;
        const c = mal ? CAL.bad : CAL.f;
        return (
          <g key={k}>
            <rect x={x} y={66} width={106} height={62} rx={8} fill={mal ? CAL.badTint : CAL.fTint} stroke={c} strokeWidth={1.7} />
            <T x={x + 53} y={109} size={34} bold color={c}>{v}</T>
            {k < 3 && <circle cx={x + 111} cy={122} r={3} fill={CAL.ink} />}
            <path d={`M ${x + 53} 134 v 20 m -5 -6 l 5 6 l 5 -6`} fill="none" stroke={CAL.muted} strokeWidth={1.7} strokeLinecap="round" />
            <T x={x + 53} y={182} size={20} bold color={c}>{aBits(v, mal ? 9 : 8).join("")}</T>
            <T x={x + 53} y={207} size={18} color={mal ? CAL.bad : CAL.muted}>{mal ? "9 bits" : "8 bits"}</T>
          </g>
        );
      })}
      <T x={240} y={40} size={20} bold>{beat >= 1 ? "156.35.14.259 no es válida" : "cuatro números; 32 bits"}</T>
      <T x={240} y={262} size={21} bold color={beat >= 1 ? CAL.bad : CAL.ok}>{beat >= 1 ? "259 no cabe en 8 bits" : "cada número, de 0 a 255"}</T>
    </Hoja>
  );
}

const IP = "156.35.33.105";
const MASCARA = "255.255.255.0";

function MascaraFigure({ beat }: { beat: number }) {
  const fila = (n: string, ip: string) => [n, ...numeros(ip).map(String)];
  return (
    <Hoja label="IP 156.35.33.105 con máscara 255.255.255.0: la red es 156.35.33.0">
      <Tabla
        x={24}
        y={40}
        rh={46}
        size={22}
        headSize={17}
        cols={[{ w: 92, head: "" }, { w: 85, head: "1.º" }, { w: 85, head: "2.º" }, { w: 85, head: "3.º" }, { w: 85, head: "4.º" }]}
        filas={[fila("IP", IP), fila("máscara", MASCARA), fila("red", red(IP, MASCARA))].slice(0, beat + 1)}
        tono={(i, j) => (j === 0 ? { fill: CAL.card, color: CAL.muted } : beat === 0 ? undefined : j < 4 ? { fill: CAL.okTint, color: CAL.ok } : { fill: CAL.gTint, color: CAL.g })}
      />
      {beat >= 1 && (
        <>
          <path d="M 118 234 v 9 h 250 v -9" fill="none" stroke={CAL.ok} strokeWidth={1.8} />
          <T x={243} y={268} size={20} bold color={CAL.ok}>la red: igual en todos</T>
          <path d="M 375 234 v 9 h 78 v -9" fill="none" stroke={CAL.g} strokeWidth={1.8} />
          <T x={414} y={268} size={20} bold color={CAL.g}>el equipo</T>
        </>
      )}
    </Hoja>
  );
}

function DnsFigure({ beat }: { beat: number }) {
  if (beat >= 2)
    return (
      <Hoja label="Los cuatro datos que necesita un ordenador para conectarse a Internet">
        <Tabla
          x={20}
          y={34}
          rh={50}
          size={20}
          headSize={18}
          cols={[{ w: 172, head: "Dato" }, { w: 268, head: "Para qué" }]}
          filas={[["dirección IP", "identificar al ordenador"], ["máscara de red", "saber quién está en su red"], ["puerta de enlace", "salir a otras redes"], ["servidor DNS", "traducir los nombres"]]}
          tono={(_, j) => (j === 0 ? { fill: CAL.pTint, color: CAL.p } : undefined)}
        />
      </Hoja>
    );
  return (
    <Hoja label="El ordenador pregunta al DNS la IP de un nombre y después se conecta a esa IP">
      <Aparato t="pc" x={66} y={76} s={1.5} n="ordenador" size={19} />
      <Aparato t="servidor" x={412} y={76} s={1.4} n="DNS" size={19} />
      <Bus x1={126} y1={58} x2={360} y2={58} g={12} color={CAL.p} />
      <T x={242} y={38} size={19} bold color={CAL.p}>¿www.ejemplo.es?</T>
      <Bus x1={360} y1={102} x2={126} y2={102} g={12} color={CAL.g} />
      <T x={242} y={136} size={19} bold color={CAL.g}>156.35.33.105</T>
      {beat >= 1 && (
        <>
          <Cable x1={66} y1={142} x2={66} y2={226} />
          <Aparato t="router" x={66} y={238} s={1.3} />
          <T x={76} y={288} size={19} bold color={CAL.f}>puerta de enlace</T>
          <Bus x1={124} y1={242} x2={360} y2={242} g={12} color={CAL.f} />
          <T x={242} y={222} size={19} bold color={CAL.f}>156.35.33.105</T>
          <Aparato t="servidor" x={412} y={238} s={1.3} n="la web" size={19} />
        </>
      )}
    </Hoja>
  );
}

export default function E08DireccionIp() {
  const [state, setState] = useNotebookState("inf5-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.c) : null;
  return (
    <Leccion
      id="inf5-08"
      title="Dirección IP, máscara y DNS"
      level={LEVEL_5}
      dudas={E08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La dirección IP",
          eyebrow: "cuatro números de 0 a 255",
          figura: (beat) => <IpFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>dirección IP</strong> identifica a un equipo dentro de la red. Son 32 bits, escritos como cuatro números de 8 bits separados por puntos.</p>,
            <div key="b">
              <p>Con 8 bits se llega hasta 255. Un número mayor hace que la dirección no sea válida.</p>
              <Note tone="red">El 0 sí puede aparecer: 156.35.14.0 está bien escrita.</Note>
            </div>,
          ],
        },
        {
          titulo: "La máscara de red",
          eyebrow: "qué parte es la red",
          figura: (beat) => <MascaraFigure beat={beat} />,
          textos: [
            <p key="a">Los equipos de una misma red local tienen el principio de la IP igual. ¿Hasta dónde?</p>,
            <p key="b">Lo dice la <strong>máscara</strong>: sus bits a 1 marcan la parte común, la red. Donde hay un 0, va el número del equipo.</p>,
            <p key="c">Con un <strong>and</strong> bit a bit entre la IP y la máscara sale la dirección de la red. Con 255, el número se queda igual; con 0, sale 0.</p>,
          ],
        },
        {
          titulo: "DNS y puerta de enlace",
          eyebrow: "los cuatro datos para conectarse",
          figura: (beat) => <DnsFigure beat={beat} />,
          textos: [
            <p key="a">Un nombre se recuerda mejor que un número. El <strong>DNS</strong>, sistema de nombres de dominio, traduce <em>www.ejemplo.es</em> a su IP.</p>,
            <p key="b">Con la IP, el mensaje sale de la red local por la <strong>puerta de enlace</strong>, que suele ser el router.</p>,
            <div key="c">
              <p>Estos son los cuatro datos que necesita un ordenador para conectarse a Internet.</p>
              <Note>Casi siempre los recibe solo, por <strong>DHCP</strong>, y no hay que escribirlos.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ¿están en la misma red?",
        lead: "Se tienen las IP de dos ordenadores y la máscara que comparten.",
        caption: "Si la máscara solo lleva 255 y 0, no hace falta pasar a binario.",
        steps: [
          { tex: renglones("los cuatro números, de 0 a 255"), reason: "Comprobamos antes que las dos IP son válidas." },
          { tex: renglones("red = IP and máscara"), reason: "Calculamos la red de la primera: copiamos donde hay 255 y ponemos 0 donde hay 0." },
          { tex: renglones("red 1 = red 2: misma red"), reason: "Hacemos lo mismo con la segunda y comparamos." },
          { tex: renglones("red 1 distinta de red 2: router"), reason: "Si no coinciden, solo se comunican a través de un router." },
        ],
      }}
      reto={{
        titulo: "Reto: conecta un ordenador a Internet",
        lead: "El ordenador nuevo no tiene configuración. Elige sus cuatro datos con lo que se ve en el dibujo.",
        caption: "Pulsa cada casilla para cambiar su valor.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: configurar la IP, la máscara, la puerta de enlace y el DNS de un ordenador" interactive>
            <Cable x1={76} y1={56} x2={408} y2={56} />
            <Aparato t="pc" x={76} y={50} s={1.1} />
            <T x={76} y={96} size={17} bold>192.168.1.20</T>
            <T x={76} y={116} size={16} color={CAL.muted}>255.255.255.0</T>
            <Aparato t="router" x={240} y={48} s={1.2} />
            <T x={240} y={96} size={17} bold>192.168.1.1</T>
            <T x={240} y={116} size={16} color={CAL.muted}>router</T>
            <Aparato t="servidor" x={408} y={46} s={1.1} />
            <T x={408} y={96} size={17} bold>8.8.8.8</T>
            <T x={408} y={116} size={16} color={CAL.muted}>servidor DNS</T>
            <rect x={14} y={128} width={452} height={186} rx={10} fill={CAL.card} stroke={CAL.axis} strokeWidth={1.5} />
            <T x={240} y={151} size={19} bold>ordenador nuevo</T>
            {CAMPOS_8.map((c, k) => (
              <g key={c.n}>
                <T x={176} y={184 + k * 37} size={19} bold anchor="end" color={CAL.muted}>{c.n}</T>
                <Pulsador x={192} y={163 + k * 37} w={250} h={32} size={20} texto={state.c[k]!} ok={result?.ok} label={c.n} onPress={() => setState((s) => ({ c: s.c.map((v, i) => (i === k ? siguiente(c.v as readonly string[], v) : v)), checked: false }))} />
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
