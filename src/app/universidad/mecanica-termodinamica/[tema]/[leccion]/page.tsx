import Vista from "@/components/lesson/notebook/vistas/uni-myt";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("mecanica-termodinamica", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
