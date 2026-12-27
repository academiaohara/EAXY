/**
 * Banco de apuntes de la EPI Gijón: carpetas compartidas (OneDrive o Google Drive)
 * donde los alumnos descargan y suben apuntes, y el servidor de Discord de cada grado.
 * Procede del antiguo blog «Banco de Apuntes Ingeniería» (bancodeapuntesepigijon.blogspot.com).
 * Es gratis y no requiere cuenta en illi.
 */

export type ApuntesDegree = {
  slug: string;
  title: string;
  kind: "grado" | "master";
  /** Ficha oficial del título en la web de la Universidad de Oviedo. */
  officialUrl: string;
  downloadUrl: string;
  uploadUrl: string;
  discordUrl: string;
};

export const APUNTES_DEGREES: readonly ApuntesDegree[] = [
  {
    slug: "mecanica",
    title: "Ingeniería Mecánica",
    kind: "grado",
    officialUrl: "https://www.uniovi.es/estudia/grados/ingenieria/mecanica",
    downloadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EnpULO1LUXZBg8R9bzD8iwIB_bYMZJIb2DCWDVXdyjAwew?e=HRfDXh",
    uploadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EjVZ2R3-GFlEuvLj5f3_R74BVDnEqNfZJW05-TLFDmft8g?e=XAM1tU",
    discordUrl: "https://discord.gg/697SmmafuK",
  },
  {
    slug: "tecnologias-industriales",
    title: "Tecnologías Industriales",
    kind: "grado",
    officialUrl: "https://www.uniovi.es/estudia/grados/ingenieria/tecnologiasindustriales",
    downloadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EixFBgRAnJtCkFafmuWRKkYBsXhgg5LL60ijwEUf5Zx4QQ?e=WcfAvm",
    uploadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EgRMlfy8HkBGv72_u3DsLQoBwOY9V0XvfB3jcLNgdy2SYA?e=6fdkqz",
    discordUrl: "https://discord.gg/89gh7KVGPs",
  },
  {
    slug: "master-industrial",
    title: "Máster en Ingeniería Industrial",
    kind: "master",
    officialUrl: "https://www.uniovi.es/estudia/masteres/ingenieriayarquitectura/industrial",
    downloadUrl: "https://drive.google.com/drive/folders/1g8uKJGsOK2qEoGaRc5tbgVzaznHIHa54?usp=share_link",
    uploadUrl: "https://drive.google.com/drive/folders/1EEvQnQOF0fawA5p1OkJzcdr0QZi9pNeZ?usp=share_link",
    discordUrl: "https://discord.gg/89gh7KVGPs",
  },
  {
    slug: "electronica",
    title: "Electrónica Industrial y Automática",
    kind: "grado",
    officialUrl: "https://www.uniovi.es/estudia/grados/ingenieria/electronicaindustrial",
    downloadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EtugPyxFdjJMi7vfC_JtxVcBRHGLgg_nJ2alHayxORDD6Q?e=AqL939",
    uploadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EtKI-nTlm1NCqV4-aWwSSIkBb3J-1VUMl0mdFjqgs9Te5A?e=CIDh0x",
    discordUrl: "https://discord.gg/7zQVdyDM",
  },
  {
    slug: "electrica",
    title: "Ingeniería Eléctrica",
    kind: "grado",
    officialUrl: "https://www.uniovi.es/estudia/grados/ingenieria/electrica",
    downloadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EpwbHHUUQxtIiFDbbIobc3YBXmsop6iK3LT-QmRCoW3YeA?e=ngMTsh",
    uploadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/Etj6zX6_d0BGjEw0IDG3pqQBXBgva3QZUSHEoUvoBmri4g?e=83fziy",
    discordUrl: "https://discord.gg/aYycs3mcxG",
  },
  {
    slug: "quimica",
    title: "Química Industrial",
    kind: "grado",
    officialUrl: "https://www.uniovi.es/estudia/grados/ingenieria/quimicaindustrial",
    downloadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/Ek7vlmDT_CJCpOwaS4tcTY0BpoRhagsQmn5nnO6tzxOZCg?e=QS3HeB",
    uploadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/Em8GSiBMyuNAvC5grHYXEdcB0tPlEvqJpn_ptTEHOKzwJQ?e=IspH63",
    discordUrl: "https://discord.gg/8FKZQjC7GG",
  },
  {
    slug: "datos",
    title: "Ingeniería y Ciencia de Datos",
    kind: "grado",
    officialUrl: "https://www.uniovi.es/estudia/grados/ingenieria/datos",
    downloadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/Et2_KW1fDAhJhi4N_UChA0ABYoTvOs_ZLij0wiH-jpUToQ?e=WPnAl3",
    uploadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EgDHapCb5adIjAllyHrx8rkBqiqd8LKDPhXueau5V9w8_A?e=NGDgXw",
    discordUrl: "https://discord.gg/Ntszr6xpY5",
  },
  {
    slug: "organizacion",
    title: "Organización Industrial",
    kind: "grado",
    officialUrl: "https://www.uniovi.es/estudia/grados/ingenieria/organizacionindustrial",
    downloadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EoK9jgVTUH5BuB5tdgeAfuUBqYRLo4Xp1U-jkj5trTZnAQ?e=f8rJgs",
    uploadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EogqPQDdqvlCnYsQtGDG-QwBaw3jIsbHGEedIwiQmleIOw?e=qi4CXE",
    discordUrl: "https://discord.gg/T8UVMZfcwS",
  },
  {
    slug: "informatica",
    title: "Informática en Tecnologías de la Información",
    kind: "grado",
    officialUrl: "https://www.uniovi.es/estudia/grados/ingenieria/tecnologiasinformacion",
    downloadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EgiCOMfT5qNOsg4D9-44V5QB8A4ISaL-KJoT2ksW20g-fA?e=dIj0fK",
    uploadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/Eu44EVDvqzpNkMvLBOUrjSQBbfZwBEU6h_flgStFildZRA?e=XfdicH",
    discordUrl: "https://discord.gg/UKWNPp6E2x",
  },
  {
    slug: "telecomunicaciones",
    title: "Telecomunicaciones",
    kind: "grado",
    officialUrl: "https://www.uniovi.es/estudia/grados/ingenieria/telecomunicacion",
    downloadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/EsKrvp0Fz0RChBlJJ8dSDrgB6LPXQWNbG0-E3hiMyvTd0w?e=XTyEiJ",
    uploadUrl:
      "https://unioviedo-my.sharepoint.com/:f:/g/personal/comunicacion_cest_uniovi_es/ErADjF4WYmJLiTFvWIGrSMMBVPLzMs6ztdLHZ9ApC9mqjg?e=XCFYq7",
    discordUrl: "https://discord.gg/tX2AWHsJss",
  },
];

export const APUNTES_COMMUNITY = {
  discordUrl: "https://discord.gg/W4jXb5HqR5",
} as const;

/** Proyecto hermano para aprender inglés. */
export const SUNE_ENGLISH_URL = "https://www.suneenglish.com/";
