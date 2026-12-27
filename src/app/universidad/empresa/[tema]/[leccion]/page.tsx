import Vista from "@/components/lesson/notebook/vistas/uni-emp";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("empresa", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
