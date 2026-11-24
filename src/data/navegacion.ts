export type EnlaceNavegacion = { etiqueta: string; href: string };

export function enlacesPrincipales({ nosotros, preguntas }: { nosotros: boolean; preguntas: boolean }): EnlaceNavegacion[] {
  return [
    { etiqueta: 'Presentación', href: '/#presentacion' },
    { etiqueta: 'El Parador', href: '/#el-parador' },
    { etiqueta: 'Propuestas', href: '/#propuestas' },
    ...(nosotros ? [{ etiqueta: 'Nosotros', href: '/#nosotros' }] : []),
    { etiqueta: 'Ubicación', href: '/#ubicacion' },
    ...(preguntas ? [{ etiqueta: 'Preguntas frecuentes', href: '/#preguntas-frecuentes' }] : []),
    { etiqueta: 'Contacto', href: '/#consulta' },
    { etiqueta: 'Galería', href: '/#galeria' },
  ];
}
