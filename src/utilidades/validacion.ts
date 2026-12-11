import {
  DatosFormularioElemento,
  ElementoUI,
  ErrorServidorFormulario,
} from '../tipos/ui';

export type ErroresCampoFormulario = Partial<
  Record<keyof DatosFormularioElemento, string>
>;

// Reglas de validación ejecutadas en el cliente antes de enviar.
export function validarFormularioCliente(
  valores: DatosFormularioElemento
): ErroresCampoFormulario {
  const errores: ErroresCampoFormulario = {};
  const nombre = valores.nombre.trim();
  const categoria = valores.categoria.trim();

  if (!nombre) {
    errores.nombre = 'El nombre es obligatorio.';
  } else if (nombre.length < 3) {
    errores.nombre = 'Debe tener al menos 3 caracteres.';
  }

  if (!categoria) {
    errores.categoria = 'La categoría es obligatoria.';
  } else if (categoria.length < 2) {
    errores.categoria = 'Debe tener al menos 2 caracteres.';
  }

  return errores;
}

// Simula validación del lado del servidor (ej. nombre duplicado o regla de estado).
export async function enviarElementoAServidor(
  valores: DatosFormularioElemento,
  elementosExistentes: ElementoUI[]
): Promise<
  | { ok: true; elemento: ElementoUI }
  | { ok: false; error: ErrorServidorFormulario }
> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const nombreNormalizado = valores.nombre.trim().toLowerCase();
  const yaExiste = elementosExistentes.some(
    (item) => item.nombre.trim().toLowerCase() === nombreNormalizado
  );

  if (yaExiste) {
    return {
      ok: false,
      error: {
        mensajeGeneral: 'El servidor rechazó el registro por duplicidad.',
        erroresCampo: {
          nombre: 'Ya existe un elemento con ese nombre en el servidor.',
        },
      },
    };
  }

  if (
    nombreNormalizado.includes('bloqueado') &&
    valores.estado === 'completado'
  ) {
    return {
      ok: false,
      error: {
        mensajeGeneral:
          'Regla de servidor: un registro marcado como bloqueado no puede crearse como completado.',
        erroresCampo: {
          estado: 'Elige "pendiente" o "activo".',
        },
      },
    };
  }

  return {
    ok: true,
    elemento: {
      id: `elem-${Date.now()}`,
      nombre: valores.nombre.trim(),
      categoria: valores.categoria.trim(),
      estado: valores.estado,
      actualizadoEn: new Date().toLocaleDateString('es-PE'),
    },
  };
}