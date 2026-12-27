"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { BIENES_4, INICIAL_4, checkR4 } from "./tema2";
import { B04_DOUBTS } from "./tema2-dudas";

/** Empresa; Tema 2; 4. Empresario individual y sociedad limitada: quién paga las deudas y qué capital hace falta. */

type State = { r: boolean[]; checked: boolean };
const INITIAL: State = { r: INICIAL_4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.r) && s.r.length === 8 && s.r.every((v) => typeof v === "boolean") ? { r: s.r, checked: s.checked === true } : INITIAL;
};

function IndividualFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Empresario individual: el negocio y lo personal forman un solo patrimonio">
      <Marco x={10} y={14} w={460} h={186} n="Un solo patrimonio" color={beat >= 1 ? CAL.bad : CAL.f} size={22}>
        <Icono t="persona" x={72} y={104} s={1.25} n="fotógrafa" size={19} />
        <Icono t="tienda" x={178} y={104} s={1.15} n="estudio" size={19} />
        <Icono t="caja" x={270} y={104} s={1.1} n="material" size={19} />
        <path d="M 316 56 V 178" stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="5 5" />
        <Icono t="casa" x={356} y={104} s={0.95} n="casa" size={19} />
        <Icono t="billetes" x={426} y={104} s={0.8} n="ahorros" size={19} dy={4} />
      </Marco>
      {beat >= 1 && (
        <>
          <Icono t="banco" x={72} y={268} s={1.1} />
          <T x={116} y={264} size={20} bold anchor="start" color={CAL.bad}>deudas del negocio</T>
          <T x={116} y={288} size={18} anchor="start" color={CAL.muted}>se cobran de cualquiera de sus bienes</T>
          {[178, 270, 356, 426].map((x) => <Flecha key={x} x1={x} y1={240} x2={x} y2={206} color={CAL.bad} width={2.2} />)}
        </>
      )}
    </Hoja>
  );
}

function LimitadaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Sociedad limitada: la sociedad y los socios tienen patrimonios separados">
      <Marco x={10} y={14} w={214} h={178} n="Sociedad (SL)" color={CAL.f} size={22}>
        <Icono t="tienda" x={66} y={98} s={1.1} n="local" size={19} />
        <Icono t="monedas" x={164} y={98} s={1.1} n="capital" size={19} />
      </Marco>
      <rect x={236} y={8} width={10} height={302} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.4} />
      <Marco x={258} y={14} w={212} h={178} n="Socias" color={CAL.ok} size={22}>
        <Icono t="casa" x={314} y={98} s={1.1} n="casa" size={19} />
        <Icono t="billetes" x={414} y={98} s={1.05} n="ahorros" size={19} />
      </Marco>
      {beat < 1 ? null : (
        <>
          <Icono t="banco" x={117} y={284} s={0.95} />
          <Flecha x1={117} y1={256} x2={117} y2={198} color={CAL.bad} width={2.6} />
          <T x={132} y={236} size={19} bold anchor="start" color={CAL.bad}>deudas</T>
          <Icono t="candado" x={364} y={236} s={0.95} />
          <T x={364} y={290} size={20} bold color={CAL.ok}>a salvo</T>
        </>
      )}
      {beat >= 2 && (
        <T x={117} y={184} size={18} bold color={CAL.f}>dividido en participaciones</T>
      )}
    </Hoja>
  );
}

function CapitalFigure({ beat }: { beat: number }) {
  const X = (v: number) => 40 + v / 8.75;
  return (
    <Hoja label="Capital de una sociedad limitada: desde 1 €, con condiciones hasta los 3000 €">
      <rect x={X(0)} y={106} width={X(3000) - X(0)} height={44} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.6} />
      <rect x={X(3000)} y={106} width={66} height={44} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.6} />
      <T x={(X(0) + X(3000)) / 2} y={134} size={20} bold color={CAL.g}>permitido, con condiciones</T>
      <T x={X(3000) + 33} y={134} size={17} bold color={CAL.ok}>normal</T>
      <Flecha x1={X(0)} y1={150} x2={462} y2={150} width={2} />
      <T x={X(0)} y={176} size={21} bold>1 €</T>
      <T x={X(3000)} y={176} size={21} bold>3000 €</T>
      <T x={240} y={82} size={20} color={CAL.muted}>capital de la SL</T>
      <Icono t="moneda" x={X(0) + 6} y={72} s={0.85} />
      {beat >= 1 && (
        <>
          <rect x={14} y={200} width={452} height={104} rx={10} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.6} />
          <T x={240} y={228} size={21} bold color={CAL.g}>Mientras no llegue a 3000 €</T>
          <T x={30} y={258} size={18} anchor="start">1) como mínimo, el 20 % del beneficio va a reserva</T>
          <T x={30} y={288} size={18} anchor="start">2) al liquidar, los socios responden de la diferencia</T>
        </>
      )}
      <T x={240} y={34} size={22} bold color={CAL.f}>Capital mínimo: 1 €</T>
    </Hoja>
  );
}

export default function B04Limitada() {
  const [state, setState] = useNotebookState("emp2-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.r) : null;
  return (
    <Leccion
      id="emp2-04"
      title="Empresario individual y sociedad limitada"
      level={levelEmpresa(2)}
      dudas={B04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Empresario individual",
          eyebrow: "una persona y su negocio",
          figura: (beat) => <IndividualFigure beat={beat} />,
          textos: [
            <p key="a">Es una sola persona que pone el capital y el trabajo, y lo controla todo. No necesita <strong>ningún capital mínimo</strong> y se empieza con pocos trámites.</p>,
            <p key="b">A cambio, su responsabilidad es <strong>ilimitada</strong>: si el negocio no puede pagar, responde con sus bienes personales, presentes y futuros.</p>,
            <Note key="c">Ventajas: autonomía, sencillez y todo el beneficio. Inconvenientes: mucho riesgo, depende de una persona y le cuesta conseguir dinero.</Note>,
          ],
        },
        {
          titulo: "Sociedad limitada",
          eyebrow: "SL o SRL",
          figura: (beat) => <LimitadaFigure beat={beat} />,
          textos: [
            <p key="a">Al constituirla nace una persona jurídica distinta de sus socios. Basta con <strong>un socio</strong>, y no hay máximo.</p>,
            <p key="b">La responsabilidad es <strong>limitada</strong>: los socios arriesgan lo que aportaron, y no sus bienes.</p>,
            <div key="c">
              <p>El capital se divide en <strong>participaciones</strong>, no en acciones. Para venderlas a alguien de fuera hace falta, en general, el visto bueno de la sociedad.</p>
              <Note>Se puede aportar dinero o bienes, como una furgoneta. Todo se entrega al constituirla.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cuánto capital pide una SL",
          eyebrow: "la ley cambió en 2022",
          figura: (beat) => <CapitalFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Desde 2022 una SL se puede constituir con <strong>1 €</strong> de capital.</p>
              <Note tone="red">Muchos apuntes y exámenes antiguos dicen 3000 €: era el mínimo anterior. También citan la «sociedad limitada nueva empresa», que la ley de 2022 suprimió.</Note>
            </div>,
            <p key="b">Los 3000 € siguen importando. Mientras el capital no llegue a esa cifra, la sociedad guarda parte del beneficio y los socios responden de la <strong>diferencia</strong> si se liquida sin poder pagar.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula lo que paga el dueño",
        lead: "El negocio cierra con deudas D y sus bienes valen A. Hay que saber cuánto sale del bolsillo de los dueños. C es el capital de la SL.",
        caption: "Primero pagan los bienes del negocio. Lo que falta depende de la forma jurídica.",
        steps: [
          { tex: String.raw`\text{falta} = D - A`, reason: "Restamos a las deudas lo que se saca de los bienes del negocio. Si no falta nada, hemos terminado." },
          { tex: String.raw`\text{individual: paga todo lo que falta}`, reason: "El empresario individual responde con sus bienes personales, hasta donde lleguen." },
          { tex: String.raw`C \ge 3000\ \text{€}:\ \text{los socios pagan } 0`, reason: "En una SL con ese capital o más, los socios ya no ponen nada." },
          { tex: String.raw`C < 3000\ \text{€}:\ \text{pagan como mucho } 3000 - C`, reason: "En una SL con menos, ponen lo que falte, con ese tope." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿qué se pierde si el negocio cierra?",
        lead: "Dos tiendas iguales cierran con más deudas que bienes. Una es de una empresaria individual; la otra, de una SL con 10 000 € de capital y una sola socia, sin avales. Marca los bienes que responden de las deudas.",
        caption: "Pulsa un bien para marcarlo o desmarcarlo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: bienes del negocio y personales de dos dueñas" interactive>
            {["Empresaria individual", "Sociedad limitada (SL)"].map((forma, f) => {
              const y = 6 + f * 158;
              return (
                <g key={forma}>
                  <rect x={8} y={y} width={464} height={150} rx={11} fill="#fff" stroke={CAL.axis} strokeWidth={1.5} />
                  <T x={240} y={y + 25} size={21} bold>{forma}</T>
                  {BIENES_4.map((b, k) => {
                    const i = f * 4 + k;
                    const v = state.r[i]!;
                    const c = v ? CAL.bad : CAL.muted;
                    const x = 20 + k * 112;
                    return (
                      <g key={b.n} {...pulsable(`${b.n}, ${f === 0 ? "individual" : "SL"}: ${v ? "responde" : "a salvo"}`, () => setState((s) => ({ r: s.r.map((u, j) => (j === i ? !u : u)), checked: false })))}>
                        <rect x={x} y={y + 35} width={104} height={106} rx={9} fill={v ? tinte(CAL.bad) : CAL.card} stroke={result?.ok ? CAL.ok : c} strokeWidth={v ? 2.2 : 1.4} />
                        <Icono t={b.t} x={x + 52} y={y + 67} s={0.9} />
                        <T x={x + 52} y={y + 110} size={18} bold>{b.n}</T>
                        <T x={x + 52} y={y + 131} size={18} bold={v} color={c}>{v ? "responde" : "a salvo"}</T>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}

