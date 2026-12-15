/**
 * Lógica del asistente «Encuentra tu plan».
 * Reglas: Completo = dos revisiones al mes o seguimiento cercano; Esencial = una
 * revisión al mes o autonomía con un plan personalizado; Rutina = quien busca un
 * menú orientativo, no personalizado, que se renueva cada 6 semanas. Si hay
 * dudas, se ofrece contacto directo.
 * No hace diagnósticos ni pide datos de salud, y no guarda respuestas.
 */
import type { Idioma } from '../i18n/rutas';
import type { PlanId } from './planes';

export type Objetivo = 'habitos' | 'organizar' | 'composicion' | 'entrenamiento';
export type Personalizado = 'orientativo' | 'adaptado' | 'nose';
export type Revisiones = '1' | '2' | 'nose';
export type Acompanamiento = 'autonomia' | 'cercano' | 'nose';

export interface Respuestas {
  objetivo?: Objetivo;
  personalizado?: Personalizado;
  revisiones?: Revisiones;
  acompanamiento?: Acompanamiento;
}

export type PlanRecomendado = PlanId | 'indeciso';

export interface Resultado {
  plan: PlanRecomendado;
  motivos: string[];
}

const TEXTOS = {
  es: {
    objetivo: {
      habitos: 'mejorar mis hábitos',
      organizar: 'organizar mi alimentación',
      composicion: 'trabajar mi composición corporal',
      entrenamiento: 'adaptar mi alimentación a mi entrenamiento',
    },
    dosRevisiones: 'Quieres dos revisiones al mes para ajustar tu plan con más frecuencia.',
    cercano: 'Prefieres un seguimiento más cercano.',
    unaRevision: 'Con una revisión al mes tienes el seguimiento que buscas.',
    autonomia: 'Te organizas bien con una guía clara y avanzas con autonomía.',
    adaptado: 'Buscas un plan adaptado a tu vida.',
    orientativo: 'Buscas un menú orientativo para empezar, sin plan personalizado; se renueva cada 6 semanas.',
    indeciso: 'Más de un plan puede encajar contigo. Lo mejor es que lo hablemos y te ayudo a elegir.',
    planes: { rutina: 'Rutina', esencial: 'Esencial', completo: 'Completo' },
    miObjetivo: (o: string) => ` Mi objetivo es ${o}.`,
    waIndeciso: (obj: string) =>
      `Hola Paula, he hecho el test de la web y tengo dudas sobre qué plan elegir.${obj} ¿Me ayudas?`,
    waPlan: (nombre: string, obj: string) =>
      `Hola Paula, he hecho el test de la web y me recomienda el plan ${nombre}.${obj} Me gustaría solicitar plaza.`,
  },
  en: {
    objetivo: {
      habitos: 'improve my habits',
      organizar: 'organise my eating',
      composicion: 'work on my body composition',
      entrenamiento: 'fit my eating around my training',
    },
    dosRevisiones: 'You want two check-ins a month to adjust your plan more often.',
    cercano: 'You prefer closer follow-up.',
    unaRevision: 'One check-in a month gives you the follow-up you’re looking for.',
    autonomia: 'You do well with clear guidance and make progress independently.',
    adaptado: 'You want a plan tailored to your life.',
    orientativo: 'You want a guideline menu to get started, without a personalised plan; it is renewed every 6 weeks.',
    indeciso: 'More than one plan could suit you. It’s best if we talk it through and I’ll help you choose.',
    planes: { rutina: 'Routine', esencial: 'Essential', completo: 'Complete' },
    miObjetivo: (o: string) => ` My goal is to ${o}.`,
    waIndeciso: (obj: string) =>
      `Hi Paula, I’ve taken the quiz on your website and I’m not sure which plan to choose.${obj} Could you help me?`,
    waPlan: (nombre: string, obj: string) =>
      `Hi Paula, I’ve taken the quiz on your website and it recommends the ${nombre} plan.${obj} I’d like to request a place.`,
  },
};

/** Etiquetas de los objetivos en español (compatibilidad). */
export const OBJETIVO_LABEL: Record<Objetivo, string> = TEXTOS.es.objetivo;

export function recomendar(r: Respuestas, idioma: Idioma = 'es'): Resultado {
  const t = TEXTOS[idioma];
  const completo: string[] = [];
  if (r.revisiones === '2') completo.push(t.dosRevisiones);
  if (r.acompanamiento === 'cercano') completo.push(t.cercano);
  if (completo.length > 0) return { plan: 'completo', motivos: completo };

  // El plan Rutina se revisa cada 6 semanas: quien pide una revisión al mes va al Esencial.
  const orientativo = r.personalizado === 'orientativo';
  const esencial: string[] = [];
  if (r.revisiones === '1') esencial.push(t.unaRevision);
  if (r.acompanamiento === 'autonomia' && !orientativo) esencial.push(t.autonomia);
  if (esencial.length > 0) {
    if (r.personalizado === 'adaptado') esencial.unshift(t.adaptado);
    return { plan: 'esencial', motivos: esencial };
  }

  if (orientativo) {
    const rutina = [t.orientativo];
    if (r.acompanamiento === 'autonomia') rutina.push(t.autonomia);
    return { plan: 'rutina', motivos: rutina };
  }

  return { plan: 'indeciso', motivos: [t.indeciso] };
}

export function mensajeWhatsApp(res: Resultado, objetivo?: Objetivo, idioma: Idioma = 'es'): string {
  const t = TEXTOS[idioma];
  const obj = objetivo ? t.miObjetivo(t.objetivo[objetivo]) : '';
  if (res.plan === 'indeciso') return t.waIndeciso(obj);
  return t.waPlan(t.planes[res.plan], obj);
}
