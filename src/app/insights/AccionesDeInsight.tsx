import { Link } from 'react-router';
import { toast } from 'sonner';
import { ETIQUETA_REGLA, type FilaInsight } from '@/app/adaptadores';
import { Insignia } from '@/compartido/Insignia';
import { ModalConfirmacion } from '@/compartido/ModalConfirmacion';
import { Button } from '@/compartido/ui/button';
import { cn } from '@/compartido/utils';
import type { Id } from '@/domain';
import {
  marcarInsightRevisado,
  notificarDesdeInsight,
  type Entorno,
  type Resultado,
} from '@/services';

/** Un error de servicio llega al modal como excepción: el modal se queda abierto y muestra el mensaje. */
function exigirExito<T>(resultado: Resultado<T>): T {
  if (!resultado.ok) throw new Error(resultado.mensaje);
  return resultado.valor;
}

export type AccionDeInsight = { tipo: 'REVISAR' | 'NOTIFICAR'; insight: FilaInsight };

/**
 * La tarjeta de un insight con sus acciones, la misma en Reportes (§5.6) y en las alertas del Dashboard (§5.9): «Ver
 * detalle» del elemento afectado, «Marcar como revisado» y «Notificar». Qué botones aparecen lo deciden `puede()` y la
 * revisión vigente, y llegan con cada insight; la pantalla no los deduce.
 */
export function TarjetaDeInsight({
  insight,
  onAccion,
  compacta = false,
}: {
  insight: FilaInsight;
  onAccion: (accion: AccionDeInsight) => void;
  /** Fila plana, sin caja propia, para las alertas del Dashboard (van dentro de su panel): mismo contenido y acciones. */
  compacta?: boolean;
}) {
  return (
    <article
      aria-label={insight.titulo}
      className={cn(
        compacta
          ? 'space-y-0.5 py-2 first:pt-0 last:pb-0'
          : 'space-y-1.5 rounded-xl border border-border bg-surface p-3',
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Insignia tipo="severidad" estado={insight.severidad} />
        <span className="text-xs text-text-2">{ETIQUETA_REGLA[insight.tipoRegla]}</span>
        {insight.revisado && <span className="text-xs font-medium text-text-2">Revisado</span>}
        {compacta && (
          // En las alertas del Dashboard la fecha va en la primera línea: una línea menos por alerta.
          <span className="ml-auto text-xs text-text-2">
            Detectado el {insight.fechaDeteccionTexto}
          </span>
        )}
      </div>
      <h3 className="text-sm font-semibold text-text">{insight.titulo}</h3>
      <p className={compacta ? 'text-xs text-text' : 'text-sm text-text'}>{insight.motivo}</p>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-0.5">
        <p className="text-xs text-text-2">
          {!compacta && <>Detectado el {insight.fechaDeteccionTexto}</>}
          {insight.proyectos.length > 0 && (
            <>
              {!compacta && ' · '}
              {insight.proyectos.map((p) => p.nombre).join(', ')}
            </>
          )}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {insight.rutaElemento !== null && (
            // En las alertas del Dashboard, «Ver detalle» es un enlace: de las tres acciones, solo las que cambian algo son botones.
            <Button asChild variant={compacta ? 'link' : 'outline'} size={compacta ? 'xs' : 'sm'}>
              <Link to={insight.rutaElemento} aria-label={`Ver detalle: ${insight.titulo}`}>
                Ver detalle
              </Link>
            </Button>
          )}
          {insight.puedeMarcarRevisado && (
            <Button
              type="button"
              variant="outline"
              size={compacta ? 'xs' : 'sm'}
              aria-label={`Marcar como revisado: ${insight.titulo}`}
              onClick={() => onAccion({ tipo: 'REVISAR', insight })}
            >
              Marcar como revisado
            </Button>
          )}
          {insight.puedeNotificar && (
            <Button
              type="button"
              variant="outline"
              size={compacta ? 'xs' : 'sm'}
              aria-label={`Notificar: ${insight.titulo}`}
              onClick={() => onAccion({ tipo: 'NOTIFICAR', insight })}
            >
              Notificar
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

/** Los diálogos de «Marcar como revisado» y «Notificar»; se muestran según la acción elegida en una tarjeta. */
export function ModalesDeInsight({
  accion,
  onCerrar,
  idActor,
  entorno,
}: {
  accion: AccionDeInsight | null;
  onCerrar: () => void;
  idActor: Id;
  entorno: Entorno;
}) {
  const entrada = (i: FilaInsight) => ({
    idActor,
    tipo_regla: i.tipoRegla,
    elemento: i.elemento,
  });

  return (
    <>
      {accion?.tipo === 'REVISAR' && (
        <ModalConfirmacion
          abierto
          onCerrar={onCerrar}
          titulo="Marcar como revisado"
          descripcion={`«${accion.insight.titulo}» sale de tu lista activa. Reaparece si la situación empeora o a los 7 días si sigue igual. Es solo para ti: las demás personas lo siguen viendo.`}
          etiquetaConfirmar="Marcar como revisado"
          pedirMotivo={{ etiqueta: 'Nota', obligatorio: false }}
          onConfirmar={async (nota) => {
            exigirExito(
              await marcarInsightRevisado(
                { ...entrada(accion.insight), nota: nota === '' ? null : nota },
                entorno,
              ),
            );
            toast.success('Alerta marcada como revisada');
          }}
        />
      )}

      {accion?.tipo === 'NOTIFICAR' && (
        <ModalConfirmacion
          abierto
          onCerrar={onCerrar}
          titulo="Notificar"
          descripcion={`Se enviará un aviso a la persona afectada con el título y el motivo de la alerta: «${accion.insight.titulo}».`}
          etiquetaConfirmar="Notificar"
          onConfirmar={async () => {
            exigirExito(await notificarDesdeInsight(entrada(accion.insight), entorno));
            toast.success('Aviso enviado');
          }}
        />
      )}
    </>
  );
}
