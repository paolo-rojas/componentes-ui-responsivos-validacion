import React, { useState } from 'react';
import { ElementoUI } from '../tipos/ui';
import { TablaFiltrable } from '../componentes/TablaFiltrable/TablaFiltrable';
import { FormularioValidado } from '../componentes/FormularioValidado/FormularioValidado';

const ELEMENTOS_INICIALES: ElementoUI[] = [
  {
    id: '1',
    nombre: 'Cabecera responsiva',
    categoria: 'Layout',
    estado: 'activo',
    actualizadoEn: '11/12/2026',
  },
  {
    id: '2',
    nombre: 'Validación de campos',
    categoria: 'Formularios',
    estado: 'pendiente',
    actualizadoEn: '11/12/2026',
  },
  {
    id: '3',
    nombre: 'Tabla de registros',
    categoria: 'Tablas',
    estado: 'completado',
    actualizadoEn: '10/12/2026',
  },
  {
    id: '4',
    nombre: 'Respuesta de API',
    categoria: 'Integración',
    estado: 'error',
    actualizadoEn: '10/12/2026',
  },
];

// Vista comparativa para alternar entre "Antes" y "Después" y capturar evidencias.
export const VistaGestionElementos: React.FC = () => {
  const [vista, setVista] = useState<'despues' | 'antes'>('despues');
  const [elementos, setElementos] = useState<ElementoUI[]>(ELEMENTOS_INICIALES);
  const [textoSimple, setTextoSimple] = useState('');
  const [mensajeSimple, setMensajeSimple] = useState('');

  const agregarElemento = (nuevo: ElementoUI) => {
    setElementos((prev) => [nuevo, ...prev]);
  };

  const enviarSimple = (e: React.FormEvent) => {
    e.preventDefault();
    setMensajeSimple(`Enviado sin validar: "${textoSimple}"`);
    setTextoSimple('');
  };

  return (
    <main
      style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '20px 16px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        boxSizing: 'border-box',
      }}
    >
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '20px',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: '1.3rem', color: '#0f172a' }}>
            Componentes UI Responsivos y Validación
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#475569' }}>
            Modo actual:{' '}
            <strong>
              {vista === 'despues' ? 'Después (Refactorizado)' : 'Antes (Base)'}
            </strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={() => setVista('antes')}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: vista === 'antes' ? '#0f172a' : '#ffffff',
              color: vista === 'antes' ? '#ffffff' : '#0f172a',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Antes
          </button>
          <button
            type="button"
            onClick={() => setVista('despues')}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: '1px solid #1d4ed8',
              backgroundColor: vista === 'despues' ? '#1d4ed8' : '#ffffff',
              color: vista === 'despues' ? '#ffffff' : '#1d4ed8',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Después
          </button>
        </div>
      </header>

      {vista === 'antes' ? (
        <section style={{ display: 'grid', gap: '16px' }}>
          <form
            onSubmit={enviarSimple}
            style={{
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '14px',
              backgroundColor: '#ffffff',
            }}
          >
            <input
              type="text"
              value={textoSimple}
              onChange={(e) => setTextoSimple(e.target.value)}
              placeholder="Campo sin validar"
              style={{ width: '320px', padding: '8px', marginRight: '8px' }}
            />
            <button type="submit" style={{ padding: '8px 12px' }}>
              Enviar
            </button>
            {mensajeSimple && <p style={{ marginTop: '8px' }}>{mensajeSimple}</p>}
          </form>

          <table
            style={{
              width: '760px',
              borderCollapse: 'collapse',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
            }}
          >
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '8px' }}>Nombre</th>
                <th style={{ textAlign: 'left', padding: '8px' }}>Categoría</th>
                <th style={{ textAlign: 'left', padding: '8px' }}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {elementos.map((item) => (
                <tr key={item.id}>
                  <td style={{ padding: '8px', borderTop: '1px solid #e2e8f0' }}>
                    {item.nombre}
                  </td>
                  <td style={{ padding: '8px', borderTop: '1px solid #e2e8f0' }}>
                    {item.categoria}
                  </td>
                  <td style={{ padding: '8px', borderTop: '1px solid #e2e8f0' }}>
                    {item.estado}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '20px',
            alignItems: 'start',
          }}
        >
          <FormularioValidado
            elementosExistentes={elementos}
            onCreado={agregarElemento}
          />
          <TablaFiltrable elementos={elementos} />
        </div>
      )}
    </main>
  );
};