// Section 3: the east, plus the symbols the whole country shares.
import { C, c, cone, cross, e, fir, flag, g, ground, hill, label, line, many, merlons, onion, p, paving, peak, person, r, roof, row, shadow, sheep, sq, tower, tree, wall, water, win } from './kit.mjs'

const star = (x, y, s, fill = C.white) => p(`M${x} ${y - s}l${s * 0.28} ${s * 0.72} ${s * 0.72} ${s * 0.28}-${s * 0.72} ${s * 0.28}-${s * 0.28} ${s * 0.72}-${s * 0.28}-${s * 0.72}-${s * 0.72}-${s * 0.28} ${s * 0.72}-${s * 0.28}Z`, fill)
const logs = (x, y, w, h, a = C.wood, b = C.woodD, step = 7) => wall(x, y, w, h, a, b, 0.24) + many(Math.floor(h / step), (i) => r(x, y + step * (i + 1) - 1.2, w, 1.3, b))

export default {
  // Suchá Belá: ladder up a waterfall in Slovak Paradise
  s3u1: [
    shadow(110), p('M10 184 16 60l18-34 34-10 24 16 4 152Z', C.rock), p('M68 16l24 16 4 152H66l8-90Z', C.rockD), p('M16 60l18-34 14-4-8 60 6 102H10Z', C.rockL), p('M230 184l-6-120-20-40-34-8-26 18-6 150Z', C.rock), p('M204 24l20 40 6 120h-36l8-90Z', C.rockD), p('M170 16l-26 18-6 150h22l2-90Z', C.rockL),
    p('M92 34h54v150H92Z', '#6f8291'), p('M100 38c-4 50 4 90-6 142h48c-8-44 4-92-2-142Z', C.waterL), line('M108 46c-2 40 4 80-2 126M120 44c2 40-4 80 2 130M131 46c4 40-2 80 2 126', C.white, 4),
    // ladder on the wall of the gorge
    g('translate(160 0) rotate(5 0 100)', line('M-9 34V172M9 34V172', C.woodD, 5), many(10, (i) => r(-9, 42 + i * 13, 18, 5, C.woodL, 2)), g('translate(0 122)', line('M-4 0v18M5-2v12', C.dark, 6), p('M-9-30H9l2 32H-10Z', C.berry), r(-8, -30, 16, 19, C.gold, 4), line('M-7-26l-4-14M7-24l5-10', C.berryD, 5), c(0, -38, 7, C.skin), p('M-8-38c0-13 16-13 16 0Z', C.blueD))),
    line('M194 60q-6 20 0 40t0 40', C.slateD, 2, 'stroke-dasharray="3 4"'), fir(30, 34, 0.7), fir(56, 22, 0.7), fir(186, 24, 0.7), fir(212, 40, 0.8), p('M20 70c8-6 16-4 20 2-6 6-14 6-20-2ZM206 110c8-6 14-2 16 4-6 4-12 4-16-4Z', C.leaf),
    e(118, 180, 72, 10, C.water), line('M80 180h20M130 183h24', C.white, 2.5), c(62, 180, 9, C.rock), c(78, 185, 6, C.rockD), c(176, 182, 8, C.rockD), c(192, 184, 6, C.rock),
  ],
  // Poloniny dark sky, Kolonica observatory
  s3u2: [
    shadow(100), `<clipPath id="k"><rect x="16" y="10" width="208" height="172" rx="26"/></clipPath><g clip-path="url(#k)">`, r(16, 10, 208, 172, '#1d2f55'), p('M16 110C70 90 150 40 200 10h24v40C170 80 100 130 16 160Z', '#34508a'), p('M16 126C80 104 160 52 214 14l10 4C170 60 100 116 16 144Z', '#5b78b8', 'opacity=".7"'),
    many(34, (i) => c(24 + ((i * 53) % 194), 16 + ((i * 37) % 104), 0.9 + (i % 3) * 0.6, i % 5 ? C.white : C.goldL)), star(58, 44, 9, C.goldL), star(178, 74, 7), star(120, 28, 7), line('M150 34l14 8 12-6 14 10M176 36', '#9db7ea', 1.2), c(150, 34, 2.4, C.white), c(164, 42, 2.4, C.white), c(176, 36, 2.4, C.white), c(190, 46, 2.4, C.white),
    p('M16 140c40-26 70-18 100-8s70-14 108 4v50H16Z', '#1c4a45'), many(11, (i) => fir(22 + i * 20, 152 + (i % 3) * 4, 0.8)), p('M16 164c60-16 150-16 208 0v22H16Z', '#2a6b52'),
    wall(82, 122, 66, 44, C.white, C.whiteD, 0.26), r(78, 118, 74, 6, C.stoneD), p('M80 118a35 35 0 0 1 70 0Z', '#e9f1f6'), p('M115 83a35 35 0 0 1 35 35h-18c2-14-6-28-17-35Z', '#b3c5d2'), p('M108 118c0-16 8-28 18-33l12 7c-8 6-12 14-13 26Z', '#15243f'), line('M120 114 136 82', C.slate, 8), line('M134 86l5-10', C.gold, 9), win(94, 140, 12, 26, C.woodD), sq(118, 138, 12, 10, C.goldL), wall(148, 140, 26, 26, C.cream, C.creamD), sq(155, 147, 9, 8, C.goldL), person(60, 170, 0.8, { top: C.berry, legs: C.dark }), person(192, 172, 0.7, { top: C.gold, legs: C.dark }), '</g>',
  ],
  // St Elisabeth's Cathedral, Košice
  s3u3: [
    paving(), wall(72, 92, 122, 80, C.cream, C.creamD, 0.16), p('M66 94 84 42h98l18 52Z', C.tile), p('M160 42h22l18 52h-22Z', C.tileD), many(4, (k) => many(9 - k % 2, (i) => p(`M${84 + i * 11.500 + (k % 2) * 6} ${52 + k * 10}l5-4 5 4-5 4Z`, [C.gold, C.leaf, C.white][(i + k) % 3]))),
    row(4, 104, 106, 18, win, 9, 42, C.slate), many(6, (i) => r(97 + i * 18, 92, 4, 80, C.white) + cone(99 + i * 18, 93, 7, 16, C.white, C.whiteD)),
    // transept gable
    p('M116 172V94l24-34 24 34v78Z', C.white), p('M146 68l18 26v78h-14Z', C.whiteD), c(140, 98, 10, C.slate), many(6, (i) => line(`M140 98l${Math.cos(i * 1.047) * 9} ${Math.sin(i * 1.047) * 9}`, C.goldL, 1.8)), p('M124 172v-34a16 18 0 0 1 32 0v34Z', C.creamD), win(130, 134, 20, 38, C.woodD), cone(116, 95, 8, 20, C.white, C.whiteD), cone(164, 95, 8, 20, C.white, C.whiteD), r(139, 42, 2, 20, C.slate), cone(140, 56, 8, 28, C.slate, C.slateD),
    // Sigismund tower (tall) and Matthias tower (short)
    wall(38, 62, 30, 110, C.white, C.whiteD), r(34, 60, 38, 4, C.stoneD), wall(42, 40, 22, 21, C.white, C.whiteD), onion(53, 40, 24), r(52, 6, 2, 10, C.goldD), win(47, 72, 12, 26, C.slate), c(53, 112, 7, C.goldD), c(53, 112, 5, C.white), line('M53 108v4l3 1', C.dark, 1.4), win(49, 44, 8, 14, C.slate), win(47, 130, 12, 20, C.slate),
    wall(186, 84, 26, 88, C.white, C.whiteD), r(182, 82, 34, 4, C.stoneD), cone(199, 83, 30, 22, C.slate, C.slateD), win(193, 94, 11, 24, C.slate), win(193, 134, 11, 20, C.slate),
  ],
  // Warhol museum: soup cans and an umbrella
  s3u4: [
    paving(), many(9, (i) => r(28 + i * 20.500, 66, 20.500, 72, [C.berry, C.gold, C.blue, '#8fa3b3', C.ember, C.berry, C.gold, '#8fa3b3', C.blue][i])), many(9, (i) => p(`M${42 + i * 20.500} 66h6.500v72h-6.500Z`, C.dark, 'opacity=".14"')), r(24, 60, 192, 7, C.white), r(28, 138, 184, 30, C.slateD), many(8, (i) => r(33 + i * 22.500, 142, 17, 26, C.glass, 1)), r(108, 142, 24, 26, C.dark), r(84, 40, 72, 20, C.white, 3), label(120, 55, 14, C.dark, 'WARHOL'),
    ...[[42, 1], [194, 1]].map(([x]) => g(`translate(${x} 184)`, r(-18, -56, 36, 54, C.white), r(-18, -56, 36, 28, C.berry), p('M8-56h10v54H8Z', C.dark, 'opacity=".14"'), e(0, -2, 18, 5, C.white), e(0, -56, 18, 5, C.stone), e(0, -56, 14, 3.4, C.stoneD), c(0, -28, 8, C.gold), c(0, -28, 5, C.goldL), line('M-11-43q3-4 5 0t5 0 5 0 5 0', C.white, 2.6), line('M-10-12h20', C.berry, 3))),
    // the bronze figure
    e(120, 182, 20, 5, C.stoneD), p('M110 180v-34h20v34h-8v-24h-4v24Z', C.bronzeD), p('M108 150c0-22 4-28 12-28s12 6 12 28Z', C.bronze), c(120, 113, 8, C.bronze), p('M110 112c0-14 20-14 20 0-6-5-14-5-20 0Z', '#d8c08c'), line('M130 130l8-8V90', C.bronzeD, 4), p('M106 96c4-20 18-28 32-28s28 8 32 28c-6-5-10-5-16 0-5-5-11-5-16 0-5-5-11-5-16 0-6-5-10-5-16 0Z', C.dark), p('M138 68c14 0 28 8 32 28-6-5-10-5-16 0-3-12-8-22-16-28Z', C.slate),
  ],
  // Košice Peace Marathon runner
  s3u5: [
    paving(), tree(24, 172, 1.4), tree(216, 172, 1.4), p('M78 184l8-58h68l8 58Z', C.stone), p('M136 126h18l8 58h-20Z', C.stoneD), r(80, 120, 80, 8, C.whiteD), r(96, 142, 44, 18, C.goldD, 2), label(118, 155.5, 13, C.white, '1924'),
    line('M122 74l18 16-6 26 10 2', C.bronzeD, 10), line('M116 76l-16 18-22 4-4-8', C.bronze, 10), p('M106 34c4-6 24-6 28 0l-4 44c-6 4-16 4-20 0Z', C.bronze), p('M124 30c6 1 9 2 10 4l-4 44c-3 2-6 3-9 3 5-16 6-36 3-51Z', C.bronzeD), p('M108 66h24l2 16c-8 5-20 5-28 0Z', C.white), p('M124 66h8l2 16c-4 2-7 3-11 3Z', C.whiteD), line('M108 40 92 54l-12-10', C.bronze, 8), line('M130 38l16-10 10-20', C.bronzeD, 8), c(121, 20, 10, C.bronze), p('M121 10a10 10 0 0 1 0 20c5-5 5-15 0-20Z', C.bronzeD), p('M111 18c0-12 18-12 21-2-8-1-14 0-21 2Z', C.bronzeD),
    line('M156 8c6-2 10-6 12-10', C.leafD, 2), ...[[160, 4], [166, 1], [163, 9], [154, 2]].map(([x, y]) => e(x, y + 2, 4, 2.2, C.leaf)), line('M46 60h22M38 76h20M50 92h14', C.stone, 4), many(5, (i) => r(14 + i * 12, 186, 6, 4, C.white)), many(5, (i) => r(172 + i * 12, 186, 6, 4, C.white)),
  ],
  // Kráľova hoľa: broad bare summit with the transmitter
  s3u6: [
    shadow(112), p('M0 160c40-30 70-26 100-10s90-20 140 10v24H0Z', '#a9cdb5'), p('M4 186C40 150 70 112 112 106h40c34 10 56 44 84 80-30 6-202 6-232 0Z', '#9ccf7a'), p('M152 106c34 10 56 44 84 80-24 5-70 6-110 6 40-26 44-60 26-86Z', '#76b160'), p('M70 134c10-6 20-4 26 2-10 6-20 4-26-2ZM160 126c10-4 18 0 22 6-10 2-18 0-22-6ZM110 124c8-4 16-2 20 2-8 4-16 2-20-2Z', C.white),
    line('M131 30 88 108M133 30l44 78M132 58l-26 50M132 58l27 50', C.stoneD, 1.4), many(8, (i) => p(`M${129.500 - i * 0.5} ${20 + i * 11}h${5 + i}l.5 11h-${6 + i}Z`, i % 2 ? C.white : C.berry)), r(131, 6, 2.4, 16, C.slateD), c(132, 6, 3, C.berry), line('M144 24q6 6 0 12M150 19q10 11 0 22M120 24q-6 6 0 12M114 19q-10 11 0 22', C.blueD, 2.6),
    wall(108, 92, 48, 18, C.white, C.whiteD), r(105, 89, 54, 4, C.slateD), row(5, 113, 97, 8, sq, 5, 6, C.slate), p('M8 186c10-22 40-30 62-20 20-8 40 4 50 20Z', C.fir), p('M130 188c10-20 34-26 50-14 20-10 44-2 54 12-24 5-74 6-104 2Z', C.firD), fir(36, 178, 0.8), fir(204, 180, 0.8), fir(66, 182, 0.7),
    g('translate(98 150)', line('M0 0q8-14 26-14', '#f3e2b8', 3, 'stroke-dasharray="4 5"')), person(88, 152, 0.6, { top: C.berry, legs: C.dark, hat: C.gold }),
  ],
  // Krásna Hôrka: round bastions spiralling up a cone
  s3u7: [
    shadow(112), p('M6 186C50 178 70 126 90 104h64c20 26 38 72 80 82-30 6-198 6-228 0Z', C.grass), p('M154 104c20 26 38 72 80 82-24 5-70 6-112 6 40-20 48-54 32-88Z', C.grassD),
    wall(92, 62, 62, 44, C.white, C.whiteD, 0.25), roof(88, 64, 70, 18, C.shingle, C.shingleD), row(5, 98, 72, 11, sq, 5, 8, C.slate), row(5, 98, 86, 11, sq, 5, 8, C.slate), wall(112, 40, 24, 30, C.white, C.whiteD), cone(124, 41, 32, 20, C.shingle, C.shingleD), win(120, 48, 7, 12, C.slate), flag(124, 23),
    wall(66, 80, 28, 52, C.cream, C.creamD), r(63, 78, 34, 4, C.sandD), cone(80, 79, 34, 16, C.shingle, C.shingleD), win(77, 88, 6, 10), wall(150, 74, 32, 58, C.cream, C.creamD), r(147, 72, 38, 4, C.sandD), cone(166, 73, 40, 18, C.shingle, C.shingleD), win(158, 84, 6, 11), win(168, 84, 6, 11),
    wall(76, 108, 92, 28, C.cream, C.creamD, 0.2), merlons(76, 108, 92, 11, C.cream, 5), row(5, 92, 116, 14, sq, 4, 7), wall(52, 122, 26, 28, C.cream, C.creamD), merlons(52, 122, 26, 4, C.cream), wall(168, 124, 28, 26, C.sand, C.sandD), merlons(168, 124, 28, 4, C.sand), win(110, 118, 14, 18, C.woodD), p('M50 148c40-12 108-12 148 0l6 10c-44-12-118-12-160 0Z', C.sandD),
    line('M118 186c-40-6 10-16-22-32', '#f3e2b8', 6), tree(38, 182, 0.8), tree(60, 176, 0.7), tree(186, 178, 0.8), tree(210, 184, 0.7), tree(152, 180, 0.6),
  ],
  // Mariánska hora: the basilica above Levoča, pilgrims below
  s3u8: [
    hill(122), many(9, (i) => (i > 2 && i < 6 ? '' : fir(26 + i * 24, 158 - (4 - Math.abs(4 - i)) * 8, 0.9))),
    wall(94, 78, 84, 48, '#ffe6a8', '#f0c871', 0.18), roof(88, 80, 96, 26, C.slate, C.slateD), row(4, 108, 88, 16, win, 8, 26, C.slate), p('M150 126V74l15-16 15 16v52Z', '#ffe6a8'), p('M165 58l15 16v52h-12Z', '#f0c871'), p('M147 76l18-22 18 22-4 3-14-17-14 17Z', C.slateD), c(165, 82, 6, C.slate), win(159, 98, 12, 28, C.woodD), cone(130, 56, 12, 22, C.slate, C.slateD),
    wall(68, 60, 28, 66, '#ffe6a8', '#f0c871'), r(64, 58, 36, 4, C.cream), p('M64 60l5-14h26l5 14Z', C.slate), cone(82, 48, 26, 40, C.slate, C.slateD), cross(82, 9, 5), win(77, 68, 10, 20, C.slate), win(75, 100, 14, 26, C.woodD),
    line('M120 188c-50-8 40-18 0-32-14-6-28-10-34-26', '#f3e2b8', 8),
    ...[[124, 184, C.berry], [108, 176, C.blueD], [130, 170, C.gold], [116, 160, C.leafD], [100, 152, C.berry]].map(([x, y, t], i) => person(x, y, 0.62 - i * 0.05, { top: t, legs: C.dark, hat: i % 2 ? C.woodD : C.dark })), g('translate(140 184)', r(-1, -34, 2, 34, C.woodD), p('M-9-34h18v16l-9-4-9 4Z', C.blueD), cross(0, -21, 4)),
  ],
  // Grassalkovich Palace
  s3u9: [
    ground(), wall(20, 92, 200, 66, C.white, C.whiteD, 0.1), roof(16, 94, 74, 24, C.slate, C.slateD), roof(150, 94, 74, 24, C.slate, C.slateD), r(20, 122, 200, 3, C.stone), row(4, 28, 100, 14, win, 8, 17, C.slate), row(4, 28, 131, 14, win, 8, 17, C.slate), row(4, 160, 100, 14, win, 8, 17, C.slate), row(4, 160, 131, 14, win, 8, 17, C.slate),
    wall(82, 80, 76, 78, '#fff8ea', '#ecd9b0', 0.2), p('M78 82c2-24 16-34 42-34s40 10 42 34Z', C.slate), p('M120 48c26 0 40 10 42 34h-26c2-14-4-28-16-34Z', C.slateD), p('M96 80V66c10-10 38-10 48 0v14Z', '#fff8ea'), p('M132 60c5 1 9 3 12 6v14h-14Z', '#ecd9b0'), c(120, 70, 6, C.gold), r(78, 79, 84, 4, C.stone), many(3, (i) => win(91 + i * 22, 90, 13, 26, C.slate)), r(84, 118, 72, 4, C.stone), many(3, (i) => win(91 + i * 22, 128, 13, 30, C.woodD)),
    // presidential standard kept small
    r(119.300, 22, 1.500, 28, C.slateD), p('M121 22h20v13h-20Z', C.berry), r(129, 24, 2, 9, C.white), r(127, 25.500, 6, 1.600, C.white), r(126, 28.500, 8, 1.600, C.white),
    line('M14 158h212', C.dark, 2), many(28, (i) => (i > 11 && i < 16 ? '' : r(16 + i * 7.600, 152, 1.800, 22, C.dark))), line('M14 172h90M136 172h90', C.dark, 2), r(100, 146, 7, 30, C.stone), r(133, 146, 7, 30, C.stone), c(103.500, 144, 4, C.gold), c(136.500, 144, 4, C.gold),
    p('M108 174h24l14 14H94Z', '#efe0c4'), ...[[64, C.blueD], [176, C.blueD]].map(([x, t]) => person(x, 186, 0.75, { top: t, legs: C.dark, hat: C.berry })), many(8, (i) => c(24 + i * 5, 182, 2, i % 2 ? C.berry : C.gold)), many(6, (i) => c(192 + i * 5, 182, 2, i % 2 ? C.berry : C.gold)),
  ],
  // Morské oko, Vihorlat: beech forest and Sninský kameň mirrored
  s3u10: [
    shadow(110), p('M8 130C30 80 60 62 92 66l14-16h30l12 16c40-6 70 20 84 64Z', '#7fc46d'), p('M148 66c40-6 70 20 84 64h-62c4-30-4-52-22-64Z', '#57a553'), p('M94 66l12-20h8l4 6h16l12 14Z', C.rock), p('M118 52h16l12 14h-20Z', C.rockD),
    many(15, (i) => tree(16 + i * 15, 140 - (i % 3) * 5, 1.050 + (i % 2) * 0.15, ['#f2a53c', C.leaf, '#e8783a', '#ffcf4a'][i % 4], ['#d9852a', C.leafD, '#c95c26', '#e0a92c'][i % 4])),
    p('M6 142c70-10 158-10 228 0 4 22-14 42-114 44C20 184 2 164 6 142Z', '#1f8fa8'), p('M30 144c10 16 30 24 62 22l14 10h30l12-10c30 2 52-8 62-22Z', '#4bb58c', 'opacity=".55"'), many(9, (i) => e(28 + i * 23, 147, 8, 5, ['#f2a53c', C.leaf, '#e8783a', '#ffcf4a'][i % 4])), line('M24 158h28M92 172h30M168 162h34M130 180h20', '#a7e3e6', 2.500),
    e(20, 160, 9, 5, C.rock), e(32, 168, 7, 4, C.rockD), e(216, 162, 9, 5, C.rockD), e(206, 170, 6, 3.500, C.rock), line('M186 176h34', C.woodD, 5), line('M192 176v9M210 176v7', C.woodD, 3), person(200, 175, 0.75, { top: C.gold, legs: C.dark, hat: C.berry }),
  ],
  // Wooden church of St Nicholas, Bodružal
  s3u11: [
    p('M0 170c50-50 190-50 240 0Z', '#a9d9b0'), ground(), tree(22, 176, 1.500), fir(222, 174, 1.500),
    logs(38, 124, 44, 46), p('M30 126l12-24h36l12 24Z', C.shingle), p('M70 102h8l12 24H76Z', C.shingleD), logs(78, 106, 60, 64), p('M70 108l16-28h44l16 28Z', C.shingle), p('M118 80h12l16 28h-20Z', C.shingleD), logs(136, 78, 52, 92), p('M128 80l12-24h44l12 24Z', C.shingle), p('M172 56h12l12 24h-18Z', C.shingleD),
    p('M124 130h76l10 14h-94Z', C.shingle), p('M186 130h14l10 14h-20Z', C.shingleD), line('M36 114h48M76 98h64M134 70h56M122 137h82', C.shingleD, 1.500),
    ...[[60, 102, 15], [108, 80, 19], [162, 56, 23]].map(([x, y, w]) => r(x - w * 0.3, y - w * 0.4, w * 0.6, w * 0.5, C.wood) + onion(x, y - w * 0.3, w, C.shingle, C.shingleD) + r(x - 0.9, y - w * 1.950 - 5, 1.800, 9, C.gold) + r(x - 3.500, y - w * 1.950 - 2.500, 7, 1.600, C.gold) + r(x - 2.500, y - w * 1.950 + 0.500, 5, 1.400, C.gold)),
    win(152, 146, 18, 24, C.dark), sq(96, 122, 9, 9, C.goldL), sq(118, 122, 9, 9, C.goldL), sq(56, 138, 8, 8, C.goldL), sq(157, 98, 10, 10, C.dark), r(34, 168, 158, 6, C.stone), many(9, (i) => p(`M${14 + i * 25} 184v-10l3-4 3 4v10Z`, C.woodL)), line('M12 178h212', C.woodL, 2),
  ],
  // Dukla memorial
  s3u12: [
    ground(), many(10, (i) => fir(14 + i * 23.500, 158 + (i % 2) * 5, 1.350 + (i % 3) * 0.2)), p('M58 176h124l10 8H48Z', C.stoneD), r(66, 162, 108, 14, C.stone), many(9, (i) => r(70 + i * 11.500, 165, 8, 4, C.stoneD, 1.500)),
    p('M92 162c2-50 10-108 20-134 4-8 12-8 16 0 10 26 18 84 20 134Z', C.stone), p('M121 22c3 0 5 2 7 6 10 26 18 84 20 134h-24c4-46 3-100-3-140Z', C.stoneD), many(9, (i) => many(3, (j) => r(104 - i * 1 + j * (9 + i * 0.8) + (i % 2) * 3, 48 + i * 12, 8, 5, j > 1 ? '#8696a3' : '#acb8c1', 2))), p('M108 162v-22a12 12 0 0 1 24 0v22Z', C.dark), p('M120 160c-8 0-9-9-4-14 1 4 3 4 3 1 0-5 0-6 3-10 2 5 6 7 6 14 0 5-3 9-8 9Z', C.ember), p('M120 160c-4 0-5-4-2-7 2 1 3-1 3-4 4 5 4 11-1 11Z', C.goldL),
    ...[[40, 0], [200, 0]].map(([x]) => r(x - 2, 158, 4, 22, C.white) + r(x - 7, 163, 14, 4, C.white) + r(x + 0.5, 158, 1.500, 22, C.whiteD)), ...[[26, 184], [214, 184]].map(([x, y]) => r(x - 1.500, y - 18, 3, 18, C.white) + r(x - 5.500, y - 14, 11, 3, C.white)),
    ...[[96, 180], [108, 183], [120, 181], [132, 183], [144, 180]].map(([x, y]) => c(x, y, 3.800, C.berry) + c(x, y, 1.500, C.dark)), line('M90 187q30 5 60 0', C.leafD, 4),
  ],
  // Dunajec rafts, Červený Kláštor, Tri koruny
  s3u13: [
    shadow(110), p('M20 150 58 80l14 10 16-40 14 16 16-32 16 26 14-12 18 48 14-6 34 60Z', C.rockL), p('M118 34l16 26 14-12 18 48 14-6 34 60h-70l-14-70Z', C.rockD), p('M8 152c30-24 60-22 90-12s90-22 134 12v12H8Z', C.fir), many(6, (i) => fir(20 + i * 15, 150 - (i % 2) * 5, 0.8)),
    wall(150, 110, 62, 38, C.white, C.whiteD, 0.2), roof(146, 112, 70, 20), row(4, 157, 122, 13, sq, 6, 9, C.slate), wall(166, 78, 20, 70, C.white, C.whiteD), p('M162 80l14-22 14 22Z', C.tile), p('M176 58l14 22h-14Z', C.tileD), win(172, 88, 7, 12), cross(176, 60, 5),
    water(152), g('translate(34 170)', many(5, (i) => p(`M${-10 + i * 2} ${-9 + i * 4}h140l12-5-4 9H${-6 + i * 2}Z`, i % 2 ? C.woodL : C.wood)), ...[[44, C.berry], [62, C.gold], [80, C.leaf], [98, C.blueD]].map(([x, t]) => p(`M${x - 7} -2c0-13 14-13 14 0v6h-14Z`, t) + c(x, -15, 5, C.skin) + p(`M${x - 6} -15c0-9 12-9 12 0Z`, C.woodD)),
      // goral raftsmen: blue embroidered waistcoats, black hats
      ...[[12, 1], [124, -1]].map(([x, d]) => g(`translate(${x} 4)`, r(-5, -16, 4, 16, C.white), r(1, -16, 4, 16, C.white), p('M-7-36H7l2 22H-9Z', C.blueD), p('M-2-36h4v22h-4Z', C.white), many(3, (i) => c(-5, -31 + i * 6, 1.200, C.berry) + c(5, -31 + i * 6, 1.200, C.berry)), line(`M${6 * d}-32L${15 * d}-22`, C.white, 4), c(0, -43, 6, C.skin), e(0, -47, 11, 2.600, C.dark), p('M-6-47c0-9 12-9 12 0Z', C.dark), line(`M${13 * d}-52L${20 * d} 16`, C.woodD, 2.600)))),
  ],
  // First Slovak Gymnasium, Revúca
  s3u14: [
    paving(), wall(34, 96, 172, 72, '#ffe3b0', '#eec383', 0.16), p('M24 98l22-46h148l22 46Z', C.tile), p('M176 52h18l22 46h-24Z', C.tileD), ...[70, 170].map((x) => wall(x - 9, 68, 18, 18, C.white, C.whiteD) + cone(x, 69, 26, 13, C.tile, C.tileD) + sq(x - 4, 73, 8, 10, C.slate)), r(34, 94, 172, 4, C.white),
    p('M96 98c4-22 14-30 24-30s20 8 24 30Z', C.white), p('M120 68c10 0 20 8 24 30h-18c2-12 0-22-6-30Z', C.whiteD), c(120, 84, 6, C.goldD), row(3, 44, 108, 18, win, 11, 26, C.slate), row(3, 150, 108, 18, win, 11, 26, C.slate), many(3, (i) => r(42 + i * 18, 136, 15, 3, C.white) + r(148 + i * 18, 136, 15, 3, C.white)), r(98, 104, 44, 64, C.white), win(106, 116, 28, 52, C.woodD), r(119, 118, 2, 50, C.dark), r(34, 160, 64, 8, C.stone), r(142, 160, 64, 8, C.stone),
    // school things
    g('translate(48 184)', r(-22, -8, 44, 8, C.berry, 2), r(-22, -6, 40, 4, C.white), r(-18, -16, 40, 8, C.blueD, 2), r(-14, -14, 36, 4, C.white), r(-20, -24, 38, 8, C.leaf, 2), r(-20, -22, 34, 4, C.white)), g('translate(196 184)', p('M-16-18c0 24 32 24 32 0Z', C.dark), r(-10, -3, 20, 4, C.dark, 1), line('M4-18C6-40 14-50 24-56', C.white, 5), line('M4-18C6-40 14-50 24-56', C.stone, 1.200), r(-18, -21, 36, 4, C.slateD, 2)), r(96, 176, 48, 6, C.stone),
  ],
  // Herľany geyser
  s3u15: [
    ground(), tree(28, 170, 1.900), tree(212, 170, 1.900), tree(58, 160, 1.400), tree(184, 160, 1.400),
    p('M112 160C114 100 106 60 92 40c-10-14-26-10-26 4 4-18 20-24 32-16 0-14 14-24 22-24s22 10 22 24c12-8 28-2 32 16 0-14-16-18-26-4-14 20-22 60-20 120Z', C.waterL), p('M116 160c2-56 2-100 4-140 4 40 4 84 6 140Z', C.white), line('M104 60C96 44 84 42 78 58M136 60c8-16 20-18 26-2M108 40c-2-12-10-16-18-10M132 40c2-12 10-16 18-10', C.white, 4),
    ...[[64, 62], [58, 80], [176, 62], [182, 82], [72, 98], [168, 100], [84, 74], [156, 76], [96, 116], [144, 118], [50, 100], [190, 104]].map(([x, y], i) => p(`M${x} ${y - 6}c5 7 4 11 0 11s-5-4 0-11Z`, i % 2 ? C.water : C.waterL)),
    e(120, 170, 56, 13, C.stoneD), e(120, 166, 56, 12, C.stone), e(120, 165, 46, 8.500, C.water), line('M88 165h16M138 167h18', C.white, 2.500), many(9, (i) => r(70 + i * 11.500, 172 + Math.sin((i / 8) * Math.PI) * 6, 8, 4, '#8696a3', 2)), person(44, 186, 0.9, { top: C.berry, legs: C.dark, extra: line('M6-30l9-12', C.berryD, 4) }), person(200, 186, 0.8, { top: C.gold, legs: C.navy, hat: C.woodD }),
  ],
  // Chmaroš viaduct: nine arches
  s3u16: [
    shadow(112), p('M4 120C40 70 80 60 120 74s80-20 116 40v60H4Z', '#8ecb93'), many(12, (i) => fir(14 + i * 19.500, 112 + (i % 3) * 5 - Math.sin((i / 11) * Math.PI) * 10, 0.9)), p('M4 150c60 24 172 24 232 0l-2 36c-30 6-200 6-230 0Z', C.grass), p('M120 168c44 0 90-6 116-18l-2 36c-20 4-70 5-114 5 20-8 16-18-2-23Z', C.grassD),
    `<path fill="${C.stone}" fill-rule="evenodd" d="M6 104h228v14l-4 34-10 8H20l-10-8-4-34Z ${many(9, (i) => { const x = 14 + i * 24, b = 162 + Math.sin(((i + 0.5) / 9) * Math.PI) * 16; return `M${x} ${b}v${-(b - 126)}a9.500 10 0 0 1 19 0v${b - 126}Z ` })}"/>`,
    many(10, (i) => r(9.500 + i * 24 - 5 + 0.500, 126, 4.500, 34 + Math.sin((i / 9) * Math.PI) * 16, C.stone) + r(9.500 + i * 24 - 0.500, 122, 2.500, 38 + Math.sin((i / 9) * Math.PI) * 16, C.stoneD)), many(9, (i) => `<path d="M${14 + i * 24} 126a9.500 10 0 0 1 19 0" fill="none" stroke="${C.white}" stroke-width="2.500"/>`), r(2, 100, 236, 6, C.white), r(2, 105, 236, 3, C.stoneD),
    g('translate(78 98)', r(0, -22, 92, 18, C.berry, 5), r(0, -10, 92, 4, C.goldL), r(74, -22, 18, 18, C.berryD, 5), many(6, (i) => r(8 + i * 12, -19, 8, 7, C.glass, 1)), r(82, -19, 7, 7, C.glass, 1), many(4, (i) => c(12 + i * 23, -2, 4, C.dark))), p('M96 190c20-8 8-14 26-20h12c-6 8 6 12 0 20Z', C.water),
  ],
  // Bryndzové halušky
  s3u17: [
    shadow(100), e(116, 150, 98, 34, C.woodD), e(116, 145, 98, 34, C.woodL), e(116, 143, 84, 27, C.wood), p('M42 142c-4-18 14-20 20-26 4-14 20-10 28-16 10-12 30-10 38-2 12-4 24 2 28 12 14 2 18 12 24 18 8 8 8 14 4 18-10 18-132 18-142-4Z', '#f7ecd2'), p('M42 142c4 22 134 22 142 4 2-3 3-6 1-10-20 16-110 20-143 6Z', '#dfcda0'),
    many(38, (i) => { const a = i * 2.4, q = Math.sqrt(i / 38), x = 114 + Math.cos(a) * q * 62, y = 130 + Math.sin(a) * q * 20 - (1 - q) * 14; return g(`translate(${x} ${y}) rotate(${(i * 47) % 180})`, `<rect x="-9" y="-4.500" width="18" height="9" rx="4.500" fill="${i % 3 ? '#fffaf0' : '#f3e5c3'}"/>`, r(-6, 1, 12, 2, '#e4d3a8', 1)) }),
    ...[[96, 108, 10], [110, 100, -20], [126, 104, 30], [138, 112, -8], [104, 118, 50], [120, 116, 0], [134, 124, 20], [90, 122, -30], [150, 124, 40], [114, 128, 15]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, r(-6, -5, 12, 10, '#b9442c', 2), r(-6, -5, 12, 3.500, '#f0a35e', 1.500), r(-6, 2, 12, 3, '#7d2816', 1.500))), ...[[84, 112], [128, 94], [146, 116], [100, 134], [140, 134], [72, 128], [160, 134]].map(([x, y], i) => g(`translate(${x} ${y}) rotate(${i * 40})`, r(-3.500, -1.500, 7, 3, C.leaf, 1.500))),
    line('M88 84q-6-9 0-17t0-17M116 78q-6-9 0-17t0-17M144 84q-6-9 0-17t0-17', C.whiteD, 4.500), g('translate(212 140) rotate(14)', r(-3.500, -12, 7, 58, C.woodL, 3.500), e(0, -26, 11, 17, C.woodL), e(0, -26, 7.500, 12.500, C.wood)),
  ],
  // Venus of Moravany
  s3u18: [
    shadow(84), p('M62 186l8-30h100l8 30Z', C.slate), p('M146 156h24l8 30h-26Z', C.slateD), r(62, 150, 116, 9, C.dark, 3), r(90, 164, 60, 13, C.goldD, 2), label(120, 174, 10, C.white, '7,5 cm'),
    c(120, 84, 76, '#fff1d6'), c(120, 84, 62, '#ffe7b8'),
    // stylised ivory figure, as in the museum silhouette
    p('M112 22c5-3 11-3 16 0 3 5 14 5 18 14 5 12 0 24-3 32 9 10 13 24 8 38-4 14-11 26-16 44h-30c-5-18-12-30-16-44-5-14-1-28 8-38-3-8-8-20-3-32 4-9 15-9 18-14Z', '#e9b873'), p('M124 20c2 0 3 1 4 2 3 5 14 5 18 14 5 12 0 24-3 32 9 10 13 24 8 38-4 14-11 26-16 44h-15c14-30 20-60 12-84 4-18 0-34-8-46Z', '#c68d47'),
    line('M100 78c12 10 28 10 40 0M98 104c14 10 30 10 44 0M120 112v38', '#a9733a', 2.600), line('M106 44c-3 8-2 14 1 20', '#f8d9a4', 3.500), ...[[34, 56], [206, 60], [44, 116], [200, 118]].map(([x, y]) => star(x, y, 7, C.gold)),
  ],
  // Ochtinská Aragonite Cave
  s3u19: [
    shadow(100), p('M20 184C10 120 24 44 66 26c40-16 82-12 116 4 38 20 46 92 36 154Z', '#6b3f2c'), p('M36 178C28 122 38 60 74 42c32-14 66-12 94 2 32 18 40 78 32 134Z', '#93573a'), p('M52 172c-6-40 2-94 30-112 26-12 54-10 76 2 28 16 36 66 28 110Z', '#b5744b'),
    // sprays of needles growing out of the rock
    ...[[120, 176, 58, -90, 1], [62, 172, 40, -70, 0], [180, 172, 40, -110, 0], [40, 112, 34, -5, 0], [200, 108, 34, 185, 0], [84, 48, 36, 80, 1], [156, 48, 36, 100, 0], [120, 42, 26, 90, 1]].map(([x, y, l, a, t]) => g(`translate(${x} ${y}) rotate(${a})`, many(13, (i) => { const k = (i - 6) * 13, m = l * (1 - Math.abs(i - 6) * 0.055) * (i % 2 ? 0.8 : 1); return g(`rotate(${k})`, p(`M0-3 ${m} 0 0 3Z`, i % 2 ? '#ffe3bd' : C.white)) }), c(0, 0, 7, t ? '#ffe9c4' : '#f6d3a4'))),
    // one curled spiral helictite
    line('M66 116c16-4 30 4 28 16-2 10-16 10-16 1 0-5 7-6 8-2M176 116c-16-6-32 2-30 14 2 10 16 9 15 1 0-5-7-5-8-1', C.white, 4),
    star(118, 98, 8, C.goldL), star(98, 88, 5), star(146, 88, 5), star(172, 138, 4), star(66, 140, 4),
    p('M20 184c30-12 60-10 100-8s70-4 100 8Z', '#54301f'),
  ],
  // Gingerbread heart
  s3u20: [
    shadow(70), line('M78 44C84 2 156 2 162 44', C.berryD, 7), line('M78 42C84 0 156 0 162 42', C.berry, 5),
    p('M120 180C62 144 26 114 26 76 26 48 47 32 70 32c23 0 41 13 50 32 9-19 27-32 50-32 23 0 44 16 44 44 0 38-36 68-94 104Z', '#7d3d1b', 'transform="translate(0 6)"'), p('M120 180C62 144 26 114 26 76 26 48 47 32 70 32c23 0 41 13 50 32 9-19 27-32 50-32 23 0 44 16 44 44 0 38-36 68-94 104Z', '#b5652f'),
    // piped icing: a row of dots following the edge
    ...['', 'transform="matrix(-1 0 0 1 240 0)"'].map((flip) => `<path ${flip} d="M120 163C70 131 41 106 41 77 41 58 55 46 71 46c20 0 37 13 49 34" pathLength="200" fill="none" stroke="${C.white}" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="0.01 9.999"/>`),
    // "Z lásky" (with love) as outlines, so it looks the same on every device
    p('M72.5 113.7 83.9 99.5H85.4Q86.6 100.5 86.6 102.1Q86.6 102.9 86.3 103.5Q86 104.2 85.4 104.9L74.1 119H72.3Q71.9 118.6 71.6 117.9Q71.2 117.3 71.2 116.4Q71.2 115.7 71.6 115Q72 114.3 72.5 113.7ZM73 119 75.2 115H86.3Q86.5 115.3 86.7 115.8Q86.8 116.3 86.8 116.9Q86.8 118 86.4 118.5Q85.9 119 85.1 119ZM84.5 99.5 82.7 103.5H72.1Q71.9 103.2 71.7 102.7Q71.5 102.2 71.5 101.6Q71.5 100.5 72 100Q72.5 99.5 73.3 99.5ZM96.3 110.6 101.1 110.6V119Q100.8 119 100.2 119.1Q99.6 119.2 99 119.2Q97.6 119.2 97 118.8Q96.3 118.3 96.3 117ZM101.1 113.1 96.3 113V98.2Q96.6 98.1 97.2 98Q97.8 97.9 98.5 97.9Q99.9 97.9 100.5 98.4Q101.1 98.8 101.1 100.1ZM111.3 116Q112 116 112.7 115.8Q113.4 115.7 113.8 115.5V112.4L111.1 112.7Q110 112.7 109.4 113.1Q108.7 113.5 108.7 114.3Q108.7 115 109.3 115.5Q109.9 116 111.3 116ZM111.1 103.2Q114.4 103.2 116.4 104.5Q118.4 105.9 118.4 108.9V116.1Q118.4 116.9 118 117.4Q117.5 117.9 116.9 118.3Q116 118.8 114.5 119.2Q113.1 119.5 111.3 119.5Q108 119.5 106.1 118.2Q104.1 117 104.1 114.4Q104.1 112.2 105.5 111.1Q106.8 109.9 109.5 109.6L113.8 109.2V108.8Q113.8 107.7 112.9 107.2Q112.1 106.8 110.5 106.8Q109.3 106.8 108.1 107Q106.9 107.3 106 107.7Q105.6 107.5 105.4 106.9Q105.1 106.4 105.1 105.9Q105.1 104.5 106.5 103.9Q107.5 103.5 108.7 103.3Q109.9 103.2 111.1 103.2ZM110.1 98.9 113.3 95.4Q114.8 95.4 115.5 96.1Q116.2 96.7 116.2 97.5Q116.2 98.1 115.9 98.6Q115.6 99 115 99.6L111.9 102.2Q110.7 102.2 110.1 101.6Q109.4 101 109.4 100.3Q109.4 100 109.6 99.7Q109.7 99.3 110.1 98.9ZM134.5 114.5Q134.5 116.9 132.7 118.2Q131 119.5 127.6 119.5Q125 119.5 123.3 118.7Q121.6 118 121.6 116.5Q121.6 115.8 121.9 115.3Q122.2 114.8 122.6 114.5Q123.5 115 124.7 115.5Q125.9 115.9 127.4 115.9Q129.8 115.9 129.8 114.6Q129.8 114 129.4 113.7Q128.9 113.3 128 113.1L126.6 112.8Q124.1 112.3 122.8 111.1Q121.5 110 121.5 108Q121.5 105.8 123.4 104.5Q125.2 103.1 128.2 103.1Q129.8 103.1 131 103.4Q132.3 103.8 133 104.4Q133.8 105 133.8 105.9Q133.8 106.5 133.5 107Q133.2 107.5 132.8 107.8Q132.5 107.6 131.8 107.3Q131.1 107.1 130.2 106.9Q129.4 106.8 128.6 106.8Q127.5 106.8 126.8 107.1Q126.2 107.4 126.2 108Q126.2 108.5 126.6 108.7Q126.9 109 127.9 109.3L129.1 109.6Q132 110.2 133.2 111.4Q134.5 112.6 134.5 114.5ZM144.3 112.9 140.9 110.7 148.1 103.4Q149.5 103.4 150.4 104Q151.3 104.7 151.3 105.7Q151.3 106.5 150.7 107.1Q150.1 107.8 148.9 108.8ZM141 111.4 144.8 109.7 151.9 116.5Q151.8 117.8 151.1 118.5Q150.5 119.3 149.3 119.3Q148.4 119.3 147.7 118.8Q147 118.4 146.2 117.4ZM137.5 110.5 142.2 110.6V119Q141.9 119 141.3 119.1Q140.8 119.2 140.1 119.2Q138.7 119.2 138.1 118.8Q137.5 118.3 137.5 117ZM142.2 113.1 137.5 113V98.2Q137.8 98.1 138.4 98Q138.9 97.9 139.6 97.9Q141 97.9 141.6 98.4Q142.2 98.8 142.2 100.1ZM157.2 115.2Q156.7 114.1 156.1 112.6Q155.5 111.1 154.9 109.1Q154.2 107 153.5 104.3Q153.9 103.9 154.6 103.6Q155.2 103.3 156 103.3Q157 103.3 157.7 103.7Q158.3 104.2 158.6 105.3Q159.3 107.6 160.1 109.9Q160.8 112.3 161.6 114.6H161.7Q162.3 113.1 162.8 111.3Q163.4 109.5 163.9 107.6Q164.3 105.6 164.7 103.8Q165.1 103.6 165.6 103.5Q166.1 103.3 166.7 103.3Q167.7 103.3 168.4 103.8Q169.1 104.2 169.1 105.2Q169.1 106.1 168.9 107.4Q168.6 108.7 168.1 110.3Q167.7 111.8 167.1 113.4Q166.5 114.9 165.8 116.4Q165.2 117.9 164.5 119.1Q162.8 122.1 161.3 123.6Q159.9 125.1 158.4 125.1Q157.3 125.1 156.5 124.4Q155.8 123.7 155.6 122.6Q156.3 122 157 121.2Q157.8 120.5 158.4 119.6Q159.1 118.8 159.6 118Q159.1 117.8 158.5 117.2Q157.9 116.7 157.2 115.2Z', C.white),
    ...[[74, 68, C.berry], [166, 68, C.berry], [120, 141, C.gold]].map(([x, y, col]) => e(x - 13, y + 3, 6, 3, C.leaf) + e(x + 13, y + 3, 6, 3, C.leaf) + many(5, (i) => c(x + Math.sin(i * 1.2566) * 6, y - Math.cos(i * 1.2566) * 6, 4.6, C.white)) + c(x, y, 4, col)),
  ],
  // Spiš Castle: long walls down a travertine hill
  s3u21: [
    peak(140, 200, 96, 240, 176, '#c5d3dd', '#a9bbc8'), shadow(114), p('M2 186C30 160 60 118 96 100h52c30 14 50 50 90 86-30 6-206 6-236 0Z', '#a5d273'), p('M148 100c30 14 50 50 90 86-24 5-70 6-112 6 40-24 44-64 22-92Z', '#7db658'), p('M88 104l14-16h42l14 16-10 10-20-4-20 6Z', C.rock), p('M130 88h14l14 16-10 10-14-4Z', C.rockD),
    wall(110, 34, 26, 58, C.white, C.whiteD), p('M110 36l4-6 5 4 5-6 5 5 7-4v7Z', C.white), win(119, 46, 6, 12), win(119, 68, 6, 12), wall(134, 60, 30, 36, C.cream, C.creamD), p('M134 62l6-8 6 6 8-5 10 7Z', C.cream), row(2, 140, 70, 12, win, 6, 11), wall(84, 66, 28, 32, C.cream, C.creamD), p('M84 68l7-8 8 5 13-7v10Z', C.cream), row(2, 89, 76, 11, win, 6, 11),
    // the lower wards
    p('M60 122l24-10 74-2 24 14-2 12-24-12-70 2-24 10Z', C.white), p('M156 110l26 14-2 12-24-12Z', C.whiteD), p('M26 156l22-18 14 2-2 12-14 0-18 14ZM182 130l26 20-2 12-28-20Z', C.white), p('M26 166c40-20 60-8 94-14s60 4 86 8l-2 12c-30-8-54-14-84-8s-56-4-92 14Z', C.white), p('M120 152c34-6 60 4 86 8l-2 12c-30-8-54-14-84-8Z', C.whiteD), ...[[56, 118], [182, 120], [28, 154], [206, 150]].map(([x, y]) => wall(x - 8, y, 16, 24, C.white, C.whiteD) + merlons(x - 8, y, 16, 3, C.white) + sq(x - 2, y + 7, 4, 7)), row(6, 70, 114, 14, sq, 3, 5), win(112, 156, 12, 13),
    ...[[84, 184], [150, 184]].map(([x, y]) => sheep(x, y, 0.7)), line('M50 52q5-6 9 0 4-6 9 0M184 60q5-6 9 0 4-6 9 0', C.dark, 2.500),
  ],
  // Spišská Nová Ves: the tallest church tower in Slovakia
  s3u22: [
    ground(), tree(32, 178, 1.700), tree(208, 178, 1.700), wall(62, 116, 116, 54, C.white, C.whiteD, 0.16), p('M54 118l20-34h92l20 34Z', C.tile), p('M146 84h20l20 34h-24Z', C.tileD), row(2, 72, 126, 14, win, 8, 32, C.slate), row(2, 152, 126, 14, win, 8, 32, C.slate),
    wall(98, 58, 44, 114, C.white, C.whiteD), r(94, 98, 52, 4, C.stoneD), r(94, 56, 52, 4, C.stoneD), ...[98, 142].map((x) => r(x - 3, 42, 6, 16, C.white) + cone(x, 43, 9, 14, C.copper, C.copperD)), p('M100 56 114 34h12l14 22Z', C.white), p('M120 34h6l14 22h-20Z', C.whiteD), cone(120, 40, 26, 36, C.copper, C.copperD), r(119.200, 0, 1.600, 8, C.goldD), c(120, 3, 2.400, C.gold), many(3, (i) => line(`M${116 - i * 2.500} ${18 + i * 8}h${8 + i * 5}`, C.copperD, 1.200)),
    win(104, 66, 12, 26, C.slate), win(124, 66, 12, 26, C.slate), c(120, 112, 9, C.goldD), c(120, 112, 7, C.white), line('M120 107v5l4 2', C.dark, 1.600), p('M106 172v-30l14-16 14 16v30Z', C.stone), win(111, 142, 18, 30, C.woodD), line('M156 172V20M152 20h8M152 172h8', C.berry, 2), label(174, 66, 13, C.berryD, '87 m'),
  ],
  // Levoča Old Town Hall
  s3u23: [
    paving(), wall(40, 82, 130, 88, C.white, C.whiteD, 0.14), p('M32 84l20-34h108l18 34Z', C.tile), p('M142 50h18l18 34h-22Z', C.tileD), ...[62, 92, 122].map((x) => p(`M${x - 12} 84V66l4-3 1-6 7-7 7 7 1 6 4 3v18Z`, C.white) + p(`M${x + 2} 51l5 6 1 6 4 3v18h-9Z`, C.whiteD) + win(x - 4, 66, 8, 12, C.slate)),
    many(7, (i) => p(`M${44 + i * 17.500} 124v-18a7 7 0 0 1 14 0v18Z`, C.slateD)), many(7, (i) => p(`M${44 + i * 17.500} 170v-24a7 7 0 0 1 14 0v24Z`, C.dark)), r(38, 126, 134, 5, C.sandD), r(38, 92, 134, 3, C.sandD),
    wall(174, 62, 32, 108, C.cream, C.creamD), r(170, 60, 40, 4, C.sandD), wall(178, 44, 24, 17, C.cream, C.creamD), onion(190, 44, 26), r(189, 8, 2, 10, C.goldD), win(186, 47, 8, 12, C.slate), c(190, 78, 8, C.goldD), c(190, 78, 6, C.white), line('M190 74v4l3 2', C.dark, 1.500), win(184, 98, 12, 20, C.slate), win(182, 140, 16, 30, C.woodD),
    // cage of shame
    g('translate(26 184)', r(-14, -8, 30, 8, C.stone), line('M-10-8v-28M-4-8v-31M2-8v-32M8-8v-31M13-8v-28', C.dark, 2), p('M-12-34C-8-48 12-48 15-34Z', C.dark), line('M-12-22h27', C.dark, 2), cross(1.500, -43, 4)), tree(224, 178, 0.8),
  ],
  // Bardejov square
  s3u24: [
    paving(), ...[[10, 74, 30, '#f6a3b6', '#de8198'], [40, 66, 30, '#ffe08a', '#e9bf55'], [168, 68, 30, '#a5dcfb', '#7bbde6'], [198, 76, 32, '#c9e8b0', '#a3cc85']].map(([x, y, w, a, b]) => wall(x, y, w, 158 - y, a, b, 0.24) + p(`M${x} ${y + 1}h6v-9h6v-9h${w - 24}v9h6v9h6Z`, a) + r(x, y, w, 3, C.white) + row(2, x + 6, y + 12, 12, sq, 7, 12, C.slate) + row(2, x + 6, y + 36, 12, sq, 7, 12, C.slate) + win(x + w / 2 - 6, 140, 12, 18, C.woodD)),
    // basilica tower behind
    wall(142, 48, 22, 90, C.cream, C.creamD), cone(153, 49, 28, 32, C.slate, C.slateD), win(149, 58, 8, 16, C.slate), cross(153, 18, 4),
    p('M30 158h180l16 24H14Z', '#f3e6cc'), many(4, (i) => line(`M${30 - i * 4} ${164 + i * 6}h${180 + i * 8}`, '#ddc9a2', 1.500)),
    // town hall in the middle: steep stepped gable, oriel
    wall(86, 108, 68, 66, C.white, C.whiteD, 0.2), p('M80 110 120 34l40 76Z', C.white), p('M120 34l40 76h-26Z', C.whiteD), line('M80 110 120 34l40 76', C.tile, 8), ...[[92, 84], [104, 62], [136, 62], [148, 84]].map(([x, y]) => r(x - 3, y - 12, 6, 14, C.white) + c(x, y - 13, 3, C.gold)), c(120, 30, 4, C.gold), row(3, 104, 84, 12, win, 7, 14, C.slate), sq(116, 62, 8, 10, C.slate), row(2, 94, 118, 14, sq, 8, 13, C.slate), sq(140, 118, 8, 13, C.slate), r(116, 112, 18, 24, C.creamD), roof(113, 114, 24, 9), sq(121, 118, 8, 12, C.slate), win(116, 146, 18, 28, C.woodD), win(94, 148, 10, 18, C.slateD), win(142, 148, 9, 18, C.slateD),
    // stalls
    ...[[44, C.berry], [196, C.leaf]].map(([x, col]) => g(`translate(${x} 186)`, r(-17, -14, 34, 12, C.woodL), r(-16, -32, 2.500, 30, C.woodD), r(13.500, -32, 2.500, 30, C.woodD), many(5, (i) => p(`M${-20 + i * 8} -32h8v5a4 4 0 0 1-8 0Z`, i % 2 ? C.white : col)), r(-20, -37, 40, 6, col), many(5, (i) => c(-12 + i * 6, -16, 3, [C.gold, C.berry, C.ember][i % 3])))),
  ],
  // Solivar: salt works, winding house
  s3u25: [
    ground(), wall(22, 116, 130, 54, C.white, C.whiteD, 0.12), p('M12 118 36 62h102l24 56Z', C.shingle), p('M120 62h18l24 56h-28Z', C.shingleD), many(5, (i) => line(`M${33 - i * 4} ${72 + i * 10}h${108 + i * 9}`, C.shingleD, 1.300)), ...[56, 86, 116].map((x) => p(`M${x - 9} 92l9-12 9 12Z`, C.shingleD) + r(x - 6, 91, 12, 6, C.dark)), many(6, (i) => win(30 + i * 20, 134, 13, 36, i % 2 ? C.woodD : C.slate)),
    wall(154, 68, 34, 102, C.white, C.whiteD), r(150, 66, 42, 5, C.stoneD), p('M152 66c0-20 14-16 17-30h4c3 14 17 10 17 30Z', C.slate), p('M171 36h2c3 14 17 10 17 30h-13c2-12-1-22-6-30Z', C.slateD), r(170, 24, 2, 13, C.goldD), c(171, 24, 2.500, C.gold), win(164, 78, 13, 22, C.slate), c(171, 114, 7, C.goldD), c(171, 114, 5, C.white), line('M171 110v4l3 1', C.dark, 1.400), win(162, 138, 18, 32, C.woodD),
    // salt
    p('M176 184c8-22 16-34 24-34s16 12 24 34Z', C.white), p('M200 150c8 0 16 12 24 34h-20c4-14 2-26-4-34Z', C.whiteD), star(190, 158, 5, C.goldL), star(214, 142, 6, C.goldL), g('translate(40 184)', p('M-16-22h32l-4 22h-24Z', C.woodL), p('M4-22h12l-4 22H2Z', C.wood), p('M-15-22c4-12 26-12 30 0Z', C.white), line('M-15-14h30M-13-6h26', C.woodD, 2.200)), g('translate(78 184) scale(.8)', p('M-16-22h32l-4 22h-24Z', C.woodL), p('M4-22h12l-4 22H2Z', C.wood), p('M-15-22c4-12 26-12 30 0Z', C.white), line('M-15-14h30M-13-6h26', C.woodD, 2.200)),
  ],
  // Danubiana: a gallery like a ship on the Danube
  s3u26: [
    shadow(112), water(134), p('M14 158c20-20 60-26 106-26 50 0 90 4 108 18-10 16-60 24-110 24-50 0-90-4-104-16Z', C.stone), p('M20 154c22-18 60-22 100-22 50 0 86 4 102 16-14 12-60 18-106 18-46 0-80-2-96-12Z', C.grass), p('M120 132c50 0 86 4 102 16-14 12-60 18-100 18 20-10 20-24-2-34Z', C.grassD),
    p('M88 96h128l8 44H80Z', C.white), p('M186 96h30l8 44h-34Z', C.whiteD), p('M78 100c30-22 110-24 146-6v8c-40-14-112-12-146 6Z', C.whiteD), p('M78 100c30-22 110-24 146-6v3c-40-16-114-14-146 6Z', C.white), many(8, (i) => r(94 + i * 12, 108, 9, 26, C.glass)), r(192, 108, 22, 26, C.blueD), p('M94 134h94l2 6H92Z', C.stoneD),
    // sculptures
    line('M34 152c-6-30 22-34 16-56 14 14 14 40-2 56', C.berry, 8), c(50, 90, 7, C.gold), g('translate(66 154)', p('M-9 0 0-34 9 0Z', C.blueD), p('M0-34 9 0H1Z', C.navy), c(0, -39, 6, C.ember)), g('translate(196 158)', r(-10, -14, 20, 14, C.gold), r(3, -14, 7, 14, C.goldD), p('M-10-14 0-28l10 14Z', C.berry)), g('translate(140 160)', `<circle cx="0" cy="-13" r="10" fill="none" stroke="${C.plum}" stroke-width="6"/>`),
    line('M20 180h36M90 184h30M176 180h34', C.waterL, 3), g('translate(196 180)', p('M-18-4h36l-6 8h-24Z', C.white), p('M0-6v-24l16 24Z', C.berry), p('M-3-6v-20l-10 20Z', C.white)),
  ],
  // Lučenec synagogue
  s3u27: [
    paving(), wall(42, 104, 156, 66, '#fff1d6', '#e8cd98', 0.14), r(38, 100, 164, 6, C.sandD), ...[56, 184].map((x) => wall(x - 13, 84, 26, 86, '#fff1d6', '#e8cd98') + r(x - 16, 82, 32, 5, C.sandD) + p(`M${x - 13} 82a13 14 0 0 1 26 0Z`, C.copper) + p(`M${x} 68a13 14 0 0 1 13 14H${x + 4}c1-6-1-11-4-14Z`, C.copperD) + win(x - 5, 94, 10, 24, C.slate) + win(x - 5, 134, 10, 24, C.slate)),
    wall(84, 66, 72, 28, '#fff1d6', '#e8cd98'), row(5, 89, 72, 13, win, 8, 17, C.slate), p('M80 68c0-34 18-48 40-48s40 14 40 48Z', C.copper), p('M120 20c22 0 40 14 40 48h-26c4-20-2-38-14-48Z', C.copperD), line('M98 62c0-18 6-30 14-36', '#8fdcc4', 3), r(119, 8, 2, 13, C.goldD), g('translate(120 7) scale(.75)', `<path d="M0-8 7 4H-7ZM0 8-7-4H7Z" fill="none" stroke="${C.goldD}" stroke-width="2.600" stroke-linejoin="round"/>`),
    p('M78 170v-54c4-24 24-32 42-32s38 8 42 32v54Z', '#fff8ea'), p('M120 84c18 0 38 8 42 32v54h-16v-50c0-16-10-30-26-36Z', '#ecd6a8'), c(120, 112, 15, C.sandD), c(120, 112, 12, C.blueD), `<path d="M120 102.500l8 14h-16ZM120 121.500l-8-14h16Z" fill="none" stroke="${C.goldL}" stroke-width="2" stroke-linejoin="round"/>`, row(3, 98, 136, 17, win, 11, 34, C.woodD), row(2, 84, 124, 60, win, 8, 26, C.slate), r(76, 168, 88, 5, C.stone), r(70, 172, 100, 5, C.stoneD), tree(20, 178, 1), tree(222, 178, 1),
  ],
  // Master Paul's altar
  s3u28: [
    shadow(84), r(56, 168, 128, 16, C.stoneD), r(62, 160, 116, 10, C.stone), r(78, 138, 84, 24, '#7a3f1d'), r(84, 143, 72, 14, C.goldD, 2), many(6, (i) => c(92 + i * 11.500, 149, 3.200, C.skin) + r(89 + i * 11.500, 152, 7, 5, [C.berry, C.blueD, C.leafD][i % 3], 1)), r(117, 139, 7, 4, C.goldL),
    // wings with painted panels
    ...[36, 162].map((x) => r(x, 74, 42, 66, C.goldD, 2) + many(4, (i) => { const X = x + 4 + (i % 2) * 18, Y = 78 + Math.floor(i / 2) * 30; return r(X, Y, 16, 27, [C.navy, '#8c2f4a', '#2d6e58', C.navy][i]) + c(X + 8, Y + 9, 3.500, C.skin) + p(`M${X + 2} ${Y + 27}c0-14 12-14 12 0Z`, [C.berry, C.gold, C.white, C.leaf][i]) })),
    r(78, 66, 84, 74, C.gold), r(82, 70, 76, 68, '#7f2440'), p('M82 88c8-18 18-18 26 0 6-22 18-22 24 0 8-18 18-18 26 0V70H82Z', C.goldL),
    // John, Mary with the Child, James
    ...[[95, C.leafD], [145, C.berry]].map(([x, col]) => p(`M${x - 10} 138c0-28 4-34 10-34s10 6 10 34Z`, C.gold) + p(`M${x - 5} 138c0-22 2-26 5-26s5 4 5 26Z`, col) + c(x, 100, 5, C.skin) + p(`M${x - 5} 99c0-8 10-8 10 0Z`, C.woodD)), p('M107 138c0-36 5-44 13-44s13 8 13 44Z', C.gold), p('M113 138c0-26 2-34 7-34s7 8 7 34Z', C.blueD), c(120, 90, 6, C.skin), p('M113 90c0-11 14-11 14 0Z', C.goldD), many(4, (i) => p(`M${114 + i * 3.500} 83l1.700-6 1.700 6Z`, C.gold)), c(128, 107, 3.500, C.skin), p('M124 118c0-9 8-9 8 0Z', C.white),
    // lace of spires
    ...[[120, 4, 62], [104, 20, 46], [136, 20, 46], [90, 34, 32], [150, 34, 32], [78, 48, 18], [162, 48, 18]].map(([x, y, h], i) => r(x - 2, y + 10, 4, h - 10, i % 2 ? C.gold : C.goldD) + cone(x, y + 14, 9, 16, C.goldL, C.goldD) + many(Math.floor(h / 14), (k) => p(`M${x - 5} ${y + 22 + k * 12}l5-5 5 5Z`, C.gold))), line('M78 66c0-18 26-18 26-34M162 66c0-18-26-18-26-34M104 66c0-14 16-18 16-30 0 12 16 16 16 30', C.goldD, 2.600),
  ],
  // Slovak Radio: the upside-down pyramid
  s3u29: [
    paving(), tree(28, 178, 1.300), tree(212, 178, 1.300), r(66, 154, 108, 18, C.whiteD), r(66, 154, 80, 18, C.white), row(8, 72, 159, 12.500, sq, 8, 8, C.slate), r(104, 136, 32, 20, C.slateD),
    many(9, (i) => { const w = 208 - i * 20, y = 42 + i * 11; return r(120 - w / 2, y, w, 7, '#8f4a2e') + r(120 + w * 0.12, y, w * 0.38, 7, '#6f3520') + r(120 - w / 2 + 3, y + 7, w - 6, 4, i % 2 ? C.slateD : '#2f4355') + many(Math.floor(w / 14), (j) => r(120 - w / 2 + 6 + j * 14, y + 7.600, 7, 2.600, C.glass)) }),
    p('M12 38h216l4 6H8Z', '#a85a3a'), line('M20 48 102 140M220 48l-82 92M66 44l46 96M174 44l-46 96', '#c4714c', 3), r(92, 26, 56, 13, C.whiteD), r(92, 26, 38, 13, C.white), line('M108 26 120 4l12 22', C.slate, 2.500), r(119, 0, 2.400, 28, C.berry), line('M130 6q6 6 0 12M137 2q9 10 0 20M110 6q-6 6 0 12M103 2q-9 10 0 20', C.blueD, 2.600), person(58, 184, 0.7, { top: C.berry, legs: C.dark }), person(184, 184, 0.7, { top: C.gold, legs: C.navy }),
  ],
  // Štefánik's tomb on Bradlo
  s3u30: [
    hill(150, '#9ccf7a', '#76b160'), p('M22 170h196l10 14H12Z', C.white), p('M168 170h50l10 14h-52Z', C.whiteD), p('M44 146h152l10 24H34Z', '#f4f1e8'), p('M160 146h36l10 24h-40Z', '#d3cdbb'), many(3, (i) => line(`M${41 - i * 3} ${152 + i * 6}h${158 + i * 6}`, '#d8d2c0', 1.400)), p('M70 122h100l8 24H62Z', C.white), p('M146 122h24l8 24h-28Z', C.whiteD), many(3, (i) => line(`M${68 - i * 2} ${128 + i * 6}h${104 + i * 4}`, '#c9d3da', 1.400)),
    r(92, 102, 56, 20, '#f4f1e8'), r(130, 102, 18, 20, '#d3cdbb'), r(88, 98, 64, 5, C.white), r(104, 108, 26, 9, C.goldD, 1), p('M106 184l5-62h18l5 62Z', C.white), many(9, (i) => r(110 - i * 0.5, 124 + i * 7, 20 + i, 3, C.whiteD)),
    ...[[56, 146, 1], [184, 146, 1], [82, 122, 0.8], [158, 122, 0.8]].map(([x, y, s]) => g(`translate(${x} ${y}) scale(${s})`, p('M-11 0-7-78 0-88 7-78 11 0Z', '#f8f5ec'), p('M0-88 7-78 11 0H2Z', '#d3cdbb'), r(-13, -4, 26, 5, C.white))),
    e(120, 95, 18, 4, C.leafD), many(5, (i) => c(108 + i * 6, 94, 2.600, i % 2 ? C.white : C.berry)), fir(20, 170, 0.8), fir(222, 172, 0.8), tree(12, 184, 0.7), tree(230, 184, 0.6),
  ],
  // Črpák: carved shepherd's cup
  s3u31: [
    shadow(92), p('M20 178c10-14 60-20 100-20s90 6 100 20c-20 10-180 10-200 0Z', C.white), p('M20 178c20 10 180 10 200 0l-2-4c-30 10-166 10-196 0Z', C.berry), many(17, (i) => p(`M${36 + i * 10.500} 170l3-3 3 3-3 3Z`, C.berry)),
    // handle: carved ram and curl
    line('M152 74c34-14 54 6 48 36-4 22-24 30-44 28', C.woodD, 15), line('M152 74c34-14 54 6 48 36-4 22-24 30-44 28', C.wood, 9), line('M170 72c14 0 22 10 22 24', C.goldL, 2.500, 'stroke-dasharray="1 6"'), p('M150 76c-2-20 8-34 26-36 14 0 20 8 28 10-2 10-12 12-20 10-4 12-16 18-34 16Z', C.woodL), p('M176 40c-12-10-26 0-22 12 4 8 16 6 14-2-1-4-6-4-7-1', 'none', `stroke="${C.woodD}" stroke-width="5" stroke-linecap="round"`), c(184, 50, 2.200, C.dark),
    p('M56 70h100l-8 98c-20 8-64 8-84 0Z', C.woodL), p('M130 70h26l-8 98c-6 2-12 4-20 5 6-32 6-68 2-103Z', C.wood), e(106, 70, 50, 13, C.woodD), e(106, 70, 43, 9.500, '#fff8ea'), e(100, 68, 20, 3.500, C.white), p('M58 92c30 12 66 12 96 0l-1 10c-30 12-64 12-94 0ZM62 146c28 12 60 12 88 0l-1 10c-28 12-58 12-86 0Z', C.goldD), many(9, (i) => c(64 + i * 10.500, 97.500 + Math.sin(((i + 0.5) / 9) * Math.PI) * 7, 2, C.goldL)),
    // carved rosette and hearts
    g('translate(100 128)', many(8, (i) => g(`rotate(${i * 45})`, p('M0 0c-5-6-4-12 0-16 4 4 5 10 0 16Z', C.woodD))), c(0, 0, 3.500, C.goldL)), ...[[72, 126], [128, 128]].map(([x, y]) => p(`M${x} ${y + 8}c-11-7-9-15-4-15 3 0 4 2 4 4 0-2 1-4 4-4 5 0 7 8-4 15Z`, C.berry)),
  ],
  // King Matthias's Linden, Bojnice
  s3u32: [
    ground(), wall(176, 118, 40, 40, C.sand, C.sandD), tower(182, 100, 13, 158, 26, { a: C.cream, b: C.creamD, ra: C.slate, rb: C.slateD }), tower(210, 106, 14, 158, 28, { a: C.cream, b: C.creamD, ra: C.slate, rb: C.slateD }), cone(196, 119, 20, 34, C.slate, C.slateD), sq(193, 128, 6, 9),
    p('M78 178c10-12 14-26 12-44L70 112l8-6 20 16 4-30h14l2 28 24-20 7 7-24 26c0 18 4 32 18 45-18 8-46 8-65 0Z', C.shingle), p('M116 92l2 28 24-20 7 7-24 26c0 18 4 32 18 45-9 4-20 6-30 6 6-30 6-62 3-92Z', C.shingleD), p('M100 174c-6-14-2-32 8-38 12 6 14 24 8 38-5 2-11 2-16 0Z', C.dark), line('M92 150c4 6 2 14-2 20M128 146c-2 8 2 16 6 22', '#4f3a2a', 2.500),
    ...[[58, 88, 32], [98, 52, 36], [144, 66, 34], [172, 92, 24], [36, 104, 20], [112, 88, 30]].map(([x, y, q]) => c(x, y, q, C.leaf)), ...[[172, 92, 24], [150, 74, 28], [122, 96, 20]].map(([x, y, q]) => c(x, y, q, C.leafD)), ...[[84, 40, 16], [46, 78, 13], [130, 50, 13]].map(([x, y, q]) => c(x, y, q, '#7fd07a')),
    ...[[64, 98], [106, 66], [150, 88], [90, 84], [136, 72], [176, 96], [40, 104], [118, 44], [74, 62]].map(([x, y]) => p(`M${x} ${y + 6}c-9-6-7-12-3-12 2 0 3 1 3 3 0-2 1-3 3-3 4 0 6 6-3 12Z`, '#c6ec9a')),
    line('M66 172V120M150 172V124', C.woodL, 4.500), line('M66 130l-10-8M150 132l10-8', C.woodL, 4), many(9, (i) => p(`M${22 + i * 24} 186v-12l2.500-3 2.500 3v12Z`, C.woodL)), line('M18 179h204', C.woodL, 2.200), g('translate(36 172)', p('M-9-8l0-9 5 4 4-7 4 7 5-4v9Z', C.gold), c(0, -20, 1.800, C.berry), r(-9, -9, 18, 3.500, C.goldD, 1)),
  ],
}
