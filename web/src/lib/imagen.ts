/** Foto lista para pintar: direcciones del CDN de Sanity y encuadre. */
export interface Imagen {
  src: string;
  srcset: string;
  ancho: number;
  alto: number;
  /** `object-position` que mantiene a la vista el punto que marcó Paula. */
  posicion: string;
  alt?: string;
  altEn?: string;
}

/** Fotos fijas de la web que se cambian desde Sanity (siempre del documento en español). */
export interface FotosWeb {
  inicioAccion?: Imagen;
  inicioCocina?: Imagen;
  /** Retrato de la sección «Sobre mí» del inicio (si falta, se usa `retrato`). */
  retratoInicio?: Imagen;
  /** Retrato de la página «Sobre mí». */
  retrato?: Imagen;
  sobreMiPiscina?: Imagen;
  sobreMiEquipo?: Imagen;
  stenfit?: Imagen;
  moveSpace?: Imagen[];
}
