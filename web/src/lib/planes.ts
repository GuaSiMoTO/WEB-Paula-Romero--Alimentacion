/**
 * Forma de los datos de los planes, compartida por los archivos locales y por Sanity.
 * Los tres planes son fijos: la comparativa y el asistente «Encuentra tu plan» dependen de ellos.
 */
export const PLAN_IDS = ['rutina', 'esencial', 'completo'] as const;
export type PlanId = (typeof PLAN_IDS)[number];
export interface Plan {
  id: PlanId;
  nombre: string;
  precio: number;
  lema: string;
  /** Aviso corto bajo el lema (p. ej., que el plan Rutina no es personalizado). */
  nota?: string;
  /** Si se paga cada N semanas en lugar de cada mes (plan Rutina). */
  semanas?: number;
  destacado?: boolean;
}
/** Una fila de la comparativa: «Sí», «No» o un número por plan. */
export type Prestacion = { label: string } & Record<PlanId, string>;
export interface Planes {
  planes: Plan[];
  prestaciones: Prestacion[];
  condiciones: { compromisoMeses: number; deposito: number; texto: string[]; pendiente?: string };
}

/** Valor de una fila de la comparativa para un plan. */
export const valorPrestacion = (f: Prestacion, id: PlanId): string => f[id];
