import React, { useState } from 'react';
import {
  DatosFormularioElemento,
  ElementoUI,
  ErrorServidorFormulario,
  EstadoElemento,
} from '../../tipos/ui';
import {
  enviarElementoAServidor,
  ErroresCampoFormulario,
  validarFormularioCliente,
} from '../../utilidades/validacion';
import './FormularioValidado.css';

interface FormularioValidadoProps {
  elementosExistentes: ElementoUI[];
  onCreado: (elemento: ElementoUI) => void;
}

const VALORES_INICIALES: DatosFormularioElemento = {
  nombre: '',
  categoria: '',
  estado: 'activo',
};

// Formulario con validación en cliente, manejo de errores del servidor y bloqueo al enviar.
export const FormularioValidado: React.FC<FormularioValidadoProps> = ({
  elementosExistentes,
  onCreado,
}) => {
  const [datos, setDatos] = useState<DatosFormularioElemento>(VALORES_INICIALES);
  const [erroresCliente, setErroresCliente] = useState<ErroresCampoFormulario>(
    {}
  );
  const [errorServidor, setErrorServidor] =
    useState<ErrorServidorFormulario | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [exito, setExito] = useState<string | null>(null);

  const actualizarCampo = <K extends keyof DatosFormularioElemento>(
    campo: K,
    valor: DatosFormularioElemento[K]
  ) => {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
    setExito(null);

    if (erroresCliente[campo]) {
      setErroresCliente((prev) => {
        const copia = { ...prev };
        delete copia[campo];
        return copia;
      });
    }

    if (errorServidor?.erroresCampo?.[campo]) {
      setErrorServidor((prev) => {
        if (!prev) return null;
        const copia = { ...prev.erroresCampo };
        delete copia[campo];
        return { ...prev, erroresCampo: copia };
      });
    }
  };

  const manejarSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (enviando) return;

    setErrorServidor(null);
    setExito(null);

    const errores = validarFormularioCliente(datos);
    if (Object.keys(errores).length > 0) {
      setErroresCliente(errores);
      return;
    }

    setErroresCliente({});
    setEnviando(true);

    try {
      const respuesta = await enviarElementoAServidor(datos, elementosExistentes);
      if (!respuesta.ok) {
        setErrorServidor(respuesta.error);
        return;
      }

      onCreado(respuesta.elemento);
      setDatos(VALORES_INICIALES);
      setExito(`Elemento "${respuesta.elemento.nombre}" registrado.`);
    } finally {
      setEnviando(false);
    }
  };

  const errorNombre = erroresCliente.nombre || errorServidor?.erroresCampo?.nombre;
  const errorCategoria =
    erroresCliente.categoria || errorServidor?.erroresCampo?.categoria;
  const errorEstado = erroresCliente.estado || errorServidor?.erroresCampo?.estado;

  return (
    <form
      className="formulario-validado"
      onSubmit={manejarSubmit}
      noValidate
      aria-label="Formulario validado"
    >
      <h2 className="formulario-validado__titulo">Registrar elemento</h2>
      <p className="formulario-validado__ayuda">
        Prueba un nombre ya existente (ej. <code>Cabecera responsiva</code>) para
        ver un error de servidor.
      </p>

      {errorServidor?.mensajeGeneral && (
        <div className="formulario-validado__alerta-error" role="alert">
          {errorServidor.mensajeGeneral}
        </div>
      )}

      {exito && (
        <div className="formulario-validado__alerta-exito" role="status">
          {exito}
        </div>
      )}

      <div className="formulario-validado__campo">
        <label htmlFor="nombre-elem" className="formulario-validado__etiqueta">
          Nombre *
        </label>
        <input
          id="nombre-elem"
          type="text"
          disabled={enviando}
          className={`formulario-validado__input ${
            errorNombre ? 'formulario-validado__input--error' : ''
          }`}
          value={datos.nombre}
          onChange={(e) => actualizarCampo('nombre', e.target.value)}
          placeholder="Ej. Filtro por estado"
        />
        {errorNombre && (
          <span className="formulario-validado__error">{errorNombre}</span>
        )}
      </div>

      <div className="formulario-validado__campo">
        <label
          htmlFor="categoria-elem"
          className="formulario-validado__etiqueta"
        >
          Categoría *
        </label>
        <input
          id="categoria-elem"
          type="text"
          disabled={enviando}
          className={`formulario-validado__input ${
            errorCategoria ? 'formulario-validado__input--error' : ''
          }`}
          value={datos.categoria}
          onChange={(e) => actualizarCampo('categoria', e.target.value)}
          placeholder="Ej. Formularios"
        />
        {errorCategoria && (
          <span className="formulario-validado__error">{errorCategoria}</span>
        )}
      </div>

      <div className="formulario-validado__campo">
        <label htmlFor="estado-elem" className="formulario-validado__etiqueta">
          Estado
        </label>
        <select
          id="estado-elem"
          disabled={enviando}
          className={`formulario-validado__input ${
            errorEstado ? 'formulario-validado__input--error' : ''
          }`}
          value={datos.estado}
          onChange={(e) =>
            actualizarCampo('estado', e.target.value as EstadoElemento)
          }
        >
          <option value="activo">Activo</option>
          <option value="pendiente">Pendiente</option>
          <option value="completado">Completado</option>
          <option value="error">Error</option>
        </select>
        {errorEstado && (
          <span className="formulario-validado__error">{errorEstado}</span>
        )}
      </div>

      <button
        type="submit"
        disabled={enviando}
        className="formulario-validado__boton"
      >
        {enviando ? 'Enviando...' : 'Guardar'}
      </button>
    </form>
  );
};