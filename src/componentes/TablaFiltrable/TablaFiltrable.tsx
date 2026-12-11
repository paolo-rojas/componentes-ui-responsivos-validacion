import React, { useMemo, useState } from 'react';
import { ElementoUI, EstadoElemento } from '../../tipos/ui';
import { InsigniaEstado } from '../InsigniaEstado/InsigniaEstado';
import './TablaFiltrable.css';

interface TablaFiltrableProps {
  elementos: ElementoUI[];
}

// Tabla con búsqueda por texto, filtro por estado y desplazamiento horizontal controlado.
export const TablaFiltrable: React.FC<TablaFiltrableProps> = ({ elementos }) => {
  const [textoFiltro, setTextoFiltro] = useState('');
  const [estadoFiltro, setEstadoFiltro] = useState<'todos' | EstadoElemento>(
    'todos'
  );

  const filasFiltradas = useMemo(() => {
    const consulta = textoFiltro.trim().toLowerCase();
    return elementos.filter((item) => {
      const cumpleEstado =
        estadoFiltro === 'todos' || item.estado === estadoFiltro;
      const cumpleTexto =
        !consulta ||
        item.nombre.toLowerCase().includes(consulta) ||
        item.categoria.toLowerCase().includes(consulta);
      return cumpleEstado && cumpleTexto;
    });
  }, [elementos, textoFiltro, estadoFiltro]);

  const limpiarFiltros = () => {
    setTextoFiltro('');
    setEstadoFiltro('todos');
  };

  return (
    <section className="tabla-filtrable" aria-label="Tabla filtrable">
      <div className="tabla-filtrable__controles">
        <div className="tabla-filtrable__campo">
          <label htmlFor="filtro-texto" className="tabla-filtrable__etiqueta">
            Buscar (nombre o categoría)
          </label>
          <input
            id="filtro-texto"
            type="text"
            className="tabla-filtrable__input"
            value={textoFiltro}
            onChange={(e) => setTextoFiltro(e.target.value)}
            placeholder="Ej. Layout, Validación..."
          />
        </div>

        <div className="tabla-filtrable__campo tabla-filtrable__campo--corto">
          <label htmlFor="filtro-estado" className="tabla-filtrable__etiqueta">
            Estado
          </label>
          <select
            id="filtro-estado"
            className="tabla-filtrable__select"
            value={estadoFiltro}
            onChange={(e) =>
              setEstadoFiltro(e.target.value as 'todos' | EstadoElemento)
            }
          >
            <option value="todos">Todos</option>
            <option value="activo">Activo</option>
            <option value="pendiente">Pendiente</option>
            <option value="completado">Completado</option>
            <option value="error">Error</option>
          </select>
        </div>

        {(textoFiltro || estadoFiltro !== 'todos') && (
          <button
            type="button"
            className="tabla-filtrable__boton-limpiar"
            onClick={limpiarFiltros}
          >
            Limpiar
          </button>
        )}
      </div>

      {filasFiltradas.length === 0 ? (
        <div className="tabla-filtrable__vacio">
          <p>No hay resultados para el filtro seleccionado.</p>
          <button
            type="button"
            className="tabla-filtrable__boton-limpiar"
            onClick={limpiarFiltros}
          >
            Ver todos
          </button>
        </div>
      ) : (
        <div className="tabla-filtrable__scroll">
          <table className="tabla-filtrable__tabla">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Estado</th>
                <th>Actualizado</th>
              </tr>
            </thead>
            <tbody>
              {filasFiltradas.map((fila) => (
                <tr key={fila.id}>
                  <td className="tabla-filtrable__destacado">{fila.nombre}</td>
                  <td>{fila.categoria}</td>
                  <td>
                    <InsigniaEstado estado={fila.estado} />
                  </td>
                  <td>{fila.actualizadoEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};