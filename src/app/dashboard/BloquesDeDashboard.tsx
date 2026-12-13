import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router';
import type { FilaAvance, FilaPorRevisar, FilaReunion } from '@/app/adaptadores';
import { FilaDeLista, ListaDeFilas } from '@/compartido/ListaDeFilas';
import { PanelDeDatos } from '@/compartido/PanelDeDatos';
import { cn } from '@/compartido/utils';

/**
 * Los bloques que comparten los dashboards del Administrador (§5.9), del Supervisor (§9.1.5) y el Inicio del Practicante
 * (§9.2.3). Solo presentan lo que la consulta entrega. Cada bloque es una sola caja con su título dentro (Fase 8,
 * módulo 8.3); las listas van separadas por línea fina, sin cajas anidadas.
 */

export function Seccion({
  titulo,
  accion,
  sinRelleno,
  className,
  children,
}: {
  titulo: string;
  /** Clases de la caja: por ejemplo `flex-1` para que se estire en una columna. */
  className?: string;
  /** Un enlace o botón a la derecha del título (por ejemplo, «Ver todas en Reportes»). */
  accion?: React.ReactNode;
  /** Para una tabla que llega a los bordes de la caja. */
  sinRelleno?: boolean;
  children: React.ReactNode;
}) {
  return (
    <PanelDeDatos
      titulo={titulo}
      nombre={titulo}
      acciones={accion}
      sinRelleno={sinRelleno}
      className={className}
    >
      {children}
    </PanelDeDatos>
  );
}

export function EnlaceDeTarjeta({ a, children }: { a: string; children: React.ReactNode }) {
  return (
    // `relative z-10`: queda por encima del enlace extendido de la tarjeta y se puede pulsar por separado.
    <Link to={a} className="relative z-10 font-medium text-link underline underline-offset-2">
      {children}
    </Link>
  );
}

/** Un bloque sin nada que mostrar: una línea de texto dentro de su caja, sin otra caja encima. */
export function Vacio({
  titulo,
  descripcion,
}: {
  titulo: string;
  descripcion?: string;
  /** Se conserva por compatibilidad: todos los vacíos son una línea. */
  compacta?: boolean;
}) {
  return (
    <p className="text-sm text-text-2">
      {titulo}
      {descripcion && <span className="block text-xs">{descripcion}</span>}
    </p>
  );
}

/** El tono de una tarjeta: ámbar o rojo solo cuando hay algo que atender; sin tono es la tarjeta de siempre. */
export type TonoDeTarjeta = 'ambar' | 'rojo';

const CLASES_DE_TONO: Record<
  TonoDeTarjeta,
  { caja: string; icono: string; cifra: string; texto: string }
> = {
  ambar: {
    caja: 'border-state-warning bg-state-warning-bg',
    icono: 'bg-state-warning-bg',
    cifra: 'text-state-warning-text',
    texto: 'text-state-warning-text',
  },
  rojo: {
    caja: 'border-state-danger bg-state-danger-bg',
    icono: 'bg-state-danger-bg',
    cifra: 'text-state-danger-text',
    texto: 'text-state-danger-text',
  },
};

/**
 * Una tarjeta de métrica: la cifra principal enlaza a su módulo con el filtro ya aplicado y el enlace cubre toda la
 * tarjeta. Sin `icono` es la versión compacta (etiqueta, cifra y cifra secundaria en tres líneas cortas). Con `icono` es
 * la versión de los dashboards: el icono en un cuadrado arriba a la izquierda, la cifra grande, el título y una línea de
 * apoyo; con `tono`, el icono y la palabra de `accion` (arriba a la derecha) toman el color y la caja sigue neutra.
 */
export function Tarjeta({
  titulo,
  valor,
  enlace,
  secundario,
  tono,
  icono: Icono,
  accion,
}: {
  titulo: string;
  valor: number;
  enlace: string;
  secundario: React.ReactNode;
  tono?: TonoDeTarjeta;
  /** Un icono de Lucide: activa la versión con icono y cifra grande. */
  icono?: LucideIcon;
  /** La palabra de acción de la esquina (por ejemplo, «Revisar»); decorativa: todo el área de la tarjeta ya es el enlace. */
  accion?: string;
  /** Se conserva por compatibilidad: todas las tarjetas son compactas. */
  compacta?: boolean;
}) {
  const clases = tono === undefined ? null : CLASES_DE_TONO[tono];
  const enlaceDeCifra = (
    <Link
      to={enlace}
      aria-label={`${titulo}: ${valor}`}
      // Enlace extendido: el área de clic es toda la tarjeta; el foco se dibuja alrededor de ella.
      className="underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:after:ring-2 focus-visible:after:ring-focus"
    >
      {valor}
    </Link>
  );

  if (Icono !== undefined) {
    return (
      <article
        aria-label={titulo}
        className="relative rounded-xl border border-border bg-surface p-4"
      >
        <div className="flex items-start justify-between gap-2">
          <span
            className={cn(
              'flex size-10 items-center justify-center rounded-xl',
              clases === null ? 'bg-surface-2 text-text-2' : cn(clases.icono, clases.texto),
            )}
          >
            <Icono className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </span>
          {accion !== undefined && (
            <span aria-hidden="true" className={cn('text-sm font-medium', clases?.texto)}>
              {accion}
            </span>
          )}
        </div>
        <p className="mt-3 font-heading text-4xl leading-none font-bold text-text tabular-nums">
          {enlaceDeCifra}
        </p>
        <h2 className="mt-2 text-sm font-semibold text-text">{titulo}</h2>
        <p className="mt-0.5 text-sm text-text-2">{secundario}</p>
      </article>
    );
  }

  return (
    <article
      aria-label={titulo}
      className={cn(
        'relative rounded-xl border bg-surface px-3 py-2',
        clases?.caja ?? 'border-border',
      )}
    >
      <h2 className={cn('truncate text-xs font-medium', clases?.texto ?? 'text-text-2')}>
        {titulo}
      </h2>
      <p
        className={cn(
          'text-2xl leading-tight font-semibold tabular-nums',
          clases?.cifra ?? 'text-text',
        )}
      >
        {enlaceDeCifra}
      </p>
      <p className={cn('text-xs', clases?.texto ?? 'text-text-2')}>{secundario}</p>
    </article>
  );
}

function EnlaceODato({ ruta, children }: { ruta: string | null; children: React.ReactNode }) {
  return ruta === null ? (
    <span className="font-medium text-text">{children}</span>
  ) : (
    <Link to={ruta} className="font-medium text-link underline underline-offset-2">
      {children}
    </Link>
  );
}

/**
 * La cola de revisión: las tareas que más llevan esperando supervisión. Con `compacta`, cada tarea es una sola fila (ID,
 * título, proyecto, responsable y días esperando) con el título como enlace al detalle, donde se decide. Sin ella, dos
 * líneas por tarea.
 */
export function PorRevisar({
  filas,
  vacio,
  compacta = false,
}: {
  filas: FilaPorRevisar[];
  vacio: string;
  compacta?: boolean;
}) {
  return (
    <Seccion titulo="Por revisar">
      {filas.length === 0 ? (
        <Vacio titulo={vacio} />
      ) : compacta ? (
        <ul className="divide-y divide-border">
          {filas.map((t) => (
            <li
              key={t.id}
              className="grid gap-x-3 gap-y-0.5 py-2 text-sm first:pt-0 last:pb-0 lg:grid-cols-[5.5rem_minmax(0,1fr)_12rem_10rem_6.5rem] lg:items-center"
            >
              <span className="font-medium text-text tabular-nums">{t.idLegible}</span>
              <span className="min-w-0 truncate">
                <EnlaceODato ruta={t.rutaDetalle}>{t.titulo}</EnlaceODato>
              </span>
              <span className="truncate text-text-2">{t.proyecto.nombre}</span>
              <span className="truncate text-text-2">{t.responsable ?? 'Sin asignar'}</span>
              <span className="text-xs text-text-2 lg:text-right">{t.esperaTexto}</span>
            </li>
          ))}
        </ul>
      ) : (
        <ListaDeFilas>
          {filas.map((t) => (
            <FilaDeLista key={t.id}>
              <div className="min-w-0">
                <EnlaceODato ruta={t.rutaDetalle}>{t.titulo}</EnlaceODato>
                <p className="text-xs text-text-2">
                  {t.idLegible} · {t.proyecto.nombre}
                  {t.responsable !== null && <> · {t.responsable}</>}
                </p>
              </div>
              <span className="text-xs text-text-2">{t.esperaTexto}</span>
            </FilaDeLista>
          ))}
        </ListaDeFilas>
      )}
    </Seccion>
  );
}

/** La reunión semanal de cada proyecto sin finalizar. */
export function Reuniones({ filas }: { filas: FilaReunion[]; compacta?: boolean }) {
  return (
    <Seccion titulo="Próximas reuniones">
      {filas.length === 0 ? (
        <Vacio titulo="No hay proyectos sin finalizar" />
      ) : (
        <ListaDeFilas>
          {filas.map((r) => (
            <FilaDeLista key={r.proyecto.id}>
              <div className="min-w-0">
                <EnlaceODato ruta={r.rutaProyecto}>{r.proyecto.nombre}</EnlaceODato>
                <p className="text-xs text-text-2">Reunión semanal: {r.reunionTexto}</p>
              </div>
              <span className="text-xs text-text tabular-nums">{r.proximaTexto}</span>
            </FilaDeLista>
          ))}
        </ListaDeFilas>
      )}
    </Seccion>
  );
}

/** El avance de cada proyecto sin finalizar, con su barra. */
export function Avance({
  filas,
  titulo = 'Avance de los proyectos',
}: {
  filas: FilaAvance[];
  titulo?: string;
  compacta?: boolean;
}) {
  return (
    <Seccion titulo={titulo}>
      {filas.length === 0 ? (
        <Vacio titulo="No hay proyectos sin finalizar" />
      ) : (
        <ul className="divide-y divide-border">
          {filas.map((a) => (
            <li key={a.proyecto.id} className="space-y-1 py-2 text-sm first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <EnlaceODato ruta={a.rutaProyecto}>{a.proyecto.nombre}</EnlaceODato>
                <span className="text-xs text-text-2 tabular-nums">{a.avanceTexto}</span>
              </div>
              <div
                role="progressbar"
                aria-label={`Avance de ${a.proyecto.nombre}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={a.porcentaje}
                className="h-1.5 overflow-hidden rounded-md bg-surface-2"
              >
                {/* `bg-link`: el verde de datos con contraste en los dos temas; `bg-primary` es solo para acciones. */}
                <div className="h-full bg-link" style={{ width: `${a.porcentaje}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Seccion>
  );
}
