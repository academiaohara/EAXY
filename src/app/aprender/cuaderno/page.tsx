import Link from "next/link";
import type { Metadata } from "next";
import { NOTEBOOK_TOPICS } from "@/components/lesson/notebook/catalog";

export const metadata: Metadata = {
  title: "Cuaderno matemático, lecciones piloto",
};

export default function NotebookIndex() {
  return (
    <div className="nb-index">
      <Link className="nb-index-back" href="/aprender">
        Volver a Aprender
      </Link>
      <div className="nb-index-inner">
        <header className="nb-index-header">
          <p className="nb-index-kicker">
            Cuaderno matemático / Cuatro lecciones piloto
          </p>
          <h1>
            Las matemáticas,
            <br />
            en tus manos.
          </h1>
          <p>
            Unas hojas para pensar, dibujar y descubrir. Mueve un punto, cambia
            un número o transforma una figura: las ideas y las operaciones se
            mueven contigo.
          </p>
        </header>
        <div className="nb-index-list">
          {NOTEBOOK_TOPICS.map((topic, index) => (
            <Link
              className="nb-index-entry"
              href={`/aprender/cuaderno/${topic.id}`}
              key={topic.id}
            >
              <span className="nb-index-number" aria-hidden>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <small>
                  {topic.focus} / {topic.level}
                </small>
                <h2>{topic.title}</h2>
              </div>
              <p>{topic.description}</p>
              <span className="nb-index-open">Abrir</span>
            </Link>
          ))}
        </div>
        <p className="nb-index-note">
          Tu hoja y tus construcciones se guardan en este navegador. Puedes
          pasar las hojas con las flechas del teclado; al seleccionar un punto,
          las flechas lo mueven.
        </p>
      </div>
    </div>
  );
}
