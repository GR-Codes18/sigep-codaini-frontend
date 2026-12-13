import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { PracticantesPorAreaParaVista } from '@/app/adaptadores';

/**
 * Colores solo con los tokens de `index.css` (variables CSS): cambian solos con el tema claro y oscuro. La barra usa
 * `--link`, el verde de la marca con contraste suficiente en los dos temas.
 */
const COLOR_BARRA = 'var(--link)';
const COLOR_REJILLA = 'var(--border)';
const ESTILO_ETIQUETA = { fill: 'var(--text)', fontSize: 13 };
const ETIQUETA_VALOR = { fill: 'var(--text)', fontSize: 14, fontWeight: 700 };
const ESTILO_TOOLTIP = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 6,
  color: 'var(--text)',
  fontSize: 12,
};

const ALTO_POR_AREA = 48;
const ALTO_MINIMO = 160;
const ALTO_MINIMO_POR_AREA = 28;

/**
 * Practicantes por área (§5.6) en barras horizontales. Es una ayuda visual: la información completa está en la tabla
 * «Practicantes por área» (la alternativa accesible), por eso el gráfico se oculta a los lectores de pantalla. Sin datos
 * no se dibuja nada.
 */
export function GraficoPracticantesPorArea({
  datos,
  altoMaximo,
}: {
  datos: PracticantesPorAreaParaVista[];
  /**
   * Alto máximo en píxeles. Con muchas áreas las barras se apretan (hasta 28 px por área) para que quepan y, si aun así
   * no caben, el gráfico se desplaza dentro de su caja: la pantalla no crece con cada área nueva. Sin este valor, el
   * gráfico crece con las áreas (Reportes).
   */
  altoMaximo?: number;
}) {
  if (datos.length === 0) {
    return (
      <p className="text-sm text-text-2" role="status">
        No hay practicantes por área para graficar.
      </p>
    );
  }
  const porArea =
    altoMaximo === undefined
      ? ALTO_POR_AREA
      : Math.max(
          ALTO_MINIMO_POR_AREA,
          Math.min(ALTO_POR_AREA, Math.floor(altoMaximo / datos.length)),
        );
  const alto = Math.max(ALTO_MINIMO, datos.length * porArea);
  return (
    <div
      aria-hidden="true"
      data-testid="grafico-practicantes-por-area"
      style={altoMaximo === undefined ? undefined : { maxHeight: altoMaximo, overflowY: 'auto' }}
    >
      <div style={{ height: alto }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={datos}
            layout="vertical"
            margin={{ top: 4, right: 32, bottom: 4, left: 8 }}
          >
            <CartesianGrid horizontal={false} vertical={false} stroke={COLOR_REJILLA} />
            {/* Sin escala numérica: cada barra lleva su valor al lado y la escala solo agrega ruido. */}
            <XAxis type="number" allowDecimals={false} hide />
            <YAxis
              type="category"
              dataKey="area"
              width={130}
              tick={ESTILO_ETIQUETA}
              stroke={COLOR_REJILLA}
            />
            <Tooltip
              cursor={{ fill: 'var(--surface-2)' }}
              contentStyle={ESTILO_TOOLTIP}
              labelStyle={{ color: 'var(--text)' }}
              formatter={(valor) => [String(valor), 'Practicantes']}
            />
            <Bar dataKey="practicantes" fill={COLOR_BARRA} radius={[0, 6, 6, 0]} maxBarSize={28}>
              {/* El valor a la vista en cada barra: no hace falta pasar el cursor. */}
              <LabelList dataKey="practicantes" position="right" style={ETIQUETA_VALOR} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
