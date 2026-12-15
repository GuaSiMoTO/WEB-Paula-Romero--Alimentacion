import { describe, expect, it } from 'vitest';
import { textos } from '../src/i18n/ui';
import { alternativasFijas, claveComun, esDeIdioma, RUTAS } from '../src/i18n/rutas';
import { euros, rellenar } from '../src/i18n/formato';
import { recomendar, mensajeWhatsApp } from '../src/lib/recommend';
import { mensajesDe } from '../src/lib/whatsapp';
import siteEs from '../src/data/site.json';
import siteEn from '../src/data/en/site.json';
import planesEs from '../src/data/planes.json';
import planesEn from '../src/data/en/planes.json';
import faqEs from '../src/data/faq.json';
import faqEn from '../src/data/en/faq.json';

/** Lista de rutas de claves de un objeto («a.b.0.c»), para comparar estructuras. */
function claves(obj: unknown, prefijo = ''): string[] {
  if (Array.isArray(obj)) return obj.flatMap((v, i) => claves(v, `${prefijo}${i}.`)).concat(`${prefijo}#${obj.length}`);
  if (obj && typeof obj === 'object')
    return Object.entries(obj).flatMap(([k, v]) => [`${prefijo}${k}`, ...claves(v, `${prefijo}${k}.`)]);
  return [];
}

describe('traducciones', () => {
  it('el diccionario inglés tiene exactamente las claves del español', () => {
    expect(claves(textos('en')).sort()).toEqual(claves(textos('es')).sort());
  });
  it('site.json, planes.json y faq.json tienen la misma estructura en los dos idiomas', () => {
    expect(claves(siteEn).sort()).toEqual(claves(siteEs).sort());
    expect(claves(planesEn).sort()).toEqual(claves(planesEs).sort());
    expect(claves(faqEn).sort()).toEqual(claves(faqEs).sort());
  });
  it('los planes conservan id y precio en inglés', () => {
    expect(planesEn.planes.map((p) => [p.id, p.precio])).toEqual(planesEs.planes.map((p) => [p.id, p.precio]));
  });
  it('el menú inglés apunta a rutas inglesas', () => {
    for (const item of siteEn.nav) expect(item.href.startsWith('/en/')).toBe(true);
  });
});

describe('rutas', () => {
  it('cada página fija tiene su pareja en el otro idioma', () => {
    for (const r of Object.values(RUTAS)) {
      expect(alternativasFijas(r.es)).toEqual(r);
      expect(alternativasFijas(r.en)).toEqual(r);
    }
    expect(alternativasFijas('/en/about')).toEqual(RUTAS.sobreMi);
    expect(alternativasFijas('/no-existe/')).toBeUndefined();
  });
  it('distingue el idioma de recetas y textos legales por la carpeta', () => {
    expect(esDeIdioma('salmon-papillote', 'es')).toBe(true);
    expect(esDeIdioma('en/salmon-papillote', 'es')).toBe(false);
    expect(esDeIdioma('en/salmon-papillote', 'en')).toBe(true);
    expect(claveComun('en/salmon-papillote')).toBe('salmon-papillote');
  });
});

describe('formato', () => {
  it('euros según el idioma', () => {
    expect(euros(45, 'es')).toBe('45 €');
    expect(euros(45, 'en')).toBe('€45');
  });
  it('rellena marcadores', () => {
    expect(rellenar(textos('en').quiz.pregunta, { n: 2, total: 4 })).toBe('Question 2 of 4');
  });
});

describe('asistente y WhatsApp en inglés', () => {
  it('mismo plan en los dos idiomas, motivos traducidos', () => {
    const r = { personalizado: 'adaptado', revisiones: '1', acompanamiento: 'autonomia' } as const;
    expect(recomendar(r, 'en').plan).toBe(recomendar(r, 'es').plan);
    expect(recomendar(r, 'en').motivos[1]).toMatch(/check-in/);
  });
  it('mensaje de WhatsApp en inglés con el nombre inglés del plan', () => {
    const msg = mensajeWhatsApp({ plan: 'esencial', motivos: [] }, 'entrenamiento', 'en');
    expect(msg).toContain('Essential plan');
    expect(msg).toContain('fit my eating around my training');
    expect(mensajesDe('en').recurso('Guide')).toContain('“Guide”');
  });
});
