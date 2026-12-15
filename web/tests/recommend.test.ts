import { describe, expect, it } from 'vitest';
import { recomendar, mensajeWhatsApp, type Respuestas } from '../src/lib/recommend';
import { buildWaLink, mensajes } from '../src/lib/whatsapp';

const pers = ['orientativo', 'adaptado', 'nose'] as const;
const revs = ['1', '2', 'nose'] as const;
const acomp = ['autonomia', 'cercano', 'nose'] as const;

describe('recomendar', () => {
  it('Completo si quiere dos revisiones', () => {
    expect(recomendar({ personalizado: 'adaptado', revisiones: '2', acompanamiento: 'autonomia' }).plan).toBe('completo');
  });
  it('Completo si prefiere seguimiento cercano, aunque buscara algo orientativo', () => {
    expect(recomendar({ personalizado: 'orientativo', revisiones: 'nose', acompanamiento: 'cercano' }).plan).toBe('completo');
  });
  it('Esencial con plan adaptado, una revisión y autonomía', () => {
    const r = recomendar({ personalizado: 'adaptado', revisiones: '1', acompanamiento: 'autonomia' });
    expect(r.plan).toBe('esencial');
    expect(r.motivos.length).toBe(3);
  });
  it('Esencial si pide una revisión al mes aunque buscara algo orientativo (Rutina no tiene revisiones)', () => {
    expect(recomendar({ personalizado: 'orientativo', revisiones: '1', acompanamiento: 'nose' }).plan).toBe('esencial');
  });
  it('Rutina si busca un menú orientativo y no pide revisiones', () => {
    const r = recomendar({ personalizado: 'orientativo', revisiones: 'nose', acompanamiento: 'autonomia' });
    expect(r.plan).toBe('rutina');
    expect(r.motivos.length).toBe(2);
  });
  it('Indeciso si no hay preferencias claras', () => {
    expect(recomendar({ personalizado: 'nose', revisiones: 'nose', acompanamiento: 'nose' }).plan).toBe('indeciso');
    expect(recomendar({ personalizado: 'adaptado', revisiones: 'nose', acompanamiento: 'nose' }).plan).toBe('indeciso');
  });

  it('cubre las 27 combinaciones de forma coherente con las reglas', () => {
    for (const personalizado of pers) for (const revisiones of revs) for (const acompanamiento of acomp) {
      const resp: Respuestas = { personalizado, revisiones, acompanamiento };
      const { plan, motivos } = recomendar(resp);
      const orientativo = personalizado === 'orientativo';
      const quiereCompleto = revisiones === '2' || acompanamiento === 'cercano';
      const quiereEsencial = revisiones === '1' || (acompanamiento === 'autonomia' && !orientativo);
      const esperado = quiereCompleto ? 'completo' : quiereEsencial ? 'esencial' : orientativo ? 'rutina' : 'indeciso';
      expect(plan, JSON.stringify(resp)).toBe(esperado);
      expect(motivos.length).toBeGreaterThan(0);
    }
  });
});

describe('mensajes de WhatsApp', () => {
  it('incluye plan y objetivo', () => {
    const msg = mensajeWhatsApp({ plan: 'completo', motivos: [] }, 'habitos');
    expect(msg).toContain('plan Completo');
    expect(msg).toContain('mejorar mis hábitos');
  });
  it('mensaje de dudas cuando está indeciso', () => {
    expect(mensajeWhatsApp({ plan: 'indeciso', motivos: [] })).toContain('dudas');
  });
  it('codifica correctamente el enlace wa.me', () => {
    const url = buildWaLink('+34 600 00 00 00', mensajes.recurso('Guía «batch» & más'));
    expect(url.startsWith('https://wa.me/34600000000?text=')).toBe(true);
    const texto = decodeURIComponent(url.split('?text=')[1]);
    expect(texto).toBe('Hola Paula, me interesa el recurso «Guía «batch» & más». ¿Cómo puedo conseguirlo?');
    expect(url).not.toMatch(/\s/);
  });
  it('sin texto devuelve el enlace base', () => {
    expect(buildWaLink('34600000000')).toBe('https://wa.me/34600000000');
  });
});
