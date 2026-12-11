# Informe del Entregable: Componentes UI Responsivos y Validación de Formularios

## 1. Resumen ejecutivo
Este entregable documenta el desarrollo y la refactorización de componentes de interfaz reutilizables en **React** con **TypeScript** y **Vite** (`InsigniaEstado`, `TablaFiltrable`, `FormularioValidado` y `VistaGestionElementos`). El propósito principal fue corregir problemas de adaptación visual, validación y usabilidad tanto en escritorio como en móvil sin desbordamientos horizontales, integrando además una vista comparativa **Antes** y **Después** para contrastar el estado inicial frente a la solución final.

## 2. Diagnóstico del estado inicial ("Antes")
Al evaluar el escenario base en la vista comparativa se observaron las siguientes limitaciones:
* **Falta de responsividad y desbordamiento:** tablas con ancho fijo y controles sin restricción de ajuste que generan desplazamiento horizontal o saturación en pantallas estrechas.
* **Sin filtrado ni jerarquía visual de estados:** los registros se listan sin búsqueda por texto ni filtro por estado, y los estados aparecen en texto plano sin distinción visual clara.
* **Validación insuficiente en formularios:** el formulario base permite enviar sin validar campos obligatorios ni longitudes mínimas, sin bloquear envíos duplicados mientras se procesa ni mostrar mensajes estructurados cuando el servidor rechaza la operación.

## 3. Solución implementada ("Después")
La refactorización organizó la lógica y los estilos en componentes modulares y reutilizables:
* **`InsigniaEstado`**: presenta estados (`activo`, `pendiente`, `completado`, `error`) con estilos visuales diferenciados y prevención de desbordes en espacios reducidos.
* **`TablaFiltrable`**: incorpora búsqueda por nombre o categoría, filtro por estado, opción para limpiar o restablecer filtros, mensaje de estado vacío y contenedor con desplazamiento horizontal controlado (`overflow-x: auto`) en pantallas angostas.
* **`FormularioValidado` y `validacion.ts`**: valida en cliente antes de enviar, limpia errores al modificar cada campo, bloquea envíos repetidos mientras está en curso (`enviando`) y muestra errores generales o por campo devueltos por el servidor.
* **`VistaGestionElementos` y `ui.ts`**: centraliza las interfaces y tipos de datos, conectando el formulario, la tabla y el selector entre las vistas **Antes** y **Después**.

## 4. Guía de instalación y ejecución

### Requisitos previos
* **Node.js** y **npm** instalados en el equipo.
* **Git** configurado para clonar y gestionar el repositorio.

## Instalación

### 1. Clonar el repositorio

Clona el repositorio y accede al directorio del proyecto:

```bash
git clone https://github.com/paolo-rojas/componentes-ui-responsivos-validacion.git

cd componentes-ui-responsivos-validacion
```

### 2. Verificación de compilación

Ejecuta los siguientes comandos para verificar los tipos de TypeScript y comprobar que el proyecto compile correctamente:

```bash
npx tsc --noEmit
npx vite build
```

### 3. Ejecución en desarrollo

Inicia el servidor de desarrollo de Vite con el siguiente comando:
```bash
npx vite
```

