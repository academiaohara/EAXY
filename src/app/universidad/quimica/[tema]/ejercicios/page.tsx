import { rutaEjercicios } from "@/components/university/rutas/ejercicios";

const ruta = rutaEjercicios("quimica");

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
