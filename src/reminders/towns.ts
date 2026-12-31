// Towns the stork may name when the learner allows it. Nothing is looked up online.
const towns: [name: string, lat: number, lon: number][] = [
  ['Bratislava', 48.15, 17.11], ['Košice', 48.72, 21.26], ['Prešov', 49.0, 21.24], ['Žilina', 49.22, 18.74], ['Nitra', 48.31, 18.09],
  ['Banská Bystrica', 48.74, 19.15], ['Trnava', 48.37, 17.59], ['Trenčín', 48.89, 18.04], ['Martin', 49.06, 18.92], ['Poprad', 49.06, 20.3],
  ['Prievidza', 48.77, 18.62], ['Zvolen', 48.58, 19.13], ['Považská Bystrica', 49.12, 18.45], ['Nové Zámky', 47.99, 18.16],
  ['Michalovce', 48.75, 21.92], ['Spišská Nová Ves', 48.94, 20.56], ['Komárno', 47.76, 18.13], ['Levice', 48.22, 18.61],
  ['Humenné', 48.94, 21.91], ['Bardejov', 49.29, 21.28], ['Liptovský Mikuláš', 49.08, 19.61], ['Lučenec', 48.33, 19.67],
  ['Ružomberok', 49.08, 19.3], ['Piešťany', 48.59, 17.83], ['Topoľčany', 48.56, 18.17], ['Trebišov', 48.63, 21.72],
  ['Čadca', 49.44, 18.79], ['Rimavská Sobota', 48.38, 20.02], ['Dunajská Streda', 47.99, 17.62], ['Skalica', 48.84, 17.23],
  ['Dolný Kubín', 49.21, 19.3], ['Kežmarok', 49.14, 20.43], ['Stará Ľubovňa', 49.3, 20.69], ['Rožňava', 48.66, 20.53],
  ['Banská Štiavnica', 48.46, 18.89], ['Levoča', 49.03, 20.59], ['Senica', 48.68, 17.37], ['Snina', 48.99, 22.15],
]

/** The nearest town within 30 km, or nothing outside Slovakia. */
export function nearestTown(lat: number, lon: number): string | undefined {
  const km = ([, y, x]: (typeof towns)[number]) => Math.hypot((y - lat) * 111, (x - lon) * 111 * Math.cos((lat * Math.PI) / 180))
  const best = towns.reduce((a, b) => (km(b) < km(a) ? b : a))
  return km(best) <= 30 ? best[0] : undefined
}
