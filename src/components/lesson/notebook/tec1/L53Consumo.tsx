"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { Badge, CadBackdrop, IsoBlock, TPAL, TecDefs, ToggleChip, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 2. Consumo responsable.
 *  Lección de explicación: no lleva reto. */

const QUESTIONS = [
  { q: "¿lo necesito?", sub: "necesidad o deseo", tone: "blue" as const, num: "01" },
  { q: "¿es duradero y reparable?", sub: "dura el doble, gasta la mitad", tone: "ok" as const, num: "02" },
  { q: "¿tiene envase de más?", sub: "mejor a granel o reutilizable", tone: "warn" as const, num: "03" },
  { q: "¿de dónde viene?", sub: "local y de temporada", tone: "accent" as const, num: "04" },
];

function L53Body({ page, beat }: { page: number; beat: number }) {
  const id = useTecId();
  const [perceived, setPerceived] = useState(false);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; cuatro preguntas antes de comprar">Comprar con cabeza</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Antes de comprar: ¿lo necesito o solo me apetece? ¿Durará y se podrá reparar?</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Y después: ¿trae más envase del necesario? ¿Viene de lejos o es de cerca y de temporada?</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro preguntas del consumo responsable">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="FILTRO DE CONSUMO RESPONSABLE" />

              {QUESTIONS.map((item, k) => {
                if (k >= 2 && beat === 0) return null;
                const y = 44 + k * 64;
                return (
                  <g key={item.q}>
                    <rect x={24} y={y} width={432} height={54} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                    <Badge x={58} y={y + 27} text={item.num} tone={item.tone} w={40} />
                    <text x={92} y={y + 23} fontSize={13} fontWeight={700} fill={TPAL.ink}>
                      {item.q}
                    </text>
                    <text x={92} y={y + 42} fontSize={11} fill={TPAL.muted}>
                      {item.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; programada y percibida">Obsolescencia</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Obsolescencia programada: el fabricante diseña el producto para que dure poco y haya que comprar otro.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Obsolescencia percibida: el producto funciona, pero se cambia porque la moda o la publicidad dicen que está anticuado.</p>
              <Note tone="blue">Contra las dos: reparar, actualizar y reutilizar.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Obsolescencia programada frente a percibida">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="OBSOLESCENCIA PROGRAMADA VS PERCIBIDA" />

              {beat >= 1 && (
                <ToggleChip
                  x={268}
                  y={16}
                  w={192}
                  h={22}
                  label={perceived ? "Viendo: percibida" : "Ver percibida"}
                  ariaLabel="Alternar entre obsolescencia programada y percibida"
                  active={perceived}
                  color={TPAL.accent}
                  onClick={() => setPerceived((v) => !v)}
                />
              )}

              {/* Tarjeta Programada */}
              <rect x={24} y={46} width={432} height={86} rx={8} fill="#ffffff" stroke={!perceived || beat === 0 ? TPAL.warn : TPAL.panelBorder} strokeWidth={!perceived || beat === 0 ? 1.6 : 1} opacity={beat >= 1 && perceived ? 0.55 : 1} />
              <Badge x={94} y={70} text="programada" tone="warn" w={110} />
              <text x={94} y={96} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                fallo por diseño
              </text>
              <line x1={174} x2={428} y1={84} y2={84} stroke={TPAL.panelBorder} strokeWidth={6} strokeLinecap="round" />
              <line x1={174} x2={284} y1={84} y2={84} stroke={TPAL.warn} strokeWidth={6} strokeLinecap="round" />
              <circle cx={284} cy={84} r={7} fill={TPAL.warn} />
              <text x={284} y={110} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
                pieza falla pronto
              </text>

              {/* Tarjeta Percibida */}
              {beat >= 1 && (
                <g>
                  <rect x={24} y={144} width={432} height={86} rx={8} fill="#ffffff" stroke={perceived ? TPAL.accent : TPAL.panelBorder} strokeWidth={perceived ? 1.6 : 1} opacity={perceived ? 1 : 0.65} />
                  <Badge x={94} y={168} text="percibida" tone="accent" w={110} />
                  <text x={94} y={194} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                    cambio por moda
                  </text>
                  <line x1={174} x2={428} y1={182} y2={182} stroke={TPAL.ok} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={268} cy={182} r={7} fill={TPAL.accent} />
                  <text x={300} y={208} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent}>
                    aún funciona, pero se descarta
                  </text>

                  <rect x={24} y={244} width={432} height={48} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
                  <text x={240} y={272} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ok}>
                    reparar · actualizar · reutilizar
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeading eyebrow="Explicar; precio ÷ tiempo de uso">El precio por año de uso</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Unas zapatillas de 30 € que duran medio año cuestan 30 ÷ 0,5 = 60 € por año de uso.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Otras de 60 € que duran dos años cuestan 60 ÷ 2 = 30 € por año: la mitad, aunque el precio en la tienda sea el doble.</p>
            <Note tone="blue">Lo duradero gasta menos dinero y menos recursos.</Note>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coste por año de unas zapatillas baratas y de otras duraderas">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="COSTE REAL POR AÑO DE USO" />

            <rect x={24} y={42} width={432} height={252} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <line x1={62} x2={418} y1={242} y2={242} stroke={TPAL.steelStroke} strokeWidth={2} />

            {/* Barra barata: 60 €/año */}
            <IsoBlock
              x={108}
              y={86}
              w={74}
              h={156}
              dx={6}
              dy={-5}
              frontFill={`url(#${id}-warn-bar)`}
              topFill="#fdba74"
              sideFill={TPAL.warn}
              stroke={TPAL.warn}
            />
            <Badge x={145} y={66} text="60 € / año" tone="warn" w={92} />
            <text x={145} y={262} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
              30 €, medio año
            </text>
            <text x={145} y={280} textAnchor="middle" fontSize={10} fill={TPAL.warn}>
              en 2 años: 4 pares = 120 €
            </text>

            {/* Barra duradera: 30 €/año */}
            {beat >= 1 && (
              <g>
                <IsoBlock
                  x={292}
                  y={164}
                  w={74}
                  h={78}
                  dx={6}
                  dy={-5}
                  frontFill={`url(#${id}-ok-bar)`}
                  topFill="#86efac"
                  sideFill={TPAL.ok}
                  stroke={TPAL.ok}
                />
                <Badge x={329} y={144} text="30 € / año" tone="ok" w={92} />
                <text x={329} y={262} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                  60 €, dos años
                </text>
                <text x={329} y={280} textAnchor="middle" fontSize={10} fill={TPAL.ok}>
                  en 2 años: 1 par = 60 €
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L53Consumo() {
  const pages: NotebookPage[] = [
    {
      title: "Comprar con cabeza",
      beats: 2,
      tutor: {
        say: ["Consumir de forma responsable es elegir mirando el impacto ambiental y social, no solo el precio."],
        doubts: [{ id: "caro", label: "¿Lo responsable es siempre más caro?", message: "No siempre: no comprar lo que no necesitas o reparar lo que tienes suele ser lo más barato." }],
      },
    },
    {
      title: "Obsolescencia",
      beats: 2,
      tutor: {
        say: ["Un producto queda obsoleto cuando se sustituye por otro. A veces es por diseño y a veces por moda."],
        doubts: [{ id: "reparar", label: "¿Qué es el derecho a reparar?", message: "Normas europeas que obligan a vender piezas de repuesto y a que los aparatos se puedan abrir y arreglar." }],
      },
    },
    {
      title: "El precio por año de uso",
      beats: 2,
      tutor: {
        say: ["Lo barato puede salir caro si dura poco: hay que dividir el precio entre el tiempo de uso."],
        doubts: [{ id: "ambiente", label: "¿Y el medio ambiente?", message: "Pasa lo mismo con la huella: un producto que dura más reparte su impacto entre más años." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-53" title="Consumo responsable" level="Tecnología; 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => <L53Body page={page} beat={beat} />}
    </Notebook>
  );
}
