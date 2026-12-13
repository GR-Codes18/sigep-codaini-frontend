# Especificación visual — SIGEP CODAINI (v0.2)

> Estado: **paleta A cerrada** (tema claro y oscuro validados con Google Stitch). Esta es la fuente única de estilos para el desarrollo. La Paleta B (barra lateral azul profundo) se descartó.

## 1. Principios

- Interfaz **sobria, clara y densa en información**: es una herramienta de trabajo, no una landing.
- Jerarquía por **tamaño, peso, espacio y capas de tono**, no por efectos.
- Un solo color de acción (verde esmeralda). El resto es neutro; los colores de estado se usan **solo** para estados.
- **Prohibido:** neón/cian brillante, degradados, brillos o "glow", glassmorphism, sombras fuertes, emojis como iconos, textos de relleno (lorem ipsum), negro puro `#000000`.
- Todo componente debe funcionar en **tema claro y oscuro** usando únicamente los tokens de abajo (nunca colores escritos a mano en los componentes).

## 2. Colores base

Tres capas de tono: **fondo** (la más oscura en tema oscuro), **superficie** (sidebar, barra superior, tarjetas, tablas) y **superficie 2** (hover, cabecera de tablas, campos).

| Token | Tema claro | Tema oscuro |
|---|---|---|
| `--bg` (fondo de la app) | `#F7F9FC` | `#0B1016` |
| `--surface` (sidebar, barra superior, tarjetas, tablas) | `#FFFFFF` | `#1A222D` |
| `--surface-2` (hover, cabecera de tabla, rellenos de campos) | `#F0F3F8` | `#232D3B` |
| `--border` | `#E1E6EF` | `#425064` |
| `--input` (borde de los campos de formulario) | `#E1E6EF` | `#62728A` |
| `--text` | `#0A192F` | `#E6E9EF` |
| `--text-2` (secundario) | `#5B6785` | `#9BA3B2` |
| `--primary` (botón principal) | `#58C481` | `#58C481` |
| `--primary-hover` | `#4AB574` | `#6BD093` |
| `--on-primary` (texto sobre botón) | `#0A192F` | `#0F141B` |
| `--link` (texto/enlaces verdes) | `#137A4A` | `#7FD9A3` |
| `--active-bg` (ítem activo del menú) | `#58C481` al 14 % | `#58C481` al 14 % |
| `--active-text` | `#137A4A` | `#7FD9A3` |
| `--focus` | `#137A4A` | `#58C481` |
| `--danger` | `#D64545` | `#D64545` |

Notas:
- En el tema oscuro, `--bg`, `--surface`, `--surface-2` y `--border` se ajustaron para separar mejor las capas y los bordes (Fase 8, módulo 8.1): el borde contra el fondo da 2,33:1 y contra la superficie 1,96:1. `--input` es el borde de los campos de formulario: llega a 3:1 contra la superficie (3,28:1, WCAG 1.4.11) y en el tema claro vale lo mismo que `--border`.
- `#58C481` **no** se usa como color de texto sobre fondo claro; para eso existe `--link`.
- El gris pizarra `#8892B0` se usa solo en iconos y detalles, no en texto pequeño.
- Verificar contraste (mínimo 4,5:1 en texto) antes de dar por final.

## 3. Colores de estado

Cada estado se muestra como **badge**: fondo suave + texto oscuro (tema claro) o texto claro sobre el color base al ~16 % de opacidad (tema oscuro). El color base se usa para el borde superior de la columna Kanban y el punto del badge.

### Tareas (Kanban)

| Estado | Base | Badge claro (fondo / texto) | Texto en tema oscuro |
|---|---|---|---|
| Disponible | `#8892B0` | `#EEF1F7` / `#4A5578` | `#B4BDD6` |
| En progreso | `#3B7DDD` | `#E8F0FD` / `#1B4FA8` | `#8DB4F5` |
| Esperando supervisión | `#F2B01E` | `#FFF4D6` / `#8A5A00` | `#F5C85C` |
| Terminada | `#58C481` | `#E4F6EC` / `#137A4A` | `#7FD9A3` |
| Devuelta con observaciones (marca sobre una tarea "En progreso") | `#D64545` | `#FDE8E8` / `#A12626` | `#F59A9A` |

### Postulaciones

| Estado | Color |
|---|---|
| Pendiente | Azul (como "En progreso") |
| Requiere revisión manual | Ámbar (como "Esperando supervisión") |
| Aprobada | Verde (como "Terminada") |
| Rechazada | Rojo |

- El texto rojo usa --danger-text (#A12626 claro / #F59A9A oscuro). --danger (#D64545) se reserva solo para fondos, bordes e íconos

### Proyectos

| Estado | Color |
|---|---|
| Activo | Verde |
| En pausa | Ámbar |
| Finalizado | Gris pizarra |

### Uso del rojo (`--danger`)

No existe un "estado de error" en las tareas. El rojo se reserva para:
1. Acciones destructivas o de rechazo (Rechazar postulación, Eliminar).
2. Errores de formulario y fallos de una acción.
3. Alertas de atraso (fecha límite vencida, proyecto con posible atraso).
4. La marca "Devuelta con observaciones" del Kanban.

## 4. Tipografía

- **Títulos y marca:** Montserrat SemiBold / Bold.
- **Cuerpo, tablas, formularios, botones:** Inter 400 / 500 / 600, con números tabulares en tablas. Las fechas van en Inter, no en monoespaciada.
- Escala: título de página (H1) 20 px SemiBold · título de sección dentro de una tarjeta o panel (H2) 16 px SemiBold · H3 16 px · cuerpo 14 px · tablas 13 px · texto auxiliar y subtítulo de página 12 px. Los títulos usan Montserrat y el resto Inter. Esta escala compacta se fijó en la Fase 8 (módulo 8.3) para que cada pantalla muestre más información sin desplazarse.
- No usar Montserrat Light ni tamaños menores a 12 px.

## 5. Forma y espaciado

- Espaciado en múltiplos de 4 px.
- Radio: 6 px en botones, inputs y ítem activo del menú; 10 px en tarjetas y modales.
- Bordes de 1 px (`--border`) en lugar de sombras. Como máximo una sombra muy suave en menús desplegables y modales.
- Iconos: Lucide, trazo de 1,5 px, tamaño 16–20 px.
- Tablas compactas: filas de unos 36 px con una línea de texto y 48 px con dos; cabecera de 36 px en `--surface-2`; celdas con 12 px de relleno lateral y 8 px vertical; texto de 13 px con números tabulares.
- Densidad (Fase 8, módulo 8.3): 12 px entre los bloques de una pantalla; tarjetas y paneles con 12 px de relleno (16 px en las tarjetas de métricas y en los diálogos de formulario); campos y botones de 36 px de alto en móvil y 32 px en escritorio.
- Los datos de tipo clave/valor de los detalles se muestran en 3 columnas en escritorio, 2 en tablet y 1 en móvil.
- Foco visible en todos los elementos interactivos.

## 6. Estructura de la interfaz (validada)

- **Sidebar** en `--surface`, borde derecho de 1 px. Dashboard arriba sin grupo; luego grupos con etiqueta pequeña en mayúsculas (`--text-2`):
  - GESTIÓN: Postulaciones, Practicantes, Supervisores.
  - PROYECTOS: Proyectos, Tareas.
  - ANÁLISIS: Reportes.
  - SISTEMA: Configuración.
  - (Borrador: los módulos definitivos de cada panel se fijan en la siguiente etapa.)
- **Ítem activo:** fondo `--active-bg`, texto `--active-text`, esquinas de 6 px, sin barra lateral.
- **Barra superior** en `--surface`: ruta de navegación a la izquierda; a la derecha botón de tema, campana de notificaciones (con punto verde si hay nuevas) y menú de usuario.
- **Tarjetas de métricas:** icono, número grande, título y una sola línea de apoyo corta. El icono va en un cuadrado de 40 px con esquinas de 10 px (Lucide, trazo de 1,5 px, 20 px), la cifra en Montserrat Bold de unos 36 px, y la tarjeta lleva relleno de 16 px. Toda la tarjeta es el enlace a su módulo. El icono va en **gris neutro**; cuando hay algo que atender, el icono toma el fondo ámbar (o rojo) y arriba a la derecha aparece la palabra «Revisar» en el mismo color; la caja de la tarjeta no cambia de color. Pueden llevar color varias tarjetas a la vez, cada una según su propia condición.
- Pie del sidebar: usuario o estado de conexión (opcional).

## 7. Logo

- Isotipo de CODAINI: círculo con arcos concéntricos en forma de "C", **negro**.
- **Decisión:** el logo se muestra siempre dentro de un **recuadro blanco pequeño** (esquinas de 6 px, con aire alrededor), en ambos temas, para no alterar la identidad.
- Se muestra **una sola vez**, arriba del sidebar. Si el recuadro ya incluye el nombre, no repetirlo al lado.

## 8. Variables CSS de referencia

```css
:root, [data-theme="light"] {
  --bg:#F7F9FC; --surface:#FFFFFF; --surface-2:#F0F3F8; --border:#E1E6EF; --input:#E1E6EF;
  --text:#0A192F; --text-2:#5B6785;
  --primary:#58C481; --primary-hover:#4AB574; --on-primary:#0A192F;
  --link:#137A4A; --active-text:#137A4A; --focus:#137A4A; --danger:#D64545;
  --danger-text:#A12626;
  --active-bg:rgba(88,196,129,.14);
}
[data-theme="dark"] {
  --bg:#0B1016; --surface:#1A222D; --surface-2:#232D3B; --border:#425064; --input:#62728A;
  --text:#E6E9EF; --text-2:#9BA3B2;
  --primary:#58C481; --primary-hover:#6BD093; --on-primary:#0F141B;
  --link:#7FD9A3; --active-text:#7FD9A3; --focus:#58C481; --danger:#D64545;
  --danger-text: #F59A9A;
  --active-bg:rgba(88,196,129,.14);
}
```

## 9. Correcciones pendientes respecto a las pantallas de Stitch

Las capturas de Stitch son **referencia de color y estilo**, no de contenido. Al construir las pantallas reales:

**Maquetación**
- Tarjetas de métricas: textos que se cortan con "…"; acortar o dar más espacio.
- Tabla de postulaciones: columna "Acción" cortada, fechas en dos líneas y en monoespaciada, "Ver detalle" partido. Sidebar más angosto o menos columnas.
- Logo repetido dentro del sidebar (recuadro con nombre + texto al lado).
- Títulos de página pegados a la barra superior; más espacio.
- Kanban: no repetir en cada tarjeta el estado de su columna ("En desarrollo", "Aprobada", "Pendiente revisión"); dejar solo las excepciones (Devuelta con observaciones, fecha vencida).
- Iconos de tarjetas en gris neutro (ver sección 6). No mostrar a la vez un aviso rojo y otro ámbar para lo mismo.

**Contenido**
- La tabla de postulaciones debe usar estados de **postulación** (Pendiente, Requiere revisión manual, Aprobada, Rechazada), no de tareas.
- Fechas de 2026, no 2024.
- Rol "Administrador" (no "Super Administrador").

**Elementos inventados por Stitch que NO existen en el modelo (no construir salvo que se decida)**
- Sprints ("Sprint Activo 04", "Configurar sprint", "tareas bloqueadas en Sprint 2").
- Prioridad de tareas (Alta/Media/Baja).
- "Gestionar cupos", "Capacidad asignada", "Convocatoria 2024-II".
- "Motor de Evaluación IA v1.8", "Recalcular matriz", estado "Apto para entrevista técnica".
- Versión del sistema ("SIGEP v2.4") y lugar de la reunión ("Virtual - Sala 2").
- Por decidir: "Exportar reporte" y el filtro "Últimos 30 días".
