"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 6. Seguridad en la red: amenazas y protección.
 *  Lección de explicación: no lleva reto. */

const FLAGS = [
  { y: 86, text: "remitente raro", at: 1 },
  { y: 136, text: "prisa y amenaza", at: 1 },
  { y: 186, text: "enlace no es del banco", at: 2 },
  { y: 236, text: "pide la contraseña", at: 2 },
];

function L64Body({ page, beat }: { page: number; beat: number }) {
  const id = useTecId();
  const [inspectLink, setInspectLink] = useState(false);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; contra el equipo y contra la persona">Amenazas habituales</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Malware: programas dañinos. Virus, troyanos, programas espía y ransomware, que cifra tus archivos y pide un rescate.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Phishing e ingeniería social: engañan a la persona, no al ordenador, para que entregue sus datos. Y las redes wifi públicas pueden espiar lo que envías.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Malware, phishing, ingeniería social y wifi pública">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="AMENAZAS CONTRA EL EQUIPO Y LA PERSONA" />

              <rect x={24} y={46} width={206} height={114} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.4} />
              <Badge x={127} y={76} text="malware" tone="warn" w={128} />
              <text x={127} y={118} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                virus, troyanos, ransomware
              </text>

              <rect x={250} y={46} width={206} height={114} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.4} />
              <Badge x={353} y={76} text="programas espía" tone="warn" w={146} />
              <text x={353} y={118} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                roban lo que escribes
              </text>

              {beat >= 1 && (
                <g>
                  <rect x={24} y={176} width={206} height={114} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                  <Badge x={127} y={206} text="phishing" tone="accent" w={128} />
                  <text x={127} y={248} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    mensajes falsos de engaño
                  </text>

                  <rect x={250} y={176} width={206} height={114} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
                  <Badge x={353} y={206} text="wifi pública" tone="blue" w={132} />
                  <text x={353} y={248} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    pueden espiar tu conexión
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; leer antes de pulsar">Las señales del phishing</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Este correo parece del banco. Antes de hacer nada, léelo despacio.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>El remitente no es la dirección del banco, y el mensaje mete prisa con una amenaza.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>El enlace lleva a otra web, y pide la contraseña: un banco nunca la pide por correo.</p>
              <Note tone="blue">Ante la duda, no pulses: entra a la web escribiendo tú la dirección.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Correo falso con sus señales de fraude">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="INSPECTOR DE CORREO FRAUDULENTO" />

              {beat >= 2 && (
                <ToggleChip
                  x={276}
                  y={16}
                  w={184}
                  h={22}
                  label={inspectLink ? "Ocultar URL real" : "Inspeccionar enlace"}
                  ariaLabel="Mostrar u ocultar el enlace real al pasar el ratón"
                  active={inspectLink}
                  color={TPAL.warn}
                  onClick={() => setInspectLink((v) => !v)}
                />
              )}

              {/* Tarjeta del correo */}
              <rect x={20} y={48} width={258} height={248} rx={8} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.4} />
              <rect x={20} y={48} width={258} height={24} rx={7} fill={TPAL.steelLight} />
              <text x={32} y={64} fontSize={10} fontWeight={700} fill={TPAL.muted}>
                MENSAJE ENTRANTE
              </text>

              <text x={30} y={90} fontSize={10.5} fontWeight={600} fill={beat >= 1 ? TPAL.warn : TPAL.ink}>
                De: banco-seguro@clientes-24.top
              </text>
              <text x={30} y={140} fontSize={11} fontWeight={600} fill={beat >= 1 ? TPAL.warn : TPAL.ink}>
                ¡Tu cuenta se bloqueará en 2 horas!
              </text>

              <rect x={30} y={172} width={174} height={26} rx={5} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.4} />
              <text x={117} y={189} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
                Verificar mi cuenta
              </text>

              {beat >= 2 && inspectLink && (
                <Badge x={148} y={214} text="http://roba-claves.top/login" tone="warn" w={224} />
              )}

              <text x={30} y={244} fontSize={10.5} fontWeight={600} fill={beat >= 2 ? TPAL.warn : TPAL.ink}>
                Escribe tu usuario y contraseña.
              </text>

              {/* Banderas de alerta */}
              {FLAGS.map((f) =>
                beat >= f.at ? (
                  <g key={f.text}>
                    <line x1={278} x2={296} y1={f.y} y2={f.y} stroke={TPAL.warn} strokeWidth={1.6} />
                    <Badge x={378} y={f.y} text={f.text} tone="warn" w={156} />
                  </g>
                ) : null,
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const top3 = ["actualizar", "antivirus", "no pulsar enlaces raros"];
  const bot3 = ["contraseña fuerte y dos pasos", "HTTPS antes de dar datos", "copias de seguridad"];

  return (
    <>
      <PageHeading eyebrow="Explicar; varias capas de defensa">Cómo protegerte</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Sistema y aplicaciones actualizados, antivirus y programas solo de las tiendas oficiales. No abras enlaces ni adjuntos sospechosos.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Contraseñas fuertes con verificación en dos pasos, el candado HTTPS antes de escribir datos y copias de seguridad periódicas.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Medidas de protección">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="DEFENSA EN CAPAS" />

            {top3.map((label, k) => (
              <g key={label}>
                <rect x={44} y={44 + k * 42} width={392} height={34} rx={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
                <Badge x={72} y={61 + k * 42} text={`0${k + 1}`} tone="blue" w={36} />
                <text x={248} y={65 + k * 42} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={TPAL.ink}>
                  {label}
                </text>
              </g>
            ))}

            {beat >= 1 &&
              bot3.map((label, k) => (
                <g key={label}>
                  <rect x={44} y={172 + k * 42} width={392} height={34} rx={6} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.3} />
                  <Badge x={72} y={189 + k * 42} text={`0${k + 4}`} tone="ok" w={36} />
                  <text x={248} y={193 + k * 42} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ok}>
                    {label}
                  </text>
                </g>
              ))}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L64Seguridad() {
  const pages: NotebookPage[] = [
    {
      title: "Amenazas habituales",
      beats: 2,
      tutor: {
        say: ["Las amenazas buscan robar tus datos, dañar tus archivos o usar tu equipo sin que lo sepas."],
        doubts: [{ id: "ransom", label: "¿Qué es el ransomware?", message: "Un programa que cifra tus archivos y pide dinero por devolverlos. La mejor defensa es tener copias de seguridad." }],
      },
    },
    {
      title: "Las señales del phishing",
      beats: 3,
      tutor: {
        say: ["El phishing imita a una empresa o a una persona conocida para que entregues tus datos."],
        doubts: [{ id: "amigo", label: "¿Y si me lo envía un amigo?", message: "Su cuenta puede estar comprometida. Si el mensaje es raro, pregúntale por otro medio antes de pulsar nada." }],
      },
    },
    {
      title: "Cómo protegerte",
      beats: 2,
      tutor: {
        say: ["Ninguna medida protege del todo, pero juntas reducen mucho el riesgo."],
        doubts: [{ id: "https", label: "¿El candado HTTPS significa que la web es fiable?", message: "No: solo que la comunicación va cifrada. Una web fraudulenta también puede tener candado." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-64" title="Seguridad en la red: amenazas y protección" level="Tecnología; 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => <L64Body page={page} beat={beat} />}
    </Notebook>
  );
}
