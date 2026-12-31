// A Slovak landmark behind the stork for every moment of the widget. 300 × 200, as plain paths, so the web app and Android
// (art/moods.mjs) draw the same thing. The widget cuts off the edges to fit its size, the stork stands on the left and the
// text on the upper right, so the landmark stays between x 140 and 262 and colours stay light (dark for `silent`).
// The colours below are natural ones; sceneOf() turns them into embroidery colours.
import { NIGHT, recolor } from '../folk.ts'
import { stitches } from '../ui/stitch.ts'
import { backdrop, type Mood, type Path } from './moods.ts'

const WHITE = '#ffffff', SHADE = '#dbe6ee', TILE = '#f58e75', TILE_D = '#ea7b63', PANE = '#8ea4b8', GOLD = '#ffd45e', GOLD_D = '#f2b93b'
const GRASS = '#94db8b', GRASS_D = '#7ccb80', FIR = '#6cbf8d', COPPER = '#8ad9bf', COPPER_D = '#6cc4a7'

const p = (d: string, fill: string, alpha?: number): Path => ({ d, fill, alpha })
const line = (d: string, stroke: string, width = 2): Path => ({ d, stroke, width })
const box = (x: number, y: number, w: number, h: number, fill: string) => p(`M${x} ${y}h${w}v${h}h${-w}Z`, fill)
const disc = (x: number, y: number, r: number, fill: string, alpha?: number, ry = r) =>
  p(`M${x - r} ${y}a${r} ${ry} 0 1 0 ${2 * r} 0a${r} ${ry} 0 1 0 ${-2 * r} 0Z`, fill, alpha)
/** Lit from the left, like the landmarks in art/. */
const wall = (x: number, y: number, w: number, h: number, a = WHITE, b = SHADE, part = 0.32) =>
  [box(x, y, w, h, a), box(x + w * (1 - part), y, w * part, h, b)]
const cone = (cx: number, y: number, w: number, h: number, a = TILE, b = TILE_D) =>
  [p(`M${cx} ${y - h}L${cx - w / 2} ${y}h${w / 2}Z`, a), p(`M${cx} ${y - h}L${cx + w / 2} ${y}h${-w / 2}Z`, b)]
const roof = (x: number, y: number, w: number, h: number, inset = 8, a = TILE, b = TILE_D) =>
  [p(`M${x} ${y}l${inset} ${-h}h${w - 2 * inset}l${inset} ${h}Z`, a), box(x, y - 2, w, 2, b)]
const tower = (cx: number, top: number, w: number, bottom: number, h: number, a = WHITE, b = SHADE, ra = TILE, rb = TILE_D) =>
  [...wall(cx - w / 2, top, w, bottom - top, a, b), ...cone(cx, top + 1, w + 5, h, ra, rb)]
const windows = (count: number, x: number, y: number, step: number, fill = PANE, w = 4, h = 6) =>
  Array.from({ length: count }, (_, i) => box(x + i * step, y, w, h, fill))
const arch = (x: number, y: number, w: number, h: number, fill = PANE) =>
  p(`M${x} ${y + h}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}Z`, fill)
const cloud = (x: number, y: number, s: number, fill = WHITE, alpha = 0.6) =>
  p(`M${x} ${y}h${46 * s}a${9 * s} ${9 * s} 0 0 0 ${-6 * s} ${-16 * s}a${14 * s} ${14 * s} 0 0 0 ${-26 * s} ${-3 * s}a${10 * s} ${10 * s} 0 0 0 ${-14 * s} ${19 * s}Z`, fill, alpha)
const fir = (x: number, y: number, s: number, fill = FIR) =>
  p(`M${x} ${y - 34 * s}l${9 * s} ${14 * s}h${-4 * s}l${8 * s} ${20 * s}h${-26 * s}l${8 * s} ${-20 * s}h${-4 * s}Z`, fill)
/** Moves drawings sideways. Only capital commands hold positions; the others are steps. */
const move = (dx: number, paths: Path[]) => paths.map((s) => ({
  ...s, d: s.d.replace(/([MLCH])([^a-zA-Z]+)/g, (_, cmd: string, rest: string) =>
    cmd + rest.match(/-?\d*\.?\d+/g)!.map((v, i) => (cmd === 'H' || i % 2 === 0 ? Number(v) + dx : v)).join(' ')),
}))
const cross = (x: number, y: number) => [box(x - 0.8, y - 9, 1.6, 9, GOLD_D), box(x - 3, y - 7, 6, 1.6, GOLD_D)]

const drawings = {
  happy: {
    name: 'Bratislavský hrad',
    paths: [
      disc(122, 62, 20, '#ffe58a'), cloud(34, 58, 0.9), cloud(236, 40, 0.8),
      p('M0 160C40 138 90 146 130 156V200H0Z', '#b2e6a4'),
      p('M96 200C122 156 144 138 166 134H254C276 138 290 150 300 158V200Z', GRASS), p('M254 134C276 138 290 150 300 158V200H262C270 176 266 150 254 134Z', GRASS_D),
      ...move(-7, [
        ...tower(180, 74, 13, 100, 17), ...tower(238, 74, 13, 100, 17),
        ...wall(164, 96, 90, 40, WHITE, SHADE, 0.18), ...roof(162, 97, 94, 14, 9),
        ...tower(164, 82, 17, 138, 21), ...tower(254, 82, 17, 138, 21),
        ...windows(6, 180, 103, 11), ...windows(6, 180, 116, 11), arch(204, 124, 10, 12), box(161, 90, 5, 7, PANE), box(251, 90, 5, 7, PANE),
      ]),
      p('M140 152c22-10 44-14 69-14s47 4 69 14v6c-22-9-44-13-69-13s-47 4-69 13Z', '#fff1d6'),
      p('M0 176C60 170 220 170 300 176V200H0Z', '#7fcdf8'), line('M30 186h26M176 184h34M246 191h22', WHITE),
    ],
  },
  studying: {
    name: 'Modrý kostolík, Bratislava',
    paths: [
      cloud(40, 60, 0.9), cloud(250, 52, 0.7), disc(128, 158, 24, '#b9e2ae'), disc(284, 156, 22, '#b9e2ae'),
      p('M0 162C80 154 220 154 300 162V200H0Z', '#d3ecbf'), p('M0 180C90 172 210 172 300 180V200H0Z', '#c0e0a9'),
      ...move(-17, [
        ...wall(186, 106, 82, 58, '#b5deff', '#9acdf7', 0.2),
        p('M182 108C190 92 206 84 227 84s37 8 45 24Z', '#7cbcf3'), p('M182 108c7 7 11 7 15 0c4 7 11 7 15 0c4 7 11 7 15 0c4 7 11 7 15 0c4 7 11 7 15 0c4 7 11 7 15 0Z', WHITE),
        arch(200, 126, 9, 20, WHITE), arch(202, 129, 5, 17, '#7cbcf3'), arch(219, 126, 9, 20, WHITE), arch(221, 129, 5, 17, '#7cbcf3'), arch(238, 126, 9, 20, WHITE), arch(240, 129, 5, 17, '#7cbcf3'),
        ...wall(158, 74, 26, 90, '#c3e4ff', '#a3d2f8'), box(155, 100, 32, 3, WHITE), box(155, 74, 32, 3, WHITE),
        p('M156 74C158 56 166 56 167 44h8c1 12 9 12 11 30Z', '#7cbcf3'), p('M171 44h4c1 12 9 12 11 30h-15Z', '#66acea'), ...cross(171, 44),
        disc(171, 88, 6, WHITE), disc(171, 88, 4, '#7cbcf3'), arch(163, 134, 16, 30, WHITE), arch(166, 138, 10, 26, '#7cbcf3'), arch(167, 110, 8, 14, WHITE),
        box(176, 162, 102, 4, '#eef6fb'),
      ]),
    ],
  },
  watching: {
    name: 'Most SNP, Bratislava',
    paths: [
      cloud(60, 50, 0.9), cloud(150, 92, 0.6), p('M0 142C50 128 110 132 160 140S260 130 300 134V200H0Z', '#a5dcae'),
      line('M226 70L70 138M228 74L110 139M230 78L150 140M236 70L290 138', '#93a9b5', 1.6),
      p('M222 66h7l-9 102h-13ZM236 66h7l10 102h-13Z', '#e4ebf0'), p('M225 66h4l-9 102h-6ZM240 66h3l10 102h-6Z', '#c3d0d9'), box(216, 116, 32, 4, '#c3d0d9'),
      p('M0 142C80 134 220 134 300 142v8C220 142 80 142 0 150Z', WHITE), p('M0 147C80 139 220 139 300 147v3C220 142 80 142 0 150Z', '#c3d0d9'),
      disc(232, 66, 34, '#a9bac6', 1, 7), p('M198 63c8-12 19-16 34-16s26 4 34 16c-12 8-56 8-68 0Z', WHITE), p('M232 47c15 0 26 4 34 16-6 5-19 6-34 6 11-6 11-16 0-22Z', SHADE),
      p('M201 61c10 6 52 6 62 0l-3-3c-11 5-45 5-56 0Z', '#7cbcf3'), line('M232 47V34', '#a9bac6'), disc(232, 33, 2.5, TILE),
      p('M0 164C80 158 220 158 300 164V200H0Z', '#8fd2f7'), line('M24 176h30M150 174h40M210 186h34M96 188h24', WHITE),
    ],
  },
  concerned: {
    name: 'Čičmany',
    paths: [
      disc(128, 56, 18, '#fff3c4'), cloud(230, 46, 0.8), p('M0 128C50 96 90 100 140 122S240 92 300 112V200H0Z', '#dfe3a0'), p('M0 150C80 136 220 140 300 148V200H0Z', '#c2dc92'),
      fir(136, 146, 0.8, '#a4cf8c'), fir(284, 146, 0.9, '#a4cf8c'), fir(20, 156, 1, '#a4cf8c'),
      ...move(-14, [
        ...[[142, 0], [208, 6]].flatMap(([x, y]) => [
          box(x + 4, y + 110, 56, 54, '#d59f72'), box(x + 44, y + 110, 16, 54, '#cb9468'),
          p(`M${x + 32} ${y + 70}L${x - 2} ${y + 112}h68Z`, '#d59f72'), p(`M${x + 32} ${y + 62}L${x - 6} ${y + 112}h8l30-39 30 39h8Z`, '#c9b19c'),
          line(`M${x + 8} ${y + 116}l4 5 4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5 4-5M${x + 8} ${y + 158}l4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5`, WHITE, 1.6),
          line(`M${x + 32} ${y + 84}v18M${x + 23} ${y + 93}h18M${x + 26} ${y + 87}l12 12M${x + 38} ${y + 87}l-12 12`, WHITE, 1.6),
          ...[x + 12, x + 38].flatMap((w) => [box(w, y + 128, 14, 16, WHITE), box(w + 2.5, y + 130.5, 9, 11, '#a9c4d6')]),
          line(`M${x + 32} ${y + 128}l3 4-3 4-3-4ZM${x + 32} ${y + 140}l3 4-3 4-3-4Z`, WHITE, 1.6),
        ]),
      ]),
      p('M0 178C80 166 220 164 300 172V200H0Z', '#b1d284'),
    ],
  },
  nervous: {
    name: 'Michalská brána, Bratislava',
    paths: [
      disc(126, 118, 26, '#ffeab0'), cloud(30, 60, 0.9, '#ffe9c4', 0.8), cloud(240, 50, 0.7, '#ffe9c4', 0.8),
      ...move(-14, [
        ...wall(134, 122, 46, 60, '#ffdf9e', '#f7ce82', 0.2), ...roof(130, 123, 52, 14), ...windows(3, 141, 130, 12, '#b9a99a', 6, 9), ...windows(3, 141, 147, 12, '#b9a99a', 6, 9),
        ...wall(222, 116, 50, 66, '#fbbda9', '#f0ab97', 0.25), ...roof(218, 117, 58, 15), ...windows(3, 230, 125, 13, '#b9a99a', 6, 9), ...windows(3, 230, 143, 13, '#b9a99a', 6, 9),
        ...wall(176, 106, 50, 76), box(173, 104, 56, 4, SHADE), ...wall(182, 74, 38, 31), box(179, 72, 44, 4, SHADE),
        p('M181 72c0-13 11-11 13-19h14c2 8 13 6 13 19Z', COPPER), p('M201 53h7c2 8 13 6 13 19h-20Z', COPPER_D), ...wall(196, 44, 10, 10, '#fff1d6', '#f1dcae'),
        p('M193 45c0-6 6-6 7-12h2c1 6 7 6 7 12Z', COPPER_D), ...cross(201, 34),
        disc(201, 89, 9.5, GOLD_D), disc(201, 89, 7.5, WHITE), line('M201 89v-5M201 89l-4 2', '#5f7387', 1.6),
        ...windows(2, 187, 113, 23, PANE, 5, 8), arch(189, 146, 24, 36, '#c9b7a6'), arch(193, 150, 16, 32, '#ffe9b8'),
      ]),
      p('M0 178C80 172 220 172 300 178V200H0Z', '#f6dcab'), line('M130 188h20M176 192h26M236 187h24M40 188h26', '#e8c88e'),
    ],
  },
  crying: {
    name: 'Hrad Strečno',
    paths: [
      cloud(24, 54, 1.1, '#dce7f3', 0.8), cloud(146, 44, 0.9, '#dce7f3', 0.8), cloud(222, 52, 1.1, '#dce7f3', 0.8),
      p('M0 130C40 104 90 100 130 124S230 108 300 96V200H0Z', '#9ccbb9'),
      p('M136 174L158 130l10-6 6-12h64l10 14 12 8 16 40Z', '#d2dbe3'), p('M214 112h24l10 14 12 8 16 40h-46l-4-28Z', '#b7c4d0'), line('M166 136l-8 18M186 124l-6 20M202 138l-4 20', '#b7c4d0'),
      ...wall(180, 92, 48, 24, '#f0e6d8', '#dfd1be', 0.25), ...wall(190, 66, 18, 50, '#f6eee2', '#e2d5c4'), ...windows(1, 197, 76, 0, PANE, 4, 7),
      p('M190 66v-5h4v3h3v-3h4v3h3v-3h4v5Z', '#f6eee2'), p('M228 92v-10l8 6v30h-8Z', '#e2d5c4'), p('M174 114V96l6 6v14Z', '#f0e6d8'),
      ...windows(3, 212, 99, 6, PANE, 3, 6), arch(182, 104, 6, 12), fir(150, 172, 0.7, '#83bda5'), fir(270, 174, 0.8, '#83bda5'), fir(284, 174, 0.6, '#83bda5'),
      p('M0 170C80 164 220 166 300 172V200H0Z', '#bcdcf6'), line('M40 184h28M250 184h24', WHITE),
      p('M176 184h56l-5 6h-46Z', '#d3a67c'), line('M184 180v8M196 180v8M208 180v8M220 180v8', '#e6c19d', 3),
      line('M36 74l-5 12M70 78l-5 12M118 66l-5 12M158 62l-5 12M178 70l-5 12M252 70l-5 12M274 80l-5 12M232 60l-5 12M52 104l-5 12M110 100l-5 12M146 98l-5 12M262 104l-5 12M284 116l-5 12', '#d6e8fb'),
    ],
  },
  angry: {
    name: 'Spišský hrad',
    paths: [
      cloud(20, 58, 1.2, '#ffc0b0', 0.9), cloud(110, 44, 1, '#ffc0b0', 0.9), cloud(226, 50, 1.2, '#ffc0b0', 0.9), p('M134 52l-9 18h7l-5 16 15-21h-8l6-13Z', '#ffe58a'),
      p('M0 156C40 140 80 146 120 150S240 150 300 144V200H0Z', '#f5bd90'),
      ...move(-8, [
        p('M84 200C110 160 140 146 164 132l14-6h60l22 12c16 8 28 20 40 38V200Z', '#ecc48a'), p('M238 126l22 12c16 8 28 20 40 38V200H254C262 170 256 144 238 126Z', '#dfb176'),
        p('M176 128V108h6v-4h5v4h8V98h40v14h7v18Z', '#fff0df'), p('M222 98h13v14h7v18h-20Z', '#f3d9c0'),
        ...wall(200, 72, 20, 38, '#fff6ea', '#f3d9c0'), p('M200 72v-6h4v3h4v-3h4v3h4v-3h4v6Z', '#fff6ea'), ...windows(2, 205, 80, 8, '#c4a08e', 3, 6),
        p('M146 158l8-16 22-12 2 7-18 11-6 14Z', '#fff0df'), p('M144 160c26-10 84-12 126 4v9c-42-15-100-13-126-3Z', '#fff0df'), p('M214 154c20 1 40 4 56 10v9c-16-6-36-9-56-10Z', '#f3d9c0'),
        ...wall(140, 142, 13, 28, '#fff6ea', '#f3d9c0'), ...wall(262, 150, 12, 24, '#fff6ea', '#f3d9c0'),
        ...windows(3, 183, 116, 6, '#c4a08e', 3, 6), ...windows(3, 224, 106, 0, '#c4a08e', 3, 6), arch(228, 116, 6, 10, '#c4a08e'), arch(204, 157, 7, 9, '#c4a08e'),
      ]),
      p('M0 186C80 176 220 180 300 186V200H0Z', '#e7b981'),
    ],
  },
  panicking: {
    name: 'Oravský hrad',
    paths: [
      disc(252, 72, 28, '#ffd9a8'), cloud(26, 60, 1.1, '#ffab9a', 0.9), cloud(140, 50, 0.8, '#ffab9a', 0.9),
      p('M0 160C50 138 90 144 140 160V200H0Z', '#f7a77f'),
      p('M132 200L146 164l12-6 6-24 14-8 8-40 24-8 10 14 8 40 14 12 10 30 26 26Z', '#ffc7ae'), p('M210 78l10 14 8 40 14 12 10 30 28 26H222l6-30-14-36Z', '#f3ab90'), line('M192 106l-6 30M176 142l-8 26M204 140l-4 24', '#f3ab90'),
      ...wall(186, 62, 20, 30, '#fff0e4', '#f8d6c2'), ...roof(183, 63, 26, 13, 6, '#f5a06c', '#e98d59'), ...windows(2, 190, 70, 8, '#c98f80', 3, 6),
      ...tower(210, 74, 11, 98, 16, '#fff0e4', '#f8d6c2', '#f5a06c', '#e98d59'),
      ...wall(164, 104, 26, 26, '#fff0e4', '#f8d6c2'), ...roof(161, 105, 32, 13, 6, '#f5a06c', '#e98d59'), ...windows(3, 168, 112, 7, '#c98f80', 3, 6),
      ...wall(144, 138, 40, 26, '#fff0e4', '#f8d6c2', 0.2), ...roof(141, 139, 46, 13, 7, '#f5a06c', '#e98d59'), ...windows(5, 149, 146, 7, '#c98f80', 3, 6),
      ...tower(144, 134, 13, 170, 18, '#fff0e4', '#f8d6c2', '#f5a06c', '#e98d59'), ...tower(190, 132, 13, 166, 18, '#fff0e4', '#f8d6c2', '#f5a06c', '#e98d59'),
      fir(268, 184, 0.8, '#f0a07c'), fir(284, 186, 1, '#f0a07c'), fir(126, 184, 0.7, '#f0a07c'),
      p('M0 182C80 172 220 176 300 182V200H0Z', '#ffba95'), line('M30 190h30M170 188h34M230 192h24', '#ffe0cc'),
    ],
  },
  relaxed: {
    name: 'Štrbské pleso, Vysoké Tatry',
    paths: [
      disc(120, 60, 18, '#fff0a8'), cloud(30, 62, 0.8),
      p('M0 146L40 104l24 22 30-34 34 42 26-34 20-16 14 12 26-44 24 38 16-12 46 50V150H0Z', '#d3e6ee'),
      p('M214 52l24 38 16-12 46 50v22h-72l6-34-20-30ZM174 84l14 12 10 26 8 28h-40l10-36ZM94 92l34 42v16H98l4-30Z', '#b3cedb'),
      p('M214 52l13 21-7 4-6-5-6 7-7-5ZM174 84l11 10-6 4-6-3-6 3-3-6ZM94 92l12 15-7 3-5-4-7 5-5-5ZM254 78l12 13-8 2-6-4-7 3-2-6Z', WHITE),
      p('M0 142C80 132 220 134 300 140V170H0Z', '#7ecfa0'),
      ...[8, 26, 46, 66, 88, 108, 128, 146, 162, 252, 268, 284].map((x, i) => fir(x, 154, 0.75 + (i % 3) * 0.15, i % 2 ? '#6cc493' : '#5fb887')),
      ...wall(186, 126, 52, 26, '#fff6e2', '#efdfbd', 0.25), ...roof(182, 127, 60, 12, 9), ...tower(212, 114, 13, 152, 18, '#fff6e2', '#efdfbd'), ...windows(3, 190, 133, 6), ...windows(3, 221, 133, 6), box(210, 121, 4, 6, PANE),
      p('M0 156C80 150 220 150 300 156V200H0Z', '#a9e4fb'), p('M150 156h110l-20 20-24-6-22 14-20-16Z', '#c4eefd'),
      p('M176 180h40c-2 8-8 10-20 10s-18-2-20-10Z', '#e2a878'), line('M40 172h30M236 184h30M90 188h24', WHITE),
    ],
  },
  silent: {
    name: 'Bojnický zámok',
    paths: [
      disc(131, 50, 13, '#dfe7fb'), disc(137, 46, 11, '#5a6fa8'),
      ...[[20, 40], [60, 64], [104, 34], [152, 72], [168, 44], [214, 40], [252, 62], [280, 44], [276, 84], [34, 92]].map(([x, y]) => disc(x, y, 1.3, '#c9d5f5')),
      p('M0 154C50 136 100 140 140 150S250 142 300 148V200H0Z', '#4b5f96'),
      ...tower(178, 106, 14, 160, 26, '#7f93c6', '#6f83b8', '#3f5188', '#374879'), ...tower(236, 100, 14, 160, 28, '#7f93c6', '#6f83b8', '#3f5188', '#374879'),
      ...wall(166, 120, 84, 44, '#7488bd', '#667ab0', 0.2), ...roof(163, 121, 90, 16, 9, '#3f5188', '#374879'),
      ...wall(196, 86, 24, 78, '#7f93c6', '#6f83b8'), p('M193 87l5-22h20l5 22Z', '#3f5188'), p('M210 65h8l5 22h-13Z', '#374879'), line('M208 65V55', '#374879'),
      ...tower(162, 114, 15, 166, 24, '#7f93c6', '#6f83b8', '#3f5188', '#374879'), ...tower(254, 114, 15, 166, 24, '#7f93c6', '#6f83b8', '#3f5188', '#374879'),
      box(201, 96, 4, 7, GOLD), box(211, 96, 4, 7, '#54689f'), box(201, 112, 4, 7, '#54689f'), box(211, 112, 4, 7, GOLD), box(176, 128, 4, 7, GOLD), box(186, 128, 4, 7, '#54689f'), box(228, 128, 4, 7, GOLD), box(240, 128, 4, 7, '#54689f'),
      box(160, 124, 4, 7, GOLD), box(252, 124, 4, 7, GOLD), arch(202, 144, 12, 20, '#ffe08a'),
      ...[118, 136, 148, 270, 284].map((x, i) => fir(x, 172, 0.7 + (i % 2) * 0.2, '#43568c')),
      p('M0 168C80 160 220 160 300 168V200H0Z', '#506499'), p('M140 200C150 178 170 170 208 170s60 8 72 30Z', '#5f74ac'), line('M170 184h22M212 188h30', '#8297cb'),
    ],
  },
} satisfies Partial<Record<Mood, { name: string; paths: Path[] }>>

export type SceneMood = keyof typeof drawings
export const sceneMoods = Object.keys(drawings) as SceneMood[]
/** Colours that don't follow their brightness: red roofs, and the night that cuts the moon behind Bojnice Castle. */
const OWN: Record<string, string> = { [TILE]: '#cf4a38', [TILE_D]: '#b03426', '#5a6fa8': backdrop.silent }
/** The landmark for a mood; moods the widget never shows get Bratislava Castle. */
export function sceneOf(mood: Mood): { name: string; paths: Path[] } {
  const { name, paths } = drawings[mood in drawings ? (mood as SceneMood) : 'happy']
  const dye = (hex?: string) => hex && (OWN[hex] ?? recolor(hex, mood === 'silent' ? NIGHT : undefined))
  return { name, paths: (paths as Path[]).map((s) => ({ ...s, fill: dye(s.fill), stroke: dye(s.stroke) })) }
}

const edge = (y: number): Path => ({ d: `M0 ${y}H600v2H0Z`, fill: '#8c0000' })
/** The stitched ribbon the stork stands on. 600 × 16, cut to the width of the widget. */
export const ribbon: Path[] = [
  { d: 'M0 0H600v16H0Z', fill: '#fffdf6' }, edge(0), edge(14),
  // One path each: Android can't read a path of more than 32,767 characters.
  ...Array.from({ length: 30 }, (_, i): Path => ({
    d: stitches(i % 2 ? 'diamond' : 'star', 0.8, 10 + 20 * i, 8), stroke: i % 2 ? '#1a0b0a' : '#c4161c', width: 0.35,
  })),
]
