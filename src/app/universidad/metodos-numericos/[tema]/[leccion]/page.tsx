import Vista from "@/components/lesson/notebook/vistas/uni-num";
import { rutaLeccion } from "@/components/university/rutas/leccion";

const ruta = rutaLeccion("metodos-numericos", Vista);

export const generateStaticParams = ruta.generateStaticParams;
export const generateMetadata = ruta.generateMetadata;
export default ruta.Page;
