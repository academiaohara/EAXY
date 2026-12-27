import { rutaEjercicios } from "@/components/university/rutas/ejercicios";

const ruta = rutaEjercicios("estadistica");

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
