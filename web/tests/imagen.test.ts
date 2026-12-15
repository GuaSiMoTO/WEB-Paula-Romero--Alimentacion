import { beforeAll, describe, expect, it } from 'vitest';

let aImagen: typeof import('../src/sanity/imagen').aImagen;
let prepararImagenes: typeof import('../src/sanity/imagen').prepararImagenes;

beforeAll(async () => {
  process.env.SANITY_PROJECT_ID = 'abc123';
  process.env.SANITY_DATASET = 'production';
  ({ aImagen, prepararImagenes } = await import('../src/sanity/imagen'));
});

const foto = (extra: Record<string, unknown> = {}) => ({
  _type: 'foto',
  asset: { _ref: 'image-Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000-jpg', _type: 'reference' },
  ...extra,
});

describe('fotos de Sanity', () => {
  it('construye la dirección del CDN con tamaños y formato automático', () => {
    const img = aImagen(foto({ alt: 'Paula en la piscina' }))!;
    expect(img.src).toBe('https://cdn.sanity.io/images/abc123/production/Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000.jpg?w=1200&auto=format&q=80');
    expect(img.srcset.split(', ').map((s) => s.split(' ')[1])).toEqual(['480w', '800w', '1200w', '1600w']);
    expect([img.ancho, img.alto, img.posicion, img.alt]).toEqual([2000, 3000, '50% 50%', 'Paula en la piscina']);
  });

  it('aplica el recorte y coloca el punto importante dentro de lo recortado', () => {
    const img = aImagen(foto({ crop: { top: 0.1, bottom: 0.4, left: 0, right: 0.5 }, hotspot: { x: 0.25, y: 0.4 } }))!;
    expect(img.src).toContain('rect=0%2C300%2C1000%2C1500');
    expect([img.ancho, img.alto]).toEqual([1000, 1500]);
    expect(img.posicion).toBe('50.0% 60.0%');
    expect(img.srcset).toContain('1000w');
    expect(img.srcset).not.toContain('1200w');
  });

  it('sustituye las fotos dentro de un documento sin tocar lo demás', () => {
    const doc = prepararImagenes({ titulo: 'Inicio', fotoPiscina: foto(), galeria: [foto(), foto()] });
    expect(doc.titulo).toBe('Inicio');
    expect((doc.fotoPiscina as any).src).toContain('cdn.sanity.io');
    expect((doc.galeria as any[]).length).toBe(2);
  });
});
