import Vista from "@/components/lesson/notebook/vistas/uni-inf";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("fundamentos-informatica", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
