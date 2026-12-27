import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      // «Repasar» se retiró: los enlaces antiguos llevan a «Mi curso».
      { source: "/repasar/:path*", destination: "/aprender", permanent: false },
      // La vista «Por contenido» se sustituyó por el buscador (Ctrl+K): los enlaces antiguos llevan a la materia.
      {
        source: "/aprender/materia/:subject/contenido/:path*",
        destination: "/aprender/materia/:subject",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
