"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 6. Seguridad en la red: amenazas y protección.
 *  Lección de explicación: no lleva reto. */

const FLAGS = [
  { y: 74, text: "remitente raro", at: 1 },
  { y: 128, text: "prisa y amenaza", at: 1 },
  { y: 182, text: "enlace que no es del banco", at: 2 },
  { y: 236, text: "te pide la contraseña", at: 2 },
];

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
    <Notebook lessonId="tec1-64" title="Seguridad en la red: amenazas y protección" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · contra el equipo y contra la persona">Amenazas habituales</PageHeading>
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
                    <Card x={130} y={80} w={190} h={56} label="malware" sub="virus, troyanos, ransomware" color={C.derivative} />
                    <Card x={350} y={80} w={190} h={56} label="programas espía" sub="roban lo que escribes" color={C.derivative} />
                    {beat >= 1 && <Card x={130} y={200} w={190} h={56} label="phishing" sub="mensajes falsos" color={C.secant} />}
                    {beat >= 1 && <Card x={350} y={200} w={190} h={56} label="wifi pública" sub="pueden espiarte" color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · leer antes de pulsar">Las señales del phishing</PageHeading>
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
                    <rect x={14} y={40} width={270} height={250} rx={8} fill="#fffef7" stroke={C.ink} />
                    <text x={26} y={78} fontSize={11} fill={C.ink}>
                      De: banco-seguro@clientes-24.top
                    </text>
                    <text x={26} y={132} fontSize={11} fill={C.ink}>
                      ¡Tu cuenta se bloqueará en 2 horas!
                    </text>
                    <rect x={26} y={168} width={200} height={24} rx={4} fill={`${C.curve}22`} stroke={C.curve} />
                    <text x={36} y={185} fontSize={11} fill={C.curve}>
                      Verificar mi cuenta
                    </text>
                    <text x={26} y={240} fontSize={11} fill={C.ink}>
                      Escribe tu usuario y contraseña.
                    </text>
                    {FLAGS.map((f) =>
                      beat >= f.at ? (
                        <g key={f.text}>
                          <line x1={284} x2={300} y1={f.y} y2={f.y} stroke={C.derivative} />
                          <text x={304} y={f.y + 4} fontSize={11} fill={C.derivative}>
                            {f.text}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · varias capas de defensa">Cómo protegerte</PageHeading>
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
                  {["actualizar", "antivirus", "no pulsar enlaces raros"].map((t, k) => (
                    <Card key={t} x={240} y={40 + k * 46} w={300} h={38} label={t} color={C.curve} />
                  ))}
                  {beat >= 1 &&
                    ["contraseña fuerte y dos pasos", "HTTPS antes de dar datos", "copias de seguridad"].map((t, k) => <Card key={t} x={240} y={178 + k * 46} w={300} h={38} label={t} color={C.tangent} />)}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
