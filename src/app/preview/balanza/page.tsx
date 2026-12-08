import { Balanza2DPreview } from "@/components/lesson/anim/scenes/Balanza2DPreview";

export const metadata = { title: "Vista previa de balanza 2D" };

export default function Balanza2DPreviewPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-8 py-8 xl:px-12">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#8c7552]">Prototipo interactivo</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#23384a]">La balanza, en 2D</h1>
        <p className="mt-2 max-w-3xl text-base leading-7 text-[#62706d]">
          Las piezas y la inclinación responden al peso de cada plato. Arrastra una pieza al otro lado para moverla, o suéltala fuera de la balanza para quitarla.
        </p>
      </div>
      <Balanza2DPreview />
    </main>
  );
}
