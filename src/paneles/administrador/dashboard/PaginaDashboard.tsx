import { useCallback, useMemo, useState } from 'react';
import { FolderKanban, Inbox, ListChecks, Users } from 'lucide-react';
import { Link } from 'react-router';
import { aDashboard, type FilaPostulacionDashboard } from '@/app/adaptadores';
import {
  Vacio,
  Avance,
  EnlaceDeTarjeta,
  Reuniones,
  Seccion,
  Tarjeta,
} from '@/app/dashboard/BloquesDeDashboard';
import {
  ModalesDeInsight,
  TarjetaDeInsight,
  type AccionDeInsight,
} from '@/app/insights/AccionesDeInsight';
import { useConsulta } from '@/app/useConsulta';
import { useSesionActiva } from '@/auth/useSesionActiva';
import { Insignia } from '@/compartido/Insignia';
import { CabeceraDePagina } from '@/compartido/CabeceraDePagina';
import { TablaCompacta, type Columna } from '@/compartido/TablaCompacta';
import { Skeleton } from '@/compartido/ui/skeleton';
import { ENTORNO, obtenerDashboardAdministrador, type Entorno } from '@/services';
import { GraficoPracticantesPorArea } from '../reportes/GraficoPracticantesPorArea';
import { ENLACES_DASHBOARD } from './enlaces';

// Nombre, área y especialidad, puntaje y detalle: con la marca bajo el nombre y el área junto a la especialidad la
// tabla cabe en media pantalla.
const COLUMNAS_POSTULACION: Columna<FilaPostulacionDashboard>[] = [
  {
    clave: 'nombre',
    encabezado: 'Nombre',
    celda: (f) => (
      <div className="space-y-0.5 py-1">
        <p className="text-text">{f.nombre}</p>
        {f.requiereRevision && <Insignia tipo="marca" estado="REVISION_MANUAL" />}
      </div>
    ),
  },
  {
    clave: 'area',
    encabezado: 'Área y especialidad',
    celda: (f) => (
      <div className="py-1">
        <p className="text-text">{f.area}</p>
        <p className="text-xs text-text-2">{f.especialidad}</p>
      </div>
    ),
  },
  {
    clave: 'puntaje',
    encabezado: 'Puntaje',
    className: 'whitespace-nowrap text-right tabular-nums',
    celda: (f) => f.puntajeTexto,
  },
  {
    clave: 'detalle',
    encabezado: 'Detalle',
    className: 'whitespace-nowrap',
    celda: (f) =>
      f.rutaDetalle === null ? null : (
        <Link
          to={f.rutaDetalle}
          aria-label={`Ver detalle: ${f.nombre}`}
          className="font-medium text-link underline underline-offset-2"
        >
          Ver detalle
        </Link>
      ),
  },
];

/**
 * Dashboard del Administrador (§5.9): la primera pantalla. **No calcula nada propio**: resume lo que entrega
 * `obtenerDashboardAdministrador` (una sola fuente de alertas y de números) y solo lo presenta. Cuatro tarjetas con enlace
 * al módulo con el filtro ya aplicado, las cinco postulaciones pendientes de mayor puntaje, hasta cinco alertas con sus
 * acciones, practicantes por área y, juntos, las tareas por revisar, las próximas reuniones y el avance. `entorno` solo
 * lo cambian las pruebas.
 */
export function PaginaDashboard({ entorno = ENTORNO }: { entorno?: Entorno } = {}) {
  const { sesion } = useSesionActiva();
  const idActor = sesion?.id ?? null;
  const [accion, setAccion] = useState<AccionDeInsight | null>(null);

  const cargar = useCallback(
    () => obtenerDashboardAdministrador({ idActor: idActor ?? '' }, entorno),
    [entorno, idActor],
  );
  const consulta = useConsulta(idActor === null ? null : cargar);
  const datos = useMemo(
    () => (consulta.valor === null ? null : aDashboard(consulta.valor)),
    [consulta.valor],
  );

  if (idActor === null) return null;

  if (consulta.error) {
    return (
      <section className="space-y-3">
        <CabeceraDePagina titulo="Dashboard" />
        <p
          role="alert"
          className="rounded-xl border border-state-danger bg-state-danger-bg px-3 py-2 text-sm text-state-danger-text"
        >
          {consulta.error}
        </p>
      </section>
    );
  }
  if (datos === null) {
    // Misma rejilla que la pantalla cargada (4 tarjetas y dos columnas): no hay salto de diseño al llegar los datos.
    return (
      <section className="space-y-3">
        <CabeceraDePagina titulo="Dashboard" />
        <div className="space-y-3" role="status" aria-label="Cargando el dashboard">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-[4.75rem] w-full" />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
            <Skeleton className="h-[34rem] w-full" />
            <Skeleton className="h-[34rem] w-full" />
          </div>
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
            <Skeleton className="h-60 w-full" />
            <Skeleton className="h-60 w-full" />
          </div>
        </div>
      </section>
    );
  }

  const t = datos.tarjetas;
  return (
    <section className="space-y-3">
      <CabeceraDePagina
        titulo="Dashboard"
        subtitulo="Lo que necesita tu atención hoy: postulaciones, tareas por revisar y alertas."
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Tarjeta
          titulo="Postulaciones pendientes"
          valor={t.postulaciones.pendientes}
          enlace={ENLACES_DASHBOARD.postulacionesPendientes}
          icono={Inbox}
          tono={t.postulaciones.requierenRevision > 0 ? 'ambar' : undefined}
          accion={t.postulaciones.requierenRevision > 0 ? 'Revisar' : undefined}
          secundario={
            <>
              <EnlaceDeTarjeta a={ENLACES_DASHBOARD.postulacionesRequierenRevision}>
                {t.postulaciones.requierenRevision}
              </EnlaceDeTarjeta>{' '}
              requieren revisión manual
            </>
          }
        />
        <Tarjeta
          titulo="Proyectos activos"
          valor={t.proyectos.activos}
          enlace={ENLACES_DASHBOARD.proyectosActivos}
          icono={FolderKanban}
          secundario={
            <>
              <EnlaceDeTarjeta a={ENLACES_DASHBOARD.proyectosEnPausa}>
                {t.proyectos.enPausa}
              </EnlaceDeTarjeta>{' '}
              en pausa
            </>
          }
        />
        <Tarjeta
          titulo="Practicantes activos"
          valor={t.practicantes.activos}
          enlace={ENLACES_DASHBOARD.practicantesActivos}
          icono={Users}
          tono={t.practicantes.sinProyecto > 0 ? 'ambar' : undefined}
          accion={t.practicantes.sinProyecto > 0 ? 'Revisar' : undefined}
          secundario={
            <>
              <EnlaceDeTarjeta a={ENLACES_DASHBOARD.practicantesSinProyecto}>
                {t.practicantes.sinProyecto}
              </EnlaceDeTarjeta>{' '}
              sin proyecto
            </>
          }
        />
        <Tarjeta
          titulo="Esperando supervisión"
          valor={t.tareasEsperando.total}
          enlace={ENLACES_DASHBOARD.tareasEsperando}
          icono={ListChecks}
          // Ámbar y «Revisar» solo cuando hay algo pendiente de atender (revisión manual, practicantes sin proyecto o
          // tareas demoradas); «Proyectos activos» no tiene un conteo que atender y queda siempre neutra.
          tono={t.tareasEsperando.demoradas > 0 ? 'ambar' : undefined}
          accion={t.tareasEsperando.demoradas > 0 ? 'Revisar' : undefined}
          secundario={`${t.tareasEsperando.demoradas} con ${datos.plazoDemoraDias} ${datos.plazoDemoraDias === 1 ? 'día' : 'días'} o más de espera`}
        />
      </div>

      {/* Fila principal en dos columnas del mismo alto: a la izquierda postulaciones y practicantes por área, a la derecha
          las alertas (la última caja de cada columna se estira, así no queda hueco). En el código las alertas van primero:
          en pantallas angostas (una columna) y para el teclado y los lectores de pantalla lo urgente se lee antes; en
          pantallas anchas `xl:order-*` las deja a la derecha. Debajo, el avance y las reuniones, también al mismo alto. */}
      <div className="grid grid-cols-1 items-stretch gap-3 xl:grid-cols-2">
        <div className="flex flex-col gap-3 xl:order-2">
          <Seccion titulo="Alertas" className="flex-1">
            {datos.alertas.length === 0 ? (
              <Vacio
                titulo="No hay alertas"
                descripcion="Las alertas aparecen solas cuando una regla se cumple."
              />
            ) : (
              <div className="divide-y divide-border">
                {datos.alertas.map((i) => (
                  <TarjetaDeInsight key={i.clave} insight={i} onAccion={setAccion} compacta />
                ))}
              </div>
            )}
          </Seccion>
        </div>

        <div className="flex flex-col gap-3 xl:order-1">
          <Seccion
            titulo="Postulaciones pendientes"
            sinRelleno
            accion={
              t.postulaciones.pendientes > datos.postulaciones.length ? (
                <span className="text-xs text-text-2">
                  {datos.postulaciones.length} de {t.postulaciones.pendientes} ·{' '}
                  <EnlaceDeTarjeta a={ENLACES_DASHBOARD.postulacionesPendientes}>
                    Ver todas
                  </EnlaceDeTarjeta>
                </span>
              ) : undefined
            }
          >
            <TablaCompacta
              sinCaja
              columnas={COLUMNAS_POSTULACION}
              filas={datos.postulaciones}
              claveFila={(f) => f.id}
              vacio={{ titulo: 'No hay postulaciones pendientes' }}
            />
          </Seccion>
          <Seccion titulo="Practicantes por área" className="flex-1">
            {/* Alto máximo ≈ 4 áreas: con más áreas las barras se aprietan y luego el gráfico se desplaza por dentro, así la columna no crece y las alertas no quedan con espacio vacío. */}
            <GraficoPracticantesPorArea datos={datos.practicantesPorArea} altoMaximo={200} />
            {/* El gráfico ya muestra el valor en cada barra: la tabla queda solo para lectores de pantalla (alternativa accesible). */}
            <div className="sr-only">
              <TablaCompacta
                sinCaja
                columnas={[
                  { clave: 'area', encabezado: 'Área', celda: (f) => f.area },
                  {
                    clave: 'practicantes',
                    encabezado: 'Practicantes',
                    className: 'whitespace-nowrap tabular-nums',
                    celda: (f) => f.practicantes,
                  },
                ]}
                filas={datos.practicantesPorArea}
                claveFila={(f) => f.area}
                vacio={{ titulo: 'No hay practicantes asignados a un área' }}
              />
            </div>
          </Seccion>
        </div>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 xl:grid-cols-2">
        <Avance filas={datos.avances} />
        <Reuniones filas={datos.reuniones} />
      </div>

      <ModalesDeInsight
        accion={accion}
        onCerrar={() => setAccion(null)}
        idActor={idActor}
        entorno={entorno}
      />
    </section>
  );
}
