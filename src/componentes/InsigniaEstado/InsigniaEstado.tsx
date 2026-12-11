import React from 'react';
import { EstadoElemento } from '../../tipos/ui';
import './InsigniaEstado.css';

interface InsigniaEstadoProps {
  estado: EstadoElemento;
}

const TEXTOS_ESTADO: Record<EstadoElemento, string> = {
  activo: 'Activo',
  pendiente: 'Pendiente',
  completado: 'Completado',
  error: 'Error',
};

// Componente reutilizable para mostrar el estado de un elemento.
export const InsigniaEstado: React.FC<InsigniaEstadoProps> = ({ estado }) => {
  return (
    <span className={`insignia-estado insignia-estado--${estado}`}>
      <span className="insignia-estado__punto" aria-hidden="true" />
      <span>{TEXTOS_ESTADO[estado]}</span>
    </span>
  );
};