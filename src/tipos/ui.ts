// Estados soportados por las insignias y los elementos de la tabla.
export type EstadoElemento = 'activo' | 'pendiente' | 'completado' | 'error';

// Estructura de cada fila del listado.
export interface ElementoUI {
  id: string;
  nombre: string;
  categoria: string;
  estado: EstadoElemento;
  actualizadoEn: string;
}

// Datos del formulario con validación en cliente y servidor.
export interface DatosFormularioElemento {
  nombre: string;
  categoria: string;
  estado: EstadoElemento;
}

// Errores devueltos por el servidor (generales o por campo).
export interface ErrorServidorFormulario {
  mensajeGeneral?: string;
  erroresCampo?: Partial<Record<keyof DatosFormularioElemento, string>>;
}