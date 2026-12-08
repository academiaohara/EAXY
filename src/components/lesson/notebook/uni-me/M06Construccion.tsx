"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Arrow, Bar } from "./dibujo";
import { LEVEL3 } from "./motor";

/** Máquinas Eléctricas · Tema 3 · 6. Construcción y placa del motor de inducción (teoría que entra en el test). */

/** Motor visto de lado: carcasa con aletas, eje y patas; `scale` lo agranda desde la base. */
function MotorSide({ x, base, w, h, label, color }: { x: number; base: number; w: number; h: number; label: string; color: string }) {
  const shaft = base - h / 2 - 8;
  return (
    <g>
      <rect x={x} y={base - h - 8} width={w} height={h} rx={10} fill="#f1efe6" stroke={color} strokeWidth={2.4} />
      {Array.from({ length: Math.floor(w / 14) - 1 }, (_, k) => (
        <line key={k} x1={x + 14 + k * 14} y1={base - h - 4} x2={x + 14 + k * 14} y2={base - 12} stroke={color} strokeWidth={0.8} opacity={0.5} />
      ))}
      <rect x={x + w} y={shaft - 5} width={26} height={10} fill={C.ink} />
      <rect x={x + 10} y={base - 8} width={18} height={8} fill={C.ink} />
      <rect x={x + w - 28} y={base - 8} width={18} height={8} fill={C.ink} />
      <text x={x + w / 2} y={base + 24} textAnchor="middle" fontSize={13} fill={color}>
        {label}
      </text>
      <line x1={x - 12} y1={base} x2={x - 12} y2={shaft} stroke={C.muted} strokeWidth={1.2} />
      <line x1={x - 18} y1={shaft} x2={x - 6} y2={shaft} stroke={C.muted} strokeWidth={1.2} />
      <text x={x - 18} y={(base + shaft) / 2 + 4} textAnchor="end" fontSize={12} fill={C.muted}>
        H
      </text>
    </g>
  );
}

export default function M06Construccion() {
  const pages: NotebookPage[] = [
    { title: "Jaula o rotor bobinado", beats: 2 },
    { title: "Deslizamiento pequeño, rendimiento alto", beats: 2 },
    { title: "La corriente de vacío y el entrehierro", beats: 2 },
    { title: "Refrigeración y grado IP", beats: 2 },
    { title: "Tamaño constructivo", beats: 2 },
  ];

  return (
    <Notebook lessonId="me3-06" title="Construcción y placa del motor de inducción" level={LEVEL3} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · los dos tipos de rotor">Jaula o rotor bobinado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Jaula de ardilla:</strong> barras de aluminio o cobre en las ranuras, unidas en cortocircuito por dos anillos. Robusto, barato y sin mantenimiento: es el motor industrial por excelencia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Rotor bobinado:</strong> un devanado trifásico cuyas puntas salen por tres anillos y escobillas. Permite añadir resistencias en el rotor para arrancar con más par y menos corriente, o regular. A cambio es más caro y las escobillas necesitan mantenimiento.</p>
                    <Note tone="blue">Con más resistencia en el rotor, el par máximo es el mismo pero se da con más deslizamiento: se puede llevar al arranque.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rotor de jaula con barras y anillos; rotor bobinado con anillos rozantes">
                    <rect x={40} y={70} width={150} height={110} rx={6} fill="#dfe5ee" stroke={C.ink} strokeWidth={1.4} />
                    {[0, 1, 2, 3, 4].map((k) => (
                      <line key={k} x1={40} y1={84 + k * 20} x2={190} y2={84 + k * 20} stroke={C.secant} strokeWidth={4} />
                    ))}
                    <rect x={32} y={64} width={10} height={122} fill={C.secant} />
                    <rect x={188} y={64} width={10} height={122} fill={C.secant} />
                    <text x={115} y={216} textAnchor="middle" fontSize={13} fill={C.secant}>jaula: barras y anillos</text>
                    {beat >= 1 && (
                      <g>
                        <rect x={250} y={70} width={110} height={110} rx={6} fill="#dfe5ee" stroke={C.ink} strokeWidth={1.4} />
                        <line x1={360} y1={125} x2={450} y2={125} stroke={C.ink} strokeWidth={6} />
                        {[0, 1, 2].map((k) => (
                          <g key={k}>
                            <rect x={378 + k * 22} y={105} width={10} height={40} rx={2} fill={C.point} />
                            <rect x={379 + k * 22} y={86} width={8} height={16} fill={C.ink} />
                            <path d={`M${383 + k * 22},86 l0,-10 l-4,-4 l8,-6 l-8,-6 l8,-6 l-4,-4 l0,-6`} fill="none" stroke={C.derivative} strokeWidth={1.6} />
                          </g>
                        ))}
                        <text x={360} y={216} textAnchor="middle" fontSize={13} fill={C.point}>bobinado: anillos, escobillas</text>
                        <text x={360} y={236} textAnchor="middle" fontSize={13} fill={C.derivative}>y resistencias de arranque</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · por qué s es de unos pocos por ciento">Deslizamiento pequeño, rendimiento alto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>De la potencia que cruza el entrehierro, la jaula se queda con la fracción s y solo el resto pasa a potencia mecánica. Aunque el resto de pérdidas fueran nulas:</p>
                    <Formula tex={String.raw`\eta < 1 - s`} />
                    <p>Por eso los motores se diseñan con un deslizamiento nominal pequeño, de un 1 a un 5 %: menos pérdidas en el rotor y menos calor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el otro extremo, en sincronismo (s = 0) el rotor no corta flujo: no se induce tensión, no hay corriente en el rotor y no hay par. Como motor nunca llega a la velocidad del campo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de la potencia del entrehierro con deslizamiento pequeño y grande">
                    <text x={60} y={60} fontSize={13} fill={C.ink}>potencia del entrehierro con s = 3 %</text>
                    <rect x={60} y={72} width={340} height={28} fill={C.tangent} opacity={0.7} />
                    <rect x={400} y={72} width={11} height={28} fill={C.derivative} />
                    <text x={60} y={140} fontSize={13} fill={C.ink}>con s = 20 %</text>
                    <rect x={60} y={152} width={280} height={28} fill={C.tangent} opacity={0.7} />
                    <rect x={340} y={152} width={71} height={28} fill={C.derivative} />
                    <text x={60} y={214} fontSize={13} fill={C.tangent}>verde: potencia mecánica</text>
                    <text x={60} y={234} fontSize={13} fill={C.derivative}>rojo: pérdidas en la jaula</text>
                    {beat >= 1 && (
                      <text x={60} y={284} fontSize={13} fill={C.ink}>
                        s = 0: sin corriente en el rotor, sin par
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · el aire cuesta corriente">La corriente de vacío y el entrehierro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El flujo de un motor tiene que cruzar dos veces el entrehierro entre estátor y rotor. El aire necesita mucha más fuerza magnetomotriz que el hierro, así que la corriente magnetizante es mucho mayor que en un transformador: del orden de un tercio de la nominal, frente a unos pocos por ciento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso el entrehierro se hace tan pequeño como permite la mecánica, y un motor en vacío o poco cargado trabaja con un factor de potencia muy bajo. Si el entrehierro crece (desgaste de rodamientos, otro rotor), sube la corriente de vacío y empeora el factor de potencia.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corriente de vacío de un transformador y de un motor, en porcentaje de la nominal">
                    <Bar x={200} y={90} w={200} value={0.04} max={0.5} color={C.curve} label="transformador" text="pocos %" />
                    <Bar x={200} y={140} w={200} value={0.33} max={0.5} color={C.derivative} label="motor" text="un tercio" />
                    <text x={240} y={60} textAnchor="middle" fontSize={13} fill={C.ink}>corriente de vacío respecto a la nominal</text>
                    {beat >= 1 && (
                      <g>
                        <Bar x={200} y={210} w={200} value={0.42} max={0.5} color={C.secant} label="más entrehierro" text="aún más" />
                        <text x={240} y={268} textAnchor="middle" fontSize={13} fill={C.secant}>y peor factor de potencia</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que dice la placa sobre el entorno">Refrigeración y grado IP</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El motor industrial habitual es cerrado y autoventilado: un ventilador en el propio eje sopla aire sobre las aletas de la carcasa. El <strong>grado IP</strong> dice cuánto protege la envolvente: la primera cifra, contra sólidos y polvo; la segunda, contra el agua (IP55: protegido contra el polvo y los chorros de agua).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si falla el ventilador, o el motor gira muy despacio con un variador (su ventilador sopla menos), el calor no sale y el devanado pasa de la temperatura de su clase: hay que reducir la carga o poner ventilación forzada independiente. Con refrigeración forzada se admite más corriente.</p>
                    <Note tone="red">La potencia de placa vale para su refrigeración, su ambiente y su altitud de referencia.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Motor autoventilado: el ventilador del eje sopla sobre las aletas">
                    <MotorSide x={150} base={220} w={200} h={120} label="carcasa con aletas" color={C.curve} />
                    <rect x={110} y={110} width={40} height={100} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={1.4} />
                    <text x={130} y={236} textAnchor="middle" fontSize={12} fill={C.ink}>ventilador</text>
                    {beat < 1 ? (
                      [0, 1, 2].map((k) => <Arrow key={k} x1={160} y1={120 + k * 30} x2={330} y2={120 + k * 30} color={C.tangent} dashed />)
                    ) : (
                      <g>
                        <path d="M118,120 L142,200 M142,120 L118,200" stroke={C.derivative} strokeWidth={3} />
                        <Bar x={180} y={270} w={120} value={1} max={1} color={C.derivative} label="temperatura" text="pasa de su clase" />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · la carcasa normalizada">Tamaño constructivo</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Los motores se fabrican en carcasas normalizadas que se identifican por la <strong>altura de eje</strong>: la distancia en milímetros del centro del eje a la base de las patas (63, 71, 80… 315). Así un motor de un fabricante se cambia por otro sin tocar la bancada.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>El tamaño lo decide el par, no la potencia: para la misma potencia, un motor de más polos gira más despacio, necesita más par y lleva una carcasa mayor.</p>
                  <Formula tex={String.raw`M = \frac{P}{2\pi\,n/60}`} />
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos motores de la misma potencia: el de más polos es más grande">
                  <MotorSide x={60} base={230} w={130} h={beat >= 1 ? 90 : 110} label={beat >= 1 ? "2 polos" : "altura de eje H"} color={C.curve} />
                  {beat >= 1 && <MotorSide x={270} base={230} w={160} h={140} label="6 polos, misma potencia" color={C.point} />}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
