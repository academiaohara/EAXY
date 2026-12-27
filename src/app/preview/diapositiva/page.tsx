import { SlideCompositionPreview } from "@/components/lesson/slide/SlideCompositionPreview";

export const metadata = { title: "Vista previa de diapositiva compuesta" };

export default function SlideCompositionPreviewPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-8 py-8 xl:px-12">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#8c7552]">Prototipo de maquetación</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#23384a]">Diapositiva por regiones</h1>
        <p className="mt-2 max-w-3xl text-base leading-7 text-[#62706d]">
          Texto apilado, columnas estrecha y ancha, una fórmula a todo el ancho y tres columnas iguales. Por debajo de
          1024 px las columnas se apilan en el mismo orden.
        </p>
      </div>
      <SlideCompositionPreview />
    </main>
  );
}
