export interface Grupo { id: number; nombre: string; zonaCorporal: string }
export interface Paso { orden: number; instruccion: string; respiracion: string; recursoUrl?: string; textoAlternativo?: string }
export interface Alerta { errorComun: string; riesgo: string; correccion: string; fuente: string }
export interface Ejercicio { id: number; grupoId: number; nombre: string; dificultad: 'PRINCIPIANTE' | 'INTERMEDIO' | 'AVANZADO'; guia: { posturaInicial: string; fuente: string; fechaRevision: string; pasos: Paso[] }; alertas: Alerta[] }
