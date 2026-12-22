/** Terres émergées en points équidistants, calculées au build à partir de world-atlas (110m). */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';
import type { Topology, GeometryCollection } from 'topojson-specification';

export function pointsDeTerre(total = 5200): number[] {
  const topo = JSON.parse(
    readFileSync(resolve(process.cwd(), 'node_modules/world-atlas/land-110m.json'), 'utf8'),
  ) as Topology<{ land: GeometryCollection }>;
  const terre = feature(topo, topo.objects.land);
  const or = Math.PI * (3 - Math.sqrt(5));
  const points: number[] = [];
  for (let i = 0; i < total; i++) {
    const lat = (Math.asin(1 - (2 * (i + 0.5)) / total) * 180) / Math.PI;
    const lon = ((((i * or * 180) / Math.PI + 180) % 360) + 360) % 360 - 180;
    if (lat > -60 && geoContains(terre, [lon, lat])) points.push(Math.round(lat * 10) / 10, Math.round(lon * 10) / 10);
  }
  return points;
}
