// Section 2: the Váh valley, Orava, Liptov, the Tatras and central Slovakia.
import { C, c, cone, cross, e, fir, flag, g, ground, hill, label, line, many, merlons, onion, p, paving, peak, person, r, roof, row, shadow, sheep, sq, tower, tree, wall, water, win } from './kit.mjs'

/** Log wall with horizontal beams. */
const logs = (x, y, w, h, a = C.wood, b = C.woodD, step = 8) => wall(x, y, w, h, a, b, 0.22) + many(Math.floor(h / step), (i) => r(x, y + step * (i + 1) - 1.2, w, 1.4, b))
const zig = (x, y, w, h = 4, col = C.white, sw = 2) => { const n = Math.round(w / (h * 2)); return line(`M${x} ${y}` + many(n, () => `l${w / n / 2} ${-h}l${w / n / 2} ${h}`), col, sw) }
const steam = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, c(0, 0, 7, C.white), c(10, -9, 9, C.white), c(25, -17, 11, C.white), c(43, -20, 8, C.whiteD))
const wheel = (x, y, rad, a = C.woodL, b = C.woodD) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="none" stroke="${a}" stroke-width="5"/>` + many(8, (i) => line(`M${x} ${y}L${x + Math.cos((i * Math.PI) / 4) * rad} ${y + Math.sin((i * Math.PI) / 4) * rad}`, b, 2.5) + g(`translate(${x + Math.cos((i * Math.PI) / 4) * rad} ${y + Math.sin((i * Math.PI) / 4) * rad}) rotate(${i * 45})`, r(-2, -6, 8, 12, b, 1))) + c(x, y, 4, b)
/** Narrow-gauge steam engine facing left. */
const engine = (x, y, body, bodyD) => g(`translate(${x} ${y})`, r(0, -30, 46, 20, C.dark, 8), r(4, -28, 38, 5, C.slate, 2), r(6, -48, 9, 20, C.dark), p('M3-54h15l-3 7H6Z', C.dark), c(28, -32, 6, C.gold), r(42, -54, 30, 44, body), r(60, -54, 12, 44, bodyD), r(38, -58, 38, 6, C.dark, 2), r(47, -47, 11, 13, C.glass, 1), r(-4, -12, 80, 7, bodyD), c(0, -20, 5, C.gold), p('M-4-5-14 0V-8Z', C.berry), many(3, (i) => c(10 + i * 17, -5, 8, C.slateD) + c(10 + i * 17, -5, 3.5, C.stone)), line('M10-5h34', C.berry, 3), c(64, -3, 6, C.slateD), c(64, -3, 2.5, C.stone))
const wagon = (x, y, a, b) => g(`translate(${x} ${y})`, r(0, -36, 56, 26, a), r(44, -36, 12, 26, b), r(-3, -42, 62, 6, C.slateD, 3), many(4, (i) => r(5 + i * 12.5, -31, 9, 11, C.glass, 1)), r(-3, -12, 62, 5, C.dark), c(11, -4, 6, C.slateD), c(11, -4, 2.5, C.stone), c(45, -4, 6, C.slateD), c(45, -4, 2.5, C.stone))
const track = (y, x1 = 10, x2 = 230) => many(Math.floor((x2 - x1) / 13), (i) => r(x1 + 3 + i * 13, y, 7, 5, C.woodD)) + r(x1, y - 1, x2 - x1, 3, C.slate)

export default {
  // Banská Štiavnica Calvary: red-and-white churches climbing a green cone
  s2u1: [
    shadow(112), p('M6 186C50 176 84 96 104 66h32c20 30 54 110 98 120-30 6-198 6-228 0Z', C.grass), p('M136 66c20 30 54 110 98 120-24 5-70 6-114 6 34-30 36-90 16-126Z', C.grassD),
    line('M120 184c-34-10 34-22 4-36-24-12 26-18 2-32-12-8 0-16-4-24', '#f3e2b8', 6),
    wall(98, 48, 44, 32, C.cream, C.creamD), roof(94, 50, 52, 12), tower(98, 32, 14, 82, 0, { a: C.cream, b: C.creamD }), onion(98, 32, 16, C.tile, C.tileD), tower(142, 32, 14, 82, 0, { a: C.cream, b: C.creamD }), onion(142, 32, 16, C.tile, C.tileD), win(115, 62, 10, 20, C.woodD), c(120, 55, 3.500, C.slate), row(2, 95.500, 40, 44, win, 5, 10), row(2, 95.500, 60, 44, win, 5, 10), cross(98, 9, 3.500), cross(142, 9, 3.500),
    wall(104, 104, 26, 18, C.cream, C.creamD), roof(100, 105, 34, 10), onion(117, 96, 11, C.tile, C.tileD), win(113, 110, 7, 12, C.woodD),
    ...[[68, 146], [160, 138], [84, 122], [150, 112], [44, 170], [184, 164]].map(([x, y]) => wall(x, y, 15, 13, C.cream, C.creamD) + cone(x + 7.500, y + 1, 20, 10) + win(x + 5, y + 4, 5, 9, C.woodD)),
    wall(102, 154, 34, 22, C.cream, C.creamD), roof(98, 155, 42, 12), win(114, 160, 10, 16, C.woodD), tree(30, 184, 0.7), tree(72, 180, 0.8), tree(166, 182, 0.8), tree(210, 184, 0.7),
  ],
  // Vlkolínec: colour-washed log houses and the wooden bell tower
  s2u2: [
    p('M0 184 50 70l34 40 40-60 42 58 24-26 50 102Z', '#9cc7a6'), ground(),
    logs(120, 88, 22, 62, C.wood, C.woodD, 7), p('M114 90l17-24 17 24Z', C.shingle), p('M131 66l17 24h-17Z', C.shingleD), win(127, 96, 8, 14), r(116, 116, 30, 5, C.shingleD), cross(131, 68, 5),
    ...[[14, '#6fb7ee', '#4f9ad6'], [84, '#f6a3b6', '#de8198'], [156, '#fff4dc', '#ead2a0']].map(([x, a, b]) => g(`translate(${x} 0)`, wall(6, 128, 58, 46, a, b, 0.2), many(5, (i) => r(6, 135 + i * 8, 58, 1.500, b)), r(4, 170, 62, 6, C.stone), p('M0 130 35 92l35 38Z', C.shingle), p('M35 92l35 38H48Z', C.shingleD), p('M20 130l15-17 15 17Z', C.woodL), line('M14 122h42M20 115h30M26 108h18', C.shingleD, 1.200), r(14, 142, 12, 14, C.white), r(16, 144, 8, 10, C.slateD), r(40, 142, 12, 14, C.white), r(42, 144, 8, 10, C.slateD), many(3, (i) => c(15 + i * 5, 157, 2.500, C.berry)))),
    line('M8 180h40M16 172v12M28 172v12M40 172v12', C.woodD, 3),
  ],
  // Strečno: ruin on the cliff, raft on the Váh
  s2u3: [
    shadow(112), p('M84 168 98 96l22-16h64l26 24 20 64Z', C.rock), p('M184 80l26 24 20 64h-46l-10-48Z', C.rockD), p('M98 96l22-16 6 34-14 54H84Z', C.rockL), line('M150 92l-6 34M132 110l-8 30M196 110l4 34', C.rockD, 3),
    wall(104, 58, 82, 30, C.stone, C.stoneD, 0.22), merlons(104, 58, 82, 9, C.stone, 5), wall(126, 26, 28, 60, C.cream, C.creamD), p('M126 27l5-6 6 4 6-7 6 6 5-3v7Z', C.cream), win(136, 36, 7, 12), win(136, 58, 7, 12), wall(176, 48, 20, 42, C.cream, C.creamD), merlons(176, 48, 20, 4, C.cream), win(183, 58, 6, 11), row(2, 110, 66, 9, win, 5, 10), p('M158 88V72a6 6 0 0 1 12 0v16Z', C.dark),
    fir(28, 158, 1.200), fir(48, 160, 0.9), fir(70, 160, 1), fir(214, 162, 0.7), water(156),
    g('translate(20 166)', many(5, (i) => r(0, i * 3.400, 96, 3, i % 2 ? C.woodD : C.woodL, 1.500)), p('M96 0l12 4-12 12Z', C.woodD), person(18, 4, 0.8, { top: C.white, legs: C.dark, hat: C.dark }), line('M28-20 46 26', C.woodD, 2.500), person(74, 4, 0.8, { top: C.navy, legs: C.white, hat: C.dark }), r(38, -5, 22, 5, C.woodD), c(43, -10, 3.500, C.skin), c(54, -10, 3.500, C.skin), r(39, -8, 8, 4, C.berry), r(50, -8, 8, 4, C.gold)),
  ],
  // Slovak Nativity: carved, moving scene in a wooden stage
  s2u4: [
    shadow(104), r(14, 60, 212, 118, C.woodD, 6), p('M8 64 120 14l112 50v8H8Z', C.wood), p('M120 14l112 50v8H120Z', C.woodD), zig(26, 66, 90, 5), zig(124, 66, 90, 5), r(24, 74, 192, 92, '#2d3f63'), p('M24 128l34-30 26 18 30-30 34 34 24-20 44 34v32H24Z', '#8d6a4b'), p('M24 148c60-16 130-16 192 0v18H24Z', C.woodL),
    p('M120 72l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z', C.gold),
    // small carved landmarks
    wall(36, 112, 16, 26, C.woodL, C.wood), cone(44, 113, 20, 14, C.tile, C.tileD), wall(52, 120, 14, 18, C.woodL, C.wood), merlons(52, 120, 14, 3, C.woodL, 3), wall(184, 108, 14, 30, C.woodL, C.wood), onion(191, 108, 14), wall(170, 122, 14, 16, C.woodL, C.wood), roof(167, 123, 20, 8),
    p('M92 156v-36l28-18 28 18v36h-6v-32l-22-14-22 14v32Z', C.wood), p('M88 124l32-22 32 22-4 5-28-19-28 19Z', C.woodD),
    // Mary, Joseph, crib
    p('M100 156c0-18 3-24 8-24s8 6 8 24Z', C.blueD), c(108, 128, 5, C.skin), p('M102 130c0-10 12-10 12 0-1-4-11-4-12 0Z', C.white), p('M126 156c0-22 3-28 8-28s8 6 8 28Z', '#b5793f'), c(134, 123, 5, C.skin), p('M129 125c1 8 9 8 10 0-2 3-8 3-10 0Z', C.woodD), p('M112 152h16l-3 7h-10Z', C.wood), e(120, 151, 7, 3, C.goldL), c(117, 149.500, 2.500, C.skin),
    person(72, 160, 0.7, { top: C.white, legs: C.white }), sheep(62, 164, 0.7), sheep(170, 164, 0.7), person(184, 162, 0.7, { top: C.berry }), person(198, 163, 0.65, { top: C.leaf }),
    r(14, 164, 212, 14, C.wood, 3), row(12, 24, 171, 17.500, c, 2.500, C.gold),
  ],
  // Modrotlač: indigo cloth, white resist print, carved printing block
  s2u5: [
    shadow(104), p('M34 36c50-14 122-14 172 0v96c-14 22-30 8-44 24-14 14-28-4-42 10-16 14-28-8-42 0-18 8-32-10-44-24Z', C.navy), p('M168 28c14 2 27 4 38 8v96c-14 22-30 8-44 24 10-44 12-84 6-128Z', C.navyD), p('M72 28c-6 40-4 92 6 138M120 26c4 50 2 96 0 140', 'none', `stroke="${C.navyD}" stroke-width="4"`), r(24, 30, 192, 7, C.woodL, 3.500), c(24, 33.500, 6, C.woodD), c(216, 33.500, 6, C.woodD),
    ...[[58, 66], [100, 84], [144, 66], [186, 84], [58, 112], [144, 112], [100, 132], [186, 128]].map(([x, y]) => g(`translate(${x} ${y})`, many(6, (i) => g(`rotate(${i * 60})`, e(0, -7.500, 3, 5, C.white))), c(0, 0, 3, C.gold), line('M0 12c-2 6-8 8-12 6M0 12c2 6 8 8 12 6', C.white, 2), c(-13, 17, 1.800, C.white), c(13, 17, 1.800, C.white))),
    many(22, (i) => c(42 + i * 7.400, 46 - Math.sin((i / 21) * Math.PI) * 5, 1.700, C.white)), many(3, (k) => many(4, (j) => c(80 + j * 42, 58 + k * 40, 1.800, C.white))),
    g('translate(168 168) rotate(-12)', r(-34, -16, 68, 26, C.woodL, 4), r(-34, 2, 68, 8, C.woodD, 3), p('M-10-16c0-12 20-12 20 0Z', C.wood), many(5, (i) => c(-24 + i * 12, -4, 3.500, C.woodD))),
  ],
  // Manín Gorge: two cliffs closing on a road and a stream
  s2u6: [
    shadow(112), p('M96 184 104 90h34l6 94Z', '#d7ecf7'), p('M100 150l20-30 22 30Z', C.firD),
    p('M8 184 14 96l18-40 16 12 14-42 22 10 10 38-6 28 14 34-6 44Z', C.rock), p('M62 26l22 10 10 38-6 28 14 34-6 44H70l4-52-10-34Z', C.rockD), p('M14 96l18-40 8 50-14 78H8Z', C.rockL),
    p('M232 184l-6-104-18-44-18 8-12-22-22 24-6 36 8 26-14 36 6 40Z', C.rock), p('M208 36l18 44 6 104h-32l4-62-10-40Z', C.rockD), p('M178 22l-22 24-6 36 8 26-14 36 6 40h16l4-60-4-50Z', C.rockL), line('M34 100l-6 40M52 70l6 30M176 70l8 40M210 90l-4 40', C.rockD, 3),
    fir(24, 92, 0.6), fir(46, 66, 0.6), fir(80, 40, 0.5), fir(196, 42, 0.6), fir(222, 74, 0.6), fir(166, 40, 0.5), fir(60, 172, 1), fir(186, 172, 1.100), fir(38, 178, 0.8), fir(208, 178, 0.8),
    p('M86 188c26-18 24-44 28-62h10c0 22-2 46 8 62Z', C.stoneD), line('M106 184c8-16 10-30 12-50', C.white, 2, 'stroke-dasharray="6 6"'), p('M134 188c4-22-8-40-6-62h6c2 22 20 40 22 62Z', C.water), line('M136 150l6 10M146 172l4 8', C.waterL, 2.500),
  ],
  // Centre of Europe: St John's church and the marker stone at Kremnické Bane
  s2u7: [
    p('M0 170c60-40 160-40 240 0Z', '#a9d9b0'), ground(),
    wall(104, 112, 76, 54, C.white, C.whiteD, 0.2), roof(100, 114, 84, 32, C.shingle, C.shingleD, 6), row(3, 124, 126, 17, win, 7, 22, C.slate),
    wall(70, 70, 34, 98, C.white, C.whiteD), r(66, 70, 42, 4, C.whiteD), p('M64 70c0-16 14-14 17-28h12c3 14 17 12 17 28Z', C.slate), p('M87 42h6c3 14 17 12 17 28H87Z', C.slateD), wall(80, 30, 14, 13, C.cream, C.creamD), p('M77 30c0-8 8-8 9-14h2c1 6 9 6 9 14Z', C.slate), cross(87, 18, 6), c(87, 86, 7, C.goldD), c(87, 86, 5, C.white), line('M87 82v4l3 1', C.dark, 1.400), win(82, 102, 9, 16, C.slate), win(80, 142, 14, 26, C.woodD),
    p('M24 164c60-8 130-8 196 0v14c-66 8-130 8-196 0Z', C.stone), many(12, (i) => r(32 + i * 15.500, 166 + (i % 2) * 5, 11, 4, C.stoneD, 2)),
    p('M176 182l6-34 14-10 14 8 6 36Z', C.rock), p('M196 138l14 8 6 36h-18Z', C.rockD), c(195, 164, 11, C.gold), c(195, 164, 8.500, C.cream), p('M195 154l3 10-3 10-3-10Z', C.berry), p('M185 164l10-3 10 3-10 3Z', C.dark), tree(34, 168, 1.100), tree(222, 172, 0.9),
  ],
  // Kremnica Mint: ducats struck since 1328
  s2u8: [
    paving(),
    wall(24, 84, 118, 82, '#ffe6a8', '#f0c871', 0.16), roof(18, 86, 130, 26), row(7, 32, 96, 15.500, sq, 8, 13, C.slate), r(24, 118, 118, 4, C.white), row(3, 32, 132, 16, sq, 8, 14, C.slate), row(2, 108, 132, 16, sq, 8, 14, C.slate), win(80, 130, 20, 36, C.woodD), r(76, 124, 28, 4, C.goldD), c(83, 74, 9, C.gold), line('M79 78l8-8M79 70l8 8', C.goldD, 2.500),
    ...[[176, 170, 4], [206, 176, 3], [150, 178, 2]].map(([x, y, n]) => many(n, (i) => e(x, y - i * 7, 20, 7, C.goldD) + e(x, y - 3 - i * 7, 20, 7, C.gold))),
    c(182, 100, 40, C.goldD), c(178, 98, 40, C.gold), c(178, 98, 33, C.goldL), many(24, (i) => c(178 + Math.cos((i * Math.PI) / 12) * 36.500, 98 + Math.sin((i * Math.PI) / 12) * 36.500, 1.500, C.goldD)),
    p('M168 88l3-10 4 6 4-9 4 9 4-6 3 10Z', C.goldD), c(179, 95, 7, C.goldD), p('M166 118c0-18 26-18 26 0Z', C.goldD), label(179, 126, 13, C.woodD, '1328'),
  ],
  // Vychylovka: forest railway climbing in zig-zags
  s2u9: [
    shadow(112), p('M4 186C20 100 80 40 130 30c50 6 92 80 106 156Z', C.grass), p('M130 30c50 6 92 80 106 156-30 5-70 6-100 5 40-50 30-120-6-161Z', C.grassD),
    line('M96 56 176 68M176 68 66 96M66 96 204 122M204 122 40 150', '#d8c39c', 11), line('M96 54 176 66 66 94 204 120 40 148', C.slateD, 2), line('M96 59 176 71 66 99 204 125 40 153', C.slateD, 2),
    fir(120, 58, 0.8), fir(150, 60, 0.7), fir(108, 86, 0.7), fir(140, 92, 0.7), fir(186, 98, 0.8), fir(90, 124, 0.8), fir(124, 130, 0.8), fir(52, 128, 0.8), fir(200, 158, 0.9), fir(218, 172, 0.8), fir(160, 142, 0.8), fir(34, 176, 0.7),
    track(180, 14, 226), g('translate(30 180) scale(.92)', engine(6, 0, C.leaf, C.leafD), wagon(88, 0, C.woodL, C.wood)), wagon(142, 180, C.woodL, C.wood), steam(44, 118, 0.9),
  ],
  // Chopok and Jasná: cable car over the slopes
  s2u10: [
    shadow(112), peak(4, 76, 58, 170, 184, '#b9c8d4', '#8fa2b1'), peak(80, 156, 34, 238, 184, '#cfdbe4', '#9fb1bf'),
    p('M156 34l-30 60 12-6 10 12 12-14 12 12 10-10 12 8Z', C.snow), p('M156 34l38 62-12-8-10 10-12-12Z', C.whiteD), p('M76 58l-24 44 10-5 8 9 9-10 10 8 8-6Z', C.snow),
    p('M4 184c40-50 90-46 130-30s70 0 104 30c-30 6-204 6-234 0Z', C.white), p('M120 150c40 18 84 4 118 34-20 4-70 5-110 5 20-12 20-28-8-39Z', C.whiteD),
    r(144, 26, 26, 11, C.slateD, 2), r(140, 22, 34, 5, C.berry, 2), row(3, 147, 29, 7, sq, 5, 5, C.glass),
    line('M20 104 158 30', C.dark, 2), ...[[52, 87], [104, 59]].map(([x, y]) => line(`M${x} ${y}v8`, C.dark, 2) + r(x - 11, y + 8, 22, 18, C.berry, 5) + r(x - 8, y + 11, 16, 7, C.glass, 2) + r(x + 4, y + 8, 7, 18, C.berryD, 4)),
    fir(28, 176, 1), fir(48, 182, 0.8), fir(206, 174, 1), fir(222, 182, 0.7), fir(188, 180, 0.7), line('M150 122c-30 10 26 18-10 32', '#b8ccd9', 3),
    g('translate(128 164) rotate(12)', line('M-22 12 26 6M-20 16 28 10', C.dark, 2.500), p('M-6 10l4-14 10 2-4 14Z', C.dark), p('M-6-4l4-18 12 3-2 18Z', C.gold), c(7, -26, 6.500, C.skin), p('M0-27c0-10 14-10 14 0Z', C.berry), line('M6-14l14 8M8-10l12 14', C.dark, 2.500)),
  ],
  // Čičmany: dark logs, white ornament
  s2u11: [
    p('M0 172c50-46 190-46 240 0Z', '#a9d9b0'), ground(),
    ...[[18, 112, 84, 62, 0], [112, 92, 104, 82, 1]].map(([x, y, w, h, big]) => logs(x, y, w, h, '#7a4524', '#5f3318', 9) + zig(x + 4, y + 9, w - 8, 5) + zig(x + 4, y + h - 3, w - 8, 5) + (big ? zig(x + 4, y + 46, w - 8, 4) : '') +
      p(`M${x - 8} ${y + 2}L${x + w / 2} ${y - (big ? 62 : 46)}L${x + w + 8} ${y + 2}Z`, C.shingle) + p(`M${x + w / 2} ${y - (big ? 62 : 46)}L${x + w + 8} ${y + 2}H${x + w / 2 + 14}Z`, C.shingleD) + p(`M${x + 12} ${y + 2}L${x + w / 2} ${y - (big ? 44 : 30)}L${x + w - 12} ${y + 2}Z`, '#7a4524')),
    // gable ornament
    ...[[60, 98], [164, 72]].map(([x, y]) => g(`translate(${x} ${y})`, p('M0-9 9 0 0 9-9 0Z', C.white), p('M0-4 4 0 0 4-4 0Z', '#7a4524'), p('M-22 7l6-6 6 6-6 6ZM10 7l6-6 6 6-6 6Z', C.white))),
    ...[[28, 128, 0], [76, 128, 0], [122, 106, 0], [156, 106, 0], [190, 106, 0], [122, 146, 0], [190, 146, 0]].map(([x, y]) => r(x, y, 16, 16, C.white, 1) + r(x + 2.500, y + 2.500, 11, 11, C.glass) + r(x + 7.300, y + 2.500, 1.500, 11, C.white)),
    win(52, 138, 16, 36, C.woodL), win(154, 142, 20, 32, C.woodL), many(5, (i) => p(`M${140 + i * 12} 134l4-4 4 4-4 4Z`, C.white)), r(112, 170, 104, 6, C.stone), r(18, 170, 84, 6, C.stone), tree(226, 176, 0.8),
  ],
  // Havránok: Celtic huts behind a palisade above Liptovská Mara
  s2u12: [
    p('M10 120h220v40H10Z', C.waterL), peak(10, 60, 62, 120, 124, '#b9cbd6', '#9db3c1'), peak(80, 140, 48, 214, 124, '#c5d5de', '#9db3c1'), r(8, 120, 224, 14, C.water), ground(),
    many(23, (i) => p(`M${16 + i * 9.300} 172v-${38 + (i % 3) * 3}l3.500-6 3.500 6v${38 + (i % 3) * 3}Z`, i % 2 ? C.wood : C.woodL)), r(14, 144, 212, 4, C.woodD),
    r(98, 88, 6, 86, C.woodD), r(138, 88, 6, 86, C.woodD), r(92, 104, 58, 16, C.wood), p('M86 104l35-30 35 30Z', '#e2bd62'), p('M121 74l35 30h-35Z', '#c1993f'), r(104, 130, 34, 44, C.dark), line('M104 152 138 130M104 174l34-22', C.woodD, 3),
    ...[[48, 1], [190, 1]].map(([x]) => g(`translate(${x} 184)`, r(-24, -22, 48, 20, C.woodL), r(10, -22, 14, 20, C.wood), p('M-34-18C-20-34-8-52 0-60 8-52 20-34 34-18Z', '#e2bd62'), p('M0-60c8 8 20 26 34 42H10C8-34 4-48 0-60Z', '#c1993f'), line('M-20-26q20 6 40 0M-12-38q12 4 24 0', '#b58d3a', 2), win(-6, -18, 12, 16, C.dark))),
    // shield
    c(121, 97, 11, C.berry), c(121, 97, 3.500, C.gold), p('M121 97m-8 0a4 4 0 0 1 8 0 4 4 0 0 0 8 0', 'none', `stroke="${C.gold}" stroke-width="2"`),
  ],
  // Východná: folk festival stage with timber towers
  s2u13: [
    peak(0, 50, 66, 120, 150, '#bcccd8', '#9aafbe'), peak(70, 130, 46, 200, 150, '#c9d7e0', '#9aafbe'), peak(150, 196, 64, 240, 150, '#bcccd8', '#9aafbe'), ground(),
    logs(32, 62, 26, 92), p('M24 64 45 30l21 34Z', C.shingle), p('M45 30l21 34H45Z', C.shingleD), logs(182, 62, 26, 92), p('M174 64l21-34 21 34Z', C.shingle), p('M195 30l21 34h-21Z', C.shingleD), win(40, 74, 10, 16), win(190, 74, 10, 16), flag(45, 31), flag(195, 31, C.blueD),
    logs(58, 96, 124, 48), p('M50 98l16-26h108l16 26Z', C.shingle), p('M152 72h22l16 26h-22Z', C.shingleD), r(66, 104, 108, 40, C.dark), zig(66, 103, 108, 5, C.gold), p('M22 152h196l12 24H10Z', C.woodL), p('M10 176h220l-2 6H12Z', C.woodD), line('M60 152l-10 24M100 152l-4 24M140 152l4 24M180 152l10 24', C.wood, 2),
    ...[[64, 0], [104, 1], [144, 0], [180, 1]].map(([x, m]) => g(`translate(${x} 166)`, m ? person(0, 0, 1, { top: C.white, legs: C.white, hat: C.woodD, extra: r(-8, -24, 16, 5, C.goldD) + line('M-8-31-18-44M8-31l11-12', C.white, 4) }) : p('M-15 0C-14-14-8-20-6-22H6c2 2 8 8 9 22Z', C.berry) + zig(-14, -3, 28, 3) + p('M-7-22l1-13H6l1 13Z', C.white) + r(-7, -30, 14, 9, C.leaf) + c(0, -41, 6, C.skin) + p('M-7-41c0-11 14-11 14 0-3-4-11-4-14 0Z', C.gold) + line('M-7-33-17-42M7-33l10-9', C.skin, 3.500))),
  ],
  // Gerlachovský štít: the huge bowl of the Gerlach cirque
  s2u14: [
    shadow(112), peak(2, 36, 112, 84, 184, '#b4c2cd', '#8d9eac'), peak(160, 210, 98, 238, 184, '#b4c2cd', '#8d9eac'),
    // jagged crest; the famous bowl is the V of snow and scree between its two arms
    p('M14 186 44 122l10-4 14-34 10 6 14-36 9 8 15-38 5-4 12 26 9-6 12 28 10-4 14 34 10 2 18 46 22 40Z', C.rockL),
    p('M121 20l12 26 9-6 12 28 10-4 14 34 10 2 18 46 22 40h-92l-10-52 4-60Z', C.rockD),
    p('M92 54l9 8 15-38-4 50 10 54-20-34-14 20-22 6 12-30Z', '#dde5eb'), p('M133 46l9-6 12 28 10-4 14 34-20-10-10 22-12-24-10 44-2-50Z', '#73838f'),
    p('M98 98l12 10 10-8 10 10 14-14-8 34-10 20-4 34-8-34-10-22Z', C.white), p('M120 100l10 10 14-14-8 34-10 20-4 34Z', C.whiteD),
    p('M121 20l-5 4-11 28 7-3 5 9 6-10 7 8 5-6-2-4Z', C.snow), p('M78 90l14-36 5 4-4 22-6-4ZM154 68l10-4 9 22-8-5-4 6Z', C.snow), p('M44 122l10-4 8-20-2 26-8-2ZM178 98l10 2 9 24-8-4-4 6Z', C.snow),
    line('M70 122l-18 40M84 128l-10 34M168 118l14 42M152 126l6 34', '#8fa0ad', 3),
    p('M6 186c40-14 80-18 114-18s74 4 114 18c-30 6-198 6-228 0Z', C.grass), p('M120 168c34 0 74 4 114 18-24 5-70 6-114 6 24-8 20-18 0-24Z', C.grassD), fir(28, 182, 0.9), fir(46, 176, 0.7), fir(208, 180, 0.9), fir(192, 176, 0.7), fir(70, 184, 0.7), fir(168, 184, 0.7), cross(121, 21, 7),
  ],
  // Demänovská Cave of Liberty: dripstone hall over an emerald lake
  s2u15: [
    shadow(100), p('M20 184C8 120 16 40 60 24c40-14 90-14 124 4 40 22 46 96 36 156Z', '#3b2f3f'), p('M34 178C24 120 34 54 68 40c34-12 72-12 102 2 34 18 40 82 34 136Z', '#6b4a45'), p('M48 178c-8-46 2-92 32-106 24-10 54-10 78 2 26 14 32 60 26 104Z', '#8f6050'), p('M76 170c-4-30 6-60 24-68 14-6 30-6 42 0 18 10 24 40 20 68Z', '#c48a63'),
    // clusters of fine dripstone, varied like a curtain
    ...[[52, 58, 5, 26], [60, 50, 7, 58], [70, 46, 5, 34], [78, 44, 4, 18], [112, 40, 4, 20], [119, 40, 6, 40], [127, 40, 4, 26], [160, 44, 4, 22], [168, 46, 7, 44], [177, 52, 5, 66], [186, 60, 5, 30]].map(([x, y, w, h], i) => p(`M${x - w} ${y - 4}q${w * 0.8} ${h * 0.4} ${w * 0.8} ${h}q${w * 0.4}-${h * 0.6} ${w * 1.2}-${h}Z`, ['#ffe9c4', '#f7c98f', '#fff4e0'][i % 3])),
    // full columns
    ...[[92, 42, 1], [148, 42, 1.15]].map(([x, y, s]) => p(`M${x - 11 * s} ${y}c${8 * s} 30 ${6 * s} 44 ${6 * s} 62s-${2 * s} 40-${10 * s} 60h${30 * s}c-${8 * s}-20-${10 * s}-42-${10 * s}-60s0-32 ${6 * s}-62Z`, '#ffe3b4') + p(`M${x + 2} ${y}c0 40 2 90 2 122h${11 * s}c-${8 * s}-20-${10 * s}-42-${10 * s}-60s0-32 ${6 * s}-62Z`, '#d99a62') + line(`M${x - 4 * s} ${y + 18}q${3 * s} 4 ${8 * s} 0M${x - 3 * s} ${y + 46}q${3 * s} 4 ${7 * s} 0M${x - 4 * s} ${y + 78}q${4 * s} 4 ${8 * s} 0`, '#e9b77f', 2)),
    e(122, 168, 74, 14, '#1f8f78'), e(122, 165, 66, 10, '#43c9ab'), e(108, 163, 30, 4, '#8fe8d2'), line('M138 168h30M76 170h18', '#d6fbf1', 2.5),
    ...[[50, 176, 16, 26], [62, 180, 12, 16], [186, 176, 18, 32], [172, 180, 11, 15]].map(([x, y, w, h]) => p(`M${x - w / 2} ${y}c${w * 0.2}-${h * 0.5} ${w * 0.2}-${h} ${w / 2}-${h}s${w * 0.3} ${h * 0.5} ${w / 2} ${h}Z`, '#f7d2a0') + p(`M${x} ${y - h}c${w * 0.2} 0 ${w * 0.3} ${h * 0.5} ${w / 2} ${h}h-${w * 0.35}Z`, '#cf9058')),
    // visitors on the walkway give the scale
    line('M84 184h76', C.woodD, 5), line('M88 183v-12M104 183v-12M120 183v-12M136 183v-12M156 183v-12M86 172h72', C.woodL, 2), person(112, 182, 0.55, { top: C.berry, legs: C.dark }), person(126, 182, 0.5, { top: C.gold, legs: C.navy }),
    p('M20 184c30-4 40-10 50-2h100c14-8 30-2 50 2Z', '#3b2f3f'),
  ],
  // Slovak Orloj: wooden clock shaped like a seated Madonna
  s2u16: [
    paving(), wall(66, 112, 108, 62, C.stone, C.stoneD, 0.2), many(5, (i) => many(8, (j) => r(68 + j * 13 + (i % 2) * 5, 116 + i * 12, 9, 7, C.stoneD, 2))),
    p('M48 118c4-40 26-44 34-70 4-22 18-36 38-36s34 14 38 36c8 26 30 30 34 70-20-10-124-10-144 0Z', C.slate), p('M120 12c20 0 34 14 38 36 8 26 30 30 34 70-12-6-40-8-72-8Z', C.slateD), many(5, (i) => line(`M${64 + i * 3} ${108 - i * 14}q56-12 ${112 - i * 6} 0`, '#6c8197', 1.500)),
    p('M84 112c2-30 14-46 18-72 4-10 32-10 36 0 4 26 16 42 18 72Z', C.woodL), p('M120 33c10 0 16 2 18 7 4 26 16 42 18 72h-28Z', C.wood), c(120, 30, 11, C.cream), p('M108 30c0-16 24-16 24 0-4-7-20-7-24 0Z', C.gold), many(5, (i) => p(`M${109 + i * 4.500} 17l2-7 2 7Z`, C.gold)),
    c(120, 84, 25, C.goldD), c(120, 84, 22, C.blueD), c(120, 84, 15, C.navy), many(12, (i) => c(120 + Math.cos((i * Math.PI) / 6) * 18.500, 84 + Math.sin((i * Math.PI) / 6) * 18.500, 1.700, C.white)), c(120, 78, 7, C.blue), line('M120 84l0-17M120 84l11 6', C.gold, 2.500), c(131, 90, 3, C.gold), c(120, 84, 2.500, C.berry), r(114, 50, 12, 9, C.dark, 1.500), c(120, 54.500, 3, C.gold),
    p('M42 122c40-14 116-14 156 0l-4 9c-40-12-108-12-148 0Z', C.wood), r(54, 126, 8, 48, C.woodL), r(178, 126, 8, 48, C.wood), win(100, 134, 40, 40, C.woodD), r(119, 136, 2, 38, C.dark), win(74, 138, 14, 26, C.dark), win(152, 138, 14, 26, C.dark), person(81, 164, 0.5, { top: C.blueD }), person(159, 164, 0.5, { top: C.berry }),
  ],
  // Orava Castle: three tiers stacked up a needle of rock above the river
  s2u17: [
    shadow(112), p('M54 170 72 122l24-40 20-46 44-2 16 50 24 40 14 46Z', C.rock), p('M160 34l16 50 24 40 14 46h-54l6-66Z', C.rockD), p('M96 82l20-46 6 40-14 50-12 44H54l18-48Z', C.rockL), line('M140 60l-6 50M156 90l8 40M112 110l-6 40', C.rockD, 3),
    wall(112, 24, 48, 24, C.cream, C.creamD), roof(108, 26, 56, 18), row(4, 118, 32, 10, sq, 5, 8), tower(110, 20, 15, 52, 20, { a: C.cream, b: C.creamD }), sq(107, 28, 4, 8), tower(162, 28, 13, 50, 16, { a: C.cream, b: C.creamD }),
    wall(84, 66, 46, 30, C.cream, C.creamD), roof(80, 68, 54, 16), row(4, 90, 76, 10, sq, 5, 8), r(126, 48, 10, 40, C.sandD), wall(150, 76, 36, 24, C.sand, C.sandD), roof(146, 78, 44, 14), row(3, 155, 84, 10, sq, 5, 7),
    wall(56, 108, 88, 32, C.cream, C.creamD, 0.2), roof(52, 110, 60, 18), row(5, 64, 118, 11, sq, 5, 9), tower(140, 98, 24, 146, 24, { a: C.sand, b: C.sandD }), win(136, 108, 7, 12), tower(58, 104, 20, 146, 22, { a: C.sand, b: C.sandD }), win(55, 114, 6, 11), wall(144, 122, 48, 22, C.sand, C.sandD), merlons(144, 122, 48, 7, C.sand),
    tree(42, 162, 1), tree(72, 162, 0.9), tree(96, 164, 0.8), tree(164, 164, 0.9), tree(192, 162, 1), tree(214, 164, 0.8), tree(22, 166, 0.8), water(160),
  ],
  // Lomnický štít: sharp peak, observatory, one long red cable-car span
  s2u18: [
    shadow(112), peak(6, 58, 88, 112, 184, '#b4c2cd', '#8d9eac'), peak(140, 194, 78, 236, 184, '#b4c2cd', '#8d9eac'),
    p('M36 184 88 104l18-14 22-56 12 0 16 48 16 20 36 82Z', C.rockL), p('M134 34h6l16 48 16 20 36 82h-52l-4-60-16-34Z', C.rockD), p('M128 34h12l8 24-8-2-6 12-8-8-8 8Z', C.snow), p('M106 90l-14 20 8-2 6 8 10-12ZM172 102l-10-12-4 14 8 6Z', C.snow), line('M116 90l-10 60M140 90l8 70M92 124l-12 40', C.rockD, 3),
    r(122, 25, 24, 11, C.white, 1), r(138, 25, 8, 11, C.whiteD), p('M126 25a7 7 0 0 1 14 0Z', C.copper), r(117, 33, 32, 4, C.slate), row(3, 125, 28, 6, sq, 4, 4, C.slate), r(143, 12, 1.500, 14, C.slateD),
    line('M124 33 14 140', C.dark, 2), g('translate(66 90)', line('M0 0v8', C.dark, 2), r(-14, 8, 28, 20, C.berry, 5), r(-11, 12, 22, 8, C.glass, 2), r(6, 8, 8, 20, C.berryD, 4), r(-14, 22, 28, 2, C.white)),
    p('M6 186c40-16 80-20 114-20s74 4 114 20c-30 6-198 6-228 0Z', C.grass), wall(8, 138, 26, 30, C.white, C.whiteD), roof(4, 140, 34, 12, C.berry, C.berryD), sq(13, 148, 7, 9, C.slate), fir(50, 182, 0.8), fir(190, 178, 1), fir(210, 182, 0.8), fir(170, 184, 0.7), fir(84, 184, 0.6), g('translate(128 180)', p('M-16-2c0-10 6-12 14-12h12l4-7 6 5-3 7-4 2-1 9h-3v-6H-8v6h-3v-6Z', '#a86f3d'), line('M14-20q-1-7 3-9M17-19q1-6 5-7', C.dark, 2)),
  ],
  // Blue Bath, Turčianske Teplice
  s2u19: [
    paving(), wall(30, 112, 180, 58, C.white, C.whiteD, 0.12), r(26, 108, 188, 6, C.blueD), roof(30, 110, 60, 14, C.slate, C.slateD), roof(150, 110, 60, 14, C.slate, C.slateD),
    wall(82, 88, 76, 26, C.white, C.whiteD), r(78, 84, 84, 5, C.blueD), row(5, 90, 94, 13, win, 8, 16, C.blueD), p('M80 85c4-34 22-46 40-46s36 12 40 46Z', C.blue), p('M120 39c18 0 36 12 40 46h-26c4-22 0-38-14-46Z', C.blueD), line('M100 84c0-22 8-38 18-44', '#8fd0fb', 2.500), wall(113, 26, 14, 14, C.white, C.whiteD), p('M110 27c0-10 8-8 10-17 2 9 10 7 10 17Z', C.blue), c(120, 9, 2.500, C.gold),
    p('M88 170v-40l32-20 32 20v40Z', C.white), p('M120 110l32 20v40h-14v-46Z', C.whiteD), p('M84 131l36-24 36 24-4 3-32-21-32 21Z', C.blueD), win(109, 138, 22, 32, C.navy), c(120, 126, 4, C.blueD),
    row(3, 38, 126, 16, win, 9, 26, C.blueD), row(3, 160, 126, 16, win, 9, 26, C.blueD), many(18, (i) => r(32 + i * 10, 164, 5, 4, C.blue)),
    e(120, 180, 40, 7, C.stoneD), e(120, 178, 36, 5, C.water), line('M100 170q-5-6 0-12t0-12M120 168q-5-6 0-12M140 170q-5-6 0-12t0-12', C.white, 3, 'opacity=".9"'), tree(16, 176, 0.9), tree(224, 176, 0.9),
  ],
  // The Twelve Months around their fire
  s2u20: [
    shadow(106), e(120, 160, 112, 30, C.white), e(120, 166, 112, 24, C.whiteD), e(120, 156, 104, 24, C.white),
    fir(20, 142, 1.500), fir(220, 142, 1.500), fir(44, 128, 1.200), fir(198, 128, 1.200), p('M14 96l8 4 8-4-8-12ZM214 96l8 4 8-4-8-12Z', C.white),
    p('M120 158c-60 0-60-22-60-22s0-20 60-20 60 20 60 20 0 22-60 22Z', '#ffe0a0', 'opacity=".55"'),
    ...[['#eaf4fb', 1], ['#c8dcea', 0], ['#a5cdec', 0], ['#a6dd8c', 0], ['#7ccf74', 0], ['#4fb45f', 0], ['#ffd84f', 0], ['#ffbe0b', 0], ['#f49a3c', 0], ['#e8620f', 0], ['#a85a3a', 0], ['#7d90a1', 1]].map(([col, old], i) => {
      const back = i > 1 && i < 10
      const x = 120 + Math.cos(Math.PI + (i / 11) * Math.PI) * 88, y = 148 - Math.sin((i / 11) * Math.PI) * 34
      return g(`translate(${x} ${y}) scale(${back ? 0.95 : 1.15})`, p('M-11 0c0-20 4-28 11-28s11 8 11 28Z', col), p('M0-28c7 0 11 8 11 28H3c2-12 1-20-3-28Z', '#23364a', 'opacity=".14"'), c(0, -32, 6.500, C.skin), p('M-8-30c-1-14 17-14 16 0-3-6-13-6-16 0Z', col), old ? p('M-6-31c0 14 12 14 12 0-3 3-9 3-12 0Z', C.white) : '')
    }),
    line('M100 170 140 158M140 170 100 158', C.woodD, 7), p('M120 166c-20 0-22-18-12-30 0 8 5 9 7 5 1-10-2-16 6-27 1 12 14 18 14 33 0 11-6 19-15 19Z', C.ember), p('M120 166c-10 0-11-9-5-16 1 4 3 4 4 1 0-6 1-8 3-12 2 7 7 9 7 17 0 6-4 10-9 10Z', C.goldL),
    line('M30 148V96', C.woodD, 3), c(30, 95, 4, C.gold), many(10, (i) => c(18 + ((i * 47) % 208), 18 + ((i * 29) % 66), 2.200, C.white)),
  ],
  // Štrbské pleso
  s2u21: [
    shadow(110), peak(10, 62, 58, 118, 130, C.rockL, C.rockD), peak(74, 118, 36, 172, 130, '#d3dce3', '#93a1ae'), peak(136, 184, 52, 232, 130, C.rockL, C.rockD), p('M118 36l-14 26 7-2 6 7 7-8 8 5ZM62 58l-11 19 7-2 6 6 7-6ZM184 52l-12 20 7-2 6 7 8-7Z', C.snow),
    p('M8 130c60-14 164-14 224 0v14H8Z', C.fir), many(15, (i) => fir(16 + i * 15, 138 + (i % 2) * 3, 0.75 + (i % 3) * 0.1)),
    wall(150, 98, 44, 34, C.cream, C.creamD), roof(146, 100, 52, 18, C.tile, C.tileD), tower(152, 88, 14, 132, 18, { a: C.cream, b: C.creamD }), row(4, 160, 106, 8, sq, 4, 6, C.slate), row(4, 160, 118, 8, sq, 4, 6, C.slate),
    p('M6 142c70-10 158-10 228 0 4 20-14 42-114 44C20 184 2 162 6 142Z', C.water), p('M62 142l30 28 26-28ZM96 142l28 38 34-38ZM156 142l28 26 24-26Z', C.waterD, 'opacity=".55"'), line('M30 154h26M160 172h30M90 180h24', C.waterL, 2.500),
    g('translate(96 164)', p('M-26 0h52c-4 10-10 12-18 12h-18c-8 0-14-3-16-12Z', C.woodL), p('M-26 0h52l-2 4h-48Z', C.woodD), line('M-6 2-24 14M8 2l18 12', C.woodD, 2.500), person(-6, 2, 0.6, { top: C.berry }), person(9, 2, 0.6, { top: C.gold, hat: C.woodD })),
    line('M12 158h28', C.woodD, 5), line('M18 158v10M32 158v10', C.woodD, 3),
  ],
  // Matica slovenská, Martin
  s2u22: [
    ground(), wall(22, 88, 196, 80, '#ffe7b6', '#efcb86', 0.12), roof(18, 90, 204, 18, C.tile, C.tileD, 12), r(20, 86, 200, 5, C.white), wall(80, 72, 80, 96, '#fff3d6', '#f2d79f', 0.16), p('M74 74 120 48l46 26Z', '#fff3d6'), p('M120 48l46 26h-46Z', '#f2d79f'), r(74, 72, 92, 5, C.white),
    many(5, (i) => r(86 + i * 15.500, 78, 5, 58, C.white)), many(4, (i) => win(92.500 + i * 15.500, 84, 8, 20, C.slate) + win(92.500 + i * 15.500, 112, 8, 20, C.slate)), r(80, 136, 80, 4, C.white), win(110, 144, 20, 24, C.woodD),
    row(4, 28, 98, 13, sq, 8, 16, C.slate), row(4, 28, 126, 13, sq, 8, 16, C.slate), row(4, 166, 98, 13, sq, 8, 16, C.slate), row(4, 166, 126, 13, sq, 8, 16, C.slate), r(22, 118, 58, 3, C.white), r(160, 118, 58, 3, C.white), c(120, 65, 5, C.goldD),
    p('M92 168h56l8 10H84Z', C.stone),
    // open book
    g('translate(120 176)', p('M0 0c-12-10-30-10-42-4v-26c12-6 30-6 42 4Z', C.white), p('M0 0c12-10 30-10 42-4v-26c-12-6-30-6-42 4Z', C.whiteD), p('M-46-2c14-6 34-4 46 6 12-10 32-12 46-6v5c-14-4-34-2-46 6-12-8-32-10-46-6Z', C.berry), line('M-34-22q14-3 26 4M-34-14q14-3 26 4M34-22q-14-3-26 4M34-14q-14-3-26 4', C.slate, 2)),
  ],
  // SNP Museum: a concrete shell split in two
  s2u23: [
    ground(), fir(20, 170, 1.300), fir(222, 170, 1.300), p('M30 168h180l12 10H18Z', C.stone), p('M40 158h160l10 10H30Z', '#d9dfe4'),
    p('M112 156C62 158 30 130 34 74c26-10 60-12 92-8 0 34-2 62-14 90Z', '#d9dfe4'), p('M34 74c26-10 60-12 92-8l-1 14c-32-4-64-2-91 7Z', '#eef2f5'), p('M126 66c0 34-2 62-14 90-6 1-12 0-18-1 14-22 20-54 20-90Z', '#b3bfc9'),
    p('M134 156c-4-30-2-62 6-94 28-8 52-6 72 6 4 50-26 86-78 88Z', '#c9d2d9'), p('M140 62c28-8 52-6 72 6l0 13c-22-10-50-11-75-4Z', '#eef2f5'), p('M212 68c4 50-26 86-78 88 38-10 58-42 58-96 8 2 14 4 20 8Z', '#a3b0bc'),
    r(119, 92, 20, 7, C.slateD), r(120, 112, 16, 6, C.slateD), many(4, (i) => line(`M${50 + i * 17} ${92 + i}q4 30 ${20 - i * 2} 54`, '#c3ccd3', 1.500)), many(4, (i) => line(`M${152 + i * 13} ${84 + i}q0 34-8 62`, '#b3bfc9', 1.500)),
    p('M124 168c-8 0-9-8-4-14 1 3 3 3 3 1 0-5 0-7 4-12 1 6 7 8 7 15 0 6-4 10-10 10Z', C.ember), p('M125 168c-4 0-5-4-2-8 2 2 3-1 4-4 3 5 3 12-2 12Z', C.goldL), r(112, 168, 26, 6, C.slateD, 2),
  ],
  // Kriváň: the crooked peak, double cross on top
  s2u24: [
    shadow(112), p('M4 186 52 120l40-46 34-26c14-12 30-20 46-20-6 8-8 14-6 24l22 48 46 86Z', C.rockL), p('M172 28c-6 8-8 14-6 24l22 48 46 86h-70l-10-70-10-44c4-20 14-32 28-44Z', C.rockD), p('M126 48c14-12 30-20 46-20-6 8-8 14-6 24l4 12-10-6-10 12-10-12-14 12-6-14-20 18-8-0Z', C.snow), p('M166 52l4 12-10-6-6 7c1-15 6-26 18-37-6 8-8 14-6 24Z', C.whiteD), line('M110 90l-24 50M134 90l-4 54M84 112l-22 36', C.rockD, 3.500),
    p('M6 186c30-30 70-34 114-26s80 0 114 26c-30 6-198 6-228 0Z', C.grass), p('M120 160c44 8 80 0 114 26-20 4-70 5-114 5 24-8 20-22 0-31Z', C.grassD), r(170.500, 6, 3, 24, C.woodD), r(165, 10, 14, 3, C.woodD), r(163, 16, 18, 3, C.woodD),
    fir(28, 182, 0.9), fir(46, 176, 0.8), fir(66, 182, 0.7), fir(212, 180, 0.9), fir(194, 182, 0.7), line('M120 184c-14-10 16-16 4-24 10-14 16-30 26-46', '#f3e2b8', 3, 'stroke-dasharray="5 6"'), person(134, 146, 0.55, { top: C.berry, legs: C.dark, hat: C.gold }), person(120, 160, 0.6, { top: C.blueD, legs: C.dark, hat: C.berry }),
  ],
  // Jánošík's steel statue above Terchová
  s2u25: [
    peak(0, 40, 92, 100, 170, '#a8c9b4', '#86ad95'), peak(130, 196, 70, 240, 170, '#b7ccd6', '#93abb9'), hill(142), fir(28, 180, 1), fir(212, 178, 1.100), fir(50, 172, 0.8), fir(192, 172, 0.8),
    p('M92 150h56l8 16H84Z', C.stone), p('M126 150h22l8 16h-26Z', C.stoneD),
    p('M100 152l8-46h14l-2 46Z', '#dfe8ef'), p('M124 106h12l12 46h-16Z', '#a9b9c6'), r(96, 146, 26, 6, '#8fa1b0', 2), r(130, 146, 24, 6, '#8fa1b0', 2), p('M100 110l4-52h32l6 52c-12 5-30 5-42 0Z', '#eef4f8'), p('M124 58h12l6 52c-6 2-12 3-18 4Z', '#b9c8d4'), r(100, 98, 41, 11, C.goldD, 2), row(4, 105, 100, 9, r, 4, 7, C.gold),
    p('M104 60C86 66 78 92 80 122l10 2c2-24 8-36 18-42Z', '#d3dfe8'), p('M136 60c16 2 24 12 28 24l-9 5c-4-7-10-9-16-9Z', '#a9b9c6'), line('M160 146 164 44', '#93a5b4', 4.500), p('M154 44c8-8 18-8 26-2-6 2-10 6-12 12h-12Z', '#dfe8ef'), c(162, 86, 6, '#dfe8ef'),
    c(120, 44, 13, '#eef4f8'), p('M120 31a13 13 0 0 1 0 26c6-7 6-19 0-26Z', '#b9c8d4'), line('M106 44c-3 8-3 14-1 20M134 44c3 8 3 14 1 20', '#93a5b4', 4), c(115, 45, 1.600, C.dark), c(124, 45, 1.600, C.dark), line('M113 51q6 3 12 0', C.dark, 2.200), e(120, 34, 24, 5.500, '#93a5b4'), p('M106 33c0-16 28-16 28 0Z', '#cfdbe4'), p('M134 32l12-16-6 18Z', C.white),
  ],
  // Wedding Palace, Bytča: sgraffito walls and garlands
  s2u26: [
    paving(), wall(26, 82, 188, 88, '#fff4dc', '#ecd6a8', 0.14), roof(18, 84, 204, 40, C.tile, C.tileD, 24), r(50, 40, 8, 16, C.creamD), r(182, 40, 8, 16, C.creamD),
    many(23, (i) => p(`M${28 + i * 8} 90l4-4 4 4-4 4Z`, C.slate)), r(26, 95, 188, 2, C.slate), r(26, 124, 188, 2, C.slate), many(23, (i) => p(`M${28 + i * 8} 130l4-4 4 4-4 4Z`, C.slate)),
    many(6, (i) => r(26, 98 + i * 13, 10, 6, C.slate) + r(204, 98 + i * 13, 10, 6, C.slate)), row(3, 46, 101, 22, sq, 11, 18, C.slateD), row(3, 142, 101, 22, sq, 11, 18, C.slateD), many(3, (i) => r(44 + i * 22, 98, 15, 3, C.sandD) + r(140 + i * 22, 98, 15, 3, C.sandD)), row(3, 46, 140, 22, sq, 11, 16, C.slateD), row(3, 142, 140, 22, sq, 11, 16, C.slateD),
    r(102, 124, 36, 46, C.stone, 2), win(107, 130, 26, 40, C.woodD), r(119, 131, 2, 39, C.dark), p('M112 112a8 8 0 0 1 16 0v10h-16Z', C.gold), r(100, 122, 40, 4, C.goldD),
    line('M36 84q21 18 42 0t42 0 42 0 42 0', C.leaf, 4), many(5, (i) => c(36 + i * 42, 84, 4.500, i % 2 ? C.white : C.berry)), many(4, (i) => c(57 + i * 42, 93, 3.500, i % 2 ? C.berry : C.white)),
    `<circle cx="112" cy="26" r="12" fill="none" stroke="${C.gold}" stroke-width="5"/><circle cx="129" cy="26" r="12" fill="none" stroke="${C.goldD}" stroke-width="5"/>`, tree(16, 178, 0.8), tree(226, 178, 0.8),
  ],
  // Trojmedzie: three granite monoliths around a stream
  s2u27: [
    shadow(112), p('M8 184C20 130 60 118 120 118s100 12 112 66c-26 7-198 7-224 0Z', C.grass), p('M150 120c40 6 74 22 82 64-20 5-60 6-100 7 20-24 26-48 18-71Z', C.grassD), fir(18, 146, 1.300), fir(42, 132, 1.300), fir(68, 124, 1.100), fir(174, 124, 1.100), fir(198, 132, 1.300), fir(222, 146, 1.300), fir(96, 122, 0.9), fir(146, 122, 0.9),
    p('M112 118c10 18-20 26-8 42 6 10-4 18-14 30h50c8-12 0-22-6-30-8-14 8-24-4-42Z', C.water), line('M112 140q8 4 14 0M106 168q10 5 22 0', C.waterL, 2.500),
    p('M86 148q34-16 68 0v6q-34-14-68 0Z', C.woodL), line('M88 140q32-15 64 0M92 150v-11M106 146v-12M120 144v-12M134 146v-12M148 150v-11', C.woodD, 2.500),
    ...[[52, 172, [C.white, C.blueD, C.berry]], [120, 112, [C.white, C.berry, C.berry]], [188, 172, [C.white, C.berry, C.blueD]]].map(([x, y, f], i) => { const s = i === 1 ? 0.8 : 1; return g(`translate(${x} ${y}) scale(${s})`, p('M-15 0-10-62l10-8 12 8 6 62Z', C.stone), p('M0-70l12 8 6 62H4Z', C.stoneD), i === 1 ? r(-9, -46, 16, 8, C.white) + r(-9, -38, 16, 8, C.berry) : i === 0 ? r(-9, -46, 16, 5.4, C.white) + r(-9, -40.6, 16, 5.4, C.blueD) + r(-9, -35.2, 16, 5.4, C.berry) : r(-9, -46, 16, 8, C.white) + r(-9, -38, 16, 8, C.berry) + p('M-9-46l8 8-8 8Z', C.blueD)) }),
  ],
  // Fujara: two-metre shepherd's flute
  s2u28: [
    shadow(100), p('M10 184c30-34 60-42 110-42s84 8 110 42c-30 7-190 7-220 0Z', C.grass), p('M120 142c50 0 84 8 110 42-20 5-70 6-110 6 26-14 26-34 0-48Z', C.grassD), sheep(46, 172, 1), sheep(22, 182, 0.8), sheep(204, 178, 1.050),
    p('M94 184c-2-40 2-66 8-74h36c8 8 12 34 10 74Z', C.white), p('M128 110h10c8 8 12 34 10 74h-18c4-30 4-54-2-74Z', C.whiteD), r(95, 146, 53, 13, C.goldD), row(5, 101, 149, 10, r, 5, 7, C.gold), p('M96 184v-22h22v22ZM124 184v-22h24v22Z', C.white), line('M121 162v22', C.whiteD, 3),
    c(118, 92, 15, C.skin), p('M118 77a15 15 0 0 1 0 30c7-8 7-22 0-30Z', C.skinD), e(118, 80, 28, 6, C.dark), p('M103 80c0-18 30-18 30 0Z', C.dark), r(103, 75, 30, 4, C.berry), c(112, 92, 1.900, C.dark), c(122, 92, 1.900, C.dark), line('M110 98q-6 3-10 0', C.dark, 2.500),
    g('translate(140 188) rotate(9)', r(-7, -178, 14, 176, C.woodL, 5), r(2, -178, 5, 176, C.wood, 2), r(-18, -150, 9, 66, C.woodL, 4), r(-12, -150, 3, 66, C.wood), r(-18, -146, 22, 4, C.woodD), r(-18, -96, 22, 4, C.woodD), many(3, (i) => c(0, -46 + i * 14, 2.600, C.dark)), many(6, (i) => p(`M-5 ${-72 + -i * 16}l5-6 5 6-5 6Z`, C.woodD)), r(-7, -10, 14, 4, C.gold), r(-7, -172, 14, 4, C.gold)),
    line('M110 118c4 14 14 18 26 16M144 116c4 10 0 22-6 30', C.white, 11), c(136, 134, 5.500, C.skin), c(138, 148, 5.500, C.skin), ...[[194, 52], [214, 80], [66, 60]].map(([x, y]) => e(x, y, 5, 4, C.dark) + line(`M${x + 4.500} ${y}v-20l9 4`, C.dark, 2.500)),
  ],
  // Oblazy mills: water, wheel, saw
  s2u29: [
    p('M0 150 30 60l30 20 34-46 34 50 40-36 30 40 42 62Z', '#a7c7ae'), ground(), fir(20, 158, 1.300), fir(222, 158, 1.300), fir(120, 136, 1.200),
    logs(26, 112, 66, 56), p('M18 114 40 74h40l20 40Z', C.shingle), p('M72 74h8l20 40H86Z', C.shingleD), line('M34 96h50M28 105h64', C.shingleD, 1.300), row(2, 36, 126, 18, sq, 9, 10, C.glass), win(74, 134, 13, 34, C.woodD),
    logs(152, 106, 64, 62), p('M144 108l20-38h40l20 38Z', C.shingle), p('M196 70h8l20 38h-14Z', C.shingleD), line('M158 90h50M152 99h64', C.shingleD, 1.300), row(2, 178, 122, 18, sq, 9, 10, C.glass), win(196, 138, 13, 30, C.woodD),
    p('M92 104l60 10v7L92 111Z', C.woodL), p('M92 104l60 10v3L92 107Z', C.water), line('M104 114v50M126 118v34', C.woodD, 3), line('M146 118c8 4 8 10 8 20', C.water, 5), wheel(140, 144, 24),
    p('M84 184c10-20 20-18 34-18h40c20 0 30 8 40 18-30 6-90 6-114 0Z', C.water), line('M108 176h24M150 172h22', C.white, 2.500), c(98, 180, 6, C.rock), c(190, 180, 7, C.rockD), c(176, 184, 5, C.rock), many(3, (i) => r(28, 170 + i * 5, 46, 5, i % 2 ? C.wood : C.woodL, 2.500)),
  ],
  // Čierny Hron forest railway
  s2u30: [
    p('M0 150c40-50 80-50 120-30s80-10 120 30Z', '#9fd0a8'), ground(), ...[[16, 158, 1.500], [44, 150, 1.300], [74, 146, 1.200], [150, 146, 1.200], [182, 148, 1.300], [208, 152, 1.400], [228, 160, 1.200], [112, 144, 1]].map(([x, y, s]) => fir(x, y, s)),
    track(178, 8, 232), engine(26, 178, C.berry, C.berryD), wagon(110, 178, C.leaf, C.leafD), wagon(174, 178, C.leaf, C.leafD), steam(38, 112, 1.150),
    many(3, (i) => c(120 + i * 12.500, 152, 3.500, C.skin)), many(3, (i) => c(184 + i * 12.500, 152, 3.500, [C.skin, C.skinD, C.skin][i])), many(8, (i) => c(20 + i * 28, 188, 1.800, [C.gold, C.white, C.berry][i % 3])),
  ],
  // Sitno: lookout on top, sleeping knights inside
  s2u31: [
    shadow(112), p('M6 186C30 130 60 90 84 78l24-14 36 2 26 16c30 20 50 60 64 104-30 6-198 6-228 0Z', C.leaf), p('M144 66l26 16c30 20 50 60 64 104-24 5-70 6-100 6 40-40 36-90 10-126Z', C.leafD), p('M78 84l8-14 14 4 12-14 16 6 14-6 14 12 16 0 6 16c-30-8-70-10-100-4Z', C.rock), p('M142 60l14 12 16 0 6 16c-14-4-28-6-40-6Z', C.rockD),
    wall(110, 30, 26, 36, C.white, C.whiteD), r(104, 28, 38, 7, C.wood), row(4, 107, 28, 9, r, 3, 7, C.woodD), cone(123, 28, 42, 16, C.shingle, C.shingleD), win(119, 42, 8, 12, C.slate), r(168, 20, 2.500, 60, C.berry), r(168, 34, 2.500, 10, C.white), r(168, 54, 2.500, 10, C.white),
    fir(40, 142, 0.8), fir(60, 122, 0.7), fir(200, 146, 0.8), fir(184, 122, 0.7), fir(28, 172, 0.9), fir(214, 174, 0.9),
    p('M58 180c-4-52 24-74 62-74s66 22 62 74Z', C.rockD), p('M66 180c-2-44 22-64 54-64s56 20 54 64Z', '#2f3b47'), p('M66 180c18-8 90-8 108 0Z', '#46545f'), line('M120 116v10', C.gold, 2), c(120, 131, 5, C.gold), c(120, 131, 12, C.gold + '55'),
    ...[[88, 0], [120, 1], [152, 0]].map(([x, m]) => g(`translate(${x} ${m ? 180 : 178})`, p('M-13 0c0-20 4-26 13-26s13 6 13 26Z', C.stone), p('M0-26c9 0 13 6 13 26H4c2-10 0-20-4-26Z', C.stoneD), p('M-9-26c-2-20 20-20 18 0-5 4-13 4-18 0Z', C.stone), r(-8, -33, 16, 4, C.dark, 1), p('M0-42c4-8 12-6 12-2-4 0-8 2-12 5Z', m ? C.berry : C.blueD), p('M-8-18h16v8c0 6-8 9-8 9s-8-3-8-9Z', m ? C.berry : C.blueD), cross(0, -5, 4.500, C.white))), label(170, 134, 13, C.white, 'z'),
  ],
  // Kežmarok articular church: plaster-coated timber, shingle roof, porthole windows
  s2u32: [
    peak(10, 70, 66, 130, 150, '#c2d2dd', '#a3b7c5'), peak(100, 170, 54, 236, 150, '#c2d2dd', '#a3b7c5'), ground(),
    wall(30, 112, 180, 58, '#fff4dc', '#ecd6a8', 0.14), p('M22 114l22-34h152l22 34Z', C.shingle), p('M176 80h20l22 34h-22Z', C.shingleD), many(4, (i) => line(`M${40 - i * 5} ${88 + i * 7}h${160 + i * 10}`, C.shingleD, 1.300)),
    p('M80 170V96l40-34 40 34v74Z', '#fff9ec'), p('M120 62l40 34v74h-16V84Z', '#ecd6a8'), p('M70 102 120 56l50 46-6 5-44-40-44 40Z', C.shingleD), r(118.500, 44, 3, 14, C.goldD), c(120, 43, 3.500, C.gold),
    ...[[96, 106], [120, 94], [144, 106], [48, 132], [64, 132], [176, 132], [192, 132]].map(([x, y]) => c(x, y, 7, C.woodD) + c(x, y, 4.800, C.glass) + r(x - 0.7, y - 5, 1.400, 10, C.woodD) + r(x - 5, y - 0.7, 10, 1.400, C.woodD)), r(100, 126, 40, 4, C.shingle), win(108, 134, 24, 36, C.woodD), r(119, 135, 2, 35, C.dark), c(116, 154, 1.600, C.gold), r(30, 166, 180, 5, C.stone), tree(18, 178, 1), tree(224, 178, 1),
  ],
  // Tatra Electric Railway
  s2u33: [
    peak(0, 54, 60, 116, 160, '#c5d3dd', '#9fb2c0'), peak(70, 130, 34, 196, 160, '#d3dee6', '#9fb2c0'), peak(150, 202, 58, 240, 160, '#c5d3dd', '#9fb2c0'), p('M130 34l-16 26 8-2 7 8 8-9 9 7ZM54 60l-12 20 8-2 6 7 8-7ZM202 58l-12 20 8-2 6 7 8-7Z', C.snow), ground(C.grass, C.grassD),
    many(11, (i) => fir(14 + i * 21, 142 + (i % 2) * 4, 0.9)), line('M4 100h232', C.dark, 1.500), r(20, 98, 4, 80, C.slate), r(216, 98, 4, 80, C.slate), line('M22 104h18M218 104h-18', C.slate, 3), track(176, 8, 232),
    g('translate(26 174)', p('M10-46h168c10 0 16 6 18 18l2 20H-8l2-20c2-12 8-18 16-18Z', C.white), p('M-8-8l1-14h204l1 14Z', C.berry), p('M150-46h28c10 0 16 6 18 18l2 20h-40c0-16-2-28-8-38Z', C.whiteD), p('M158-8c0-5 0-10-1-14h40l1 14Z', C.berryD), r(8, -50, 172, 5, C.slate, 2), p('M-3-26c2-10 6-13 13-13h6v13Z', C.dark), p('M193-26c-2-10-6-13-13-13h-6v13Z', C.dark), many(4, (i) => r(24 + i * 38, -39, 22, 13, C.glass, 2)), many(3, (i) => r(48 + i * 38, -40, 12, 30, C.berry, 1.500) + r(50 + i * 38, -37, 8, 11, C.glass, 1)), r(-6, -8, 202, 5, C.slateD), ...[14, 34, 154, 174].map((x) => c(x, -2, 5.500, C.dark) + c(x, -2, 2.200, C.stone)), line('M84-50 74-62 90-74M90-74H74M90-74h12', C.slateD, 2.500), c(-3, -14, 2.500, C.goldL), c(191, -14, 2.500, C.goldL)),
  ],
  // Podpoľanie dancers, Detva
  s2u34: [
    ground('#e7c58f', '#cfa468'), p('M14 158 28 84h184l14 74Z', '#fff0cf'), logs(30, 70, 14, 96), logs(196, 70, 14, 96), p('M20 74 120 20l100 54-8 6L120 32 28 80Z', C.shingle), p('M120 20l100 54-8 6-92-48Z', C.shingleD), zig(50, 72, 140, 5, C.berry, 2.500), c(120, 50, 8, C.gold), c(120, 50, 4, C.berry),
    // man
    g('translate(92 180)', p('M-20 0l-2-36h20l2 36ZM2 0l0-36h18l-2 36Z', C.white), p('M-22 0c-1-6 2-9 10-9h10V0ZM2 0v-9h10c7 0 9 4 8 9Z', C.dark), p('M-21-34l4-38h34l3 38c-12 4-28 4-41 0Z', C.white), p('M4-72h13l3 38c-5 2-10 3-14 3Z', C.whiteD), r(-20, -46, 39, 12, C.goldD, 2), row(5, -17, -44, 7.500, r, 4.500, 8, C.gold), zig(-16, -62, 30, 3, C.gold), c(0, -86, 13, C.skin), p('M0-99a13 13 0 0 1 0 26c6-7 6-19 0-26Z', C.skinD), p('M-13-90c0-16 26-16 26 0-8-5-18-5-26 0Z', C.dark), r(-15, -92, 30, 4, C.dark, 2), c(-3, -86, 1.700, C.dark), c(6, -86, 1.700, C.dark), line('M-3-80q5 4 9 0', C.dark, 2), line('M-16-66l-16-30', C.white, 11), c(-34, -100, 5, C.skin)),
    // woman
    g('translate(150 180)', p('M-34 0c2-30 14-40 22-46h24c10 6 22 16 24 46Z', C.berry), p('M4-46h8c10 6 22 16 24 46H12C12-20 10-34 4-46Z', C.berryD), p('M-14 0c0-26 4-38 8-46H6c4 8 8 20 8 46Z', C.white), zig(-12, -6, 24, 4, C.berry), zig(-10, -18, 20, 4, C.leaf), zig(-33, -5, 18, 3, C.gold), zig(16, -5, 18, 3, C.gold), p('M-14-44l2-26h24l2 26Z', C.leaf), p('M4-70h8l2 26H6Z', C.leafD), c(0, -84, 12, C.skin), p('M-13-84c0-18 26-18 26 0-6-7-20-7-26 0Z', '#b0662f'), many(6, (i) => c(-11 + i * 4.500, -95 - Math.sin((i / 5) * Math.PI) * 5, 3.500, [C.berry, C.white, C.gold][i % 3])), c(-5, -84, 1.700, C.dark), c(4, -84, 1.700, C.dark), line('M-5-78q4 4 8 0', C.dark, 2), line('M11-88c10 8 8 22 14 32', '#b0662f', 5), line('M14-66l18-26', C.white, 10), c(34, -95, 5, C.skin)),
    line('M108 122c10 8 18 8 28 0', C.white, 10), c(121, 127, 6, C.skin),
  ],
  // Symbolic Cemetery at Popradské pleso
  s2u35: [
    peak(20, 90, 24, 170, 170, '#bccad5', '#94a7b5'), peak(110, 184, 40, 238, 170, '#bccad5', '#94a7b5'), ground(), ...[[18, 158, 1.400], [40, 148, 1.200], [204, 150, 1.200], [226, 160, 1.400], [66, 140, 0.9], [180, 142, 0.9]].map(([x, y, s]) => fir(x, y, s)),
    p('M84 170v-46c0-6 6-10 12-10h48c6 0 12 4 12 10v46Z', C.white), p('M130 114h14c6 0 12 4 12 10v46h-20c2-20 0-40-6-56Z', C.whiteD), p('M74 126C92 116 104 98 108 80h24c4 18 16 36 34 46-20-6-72-6-92 0Z', C.shingle), p('M120 80h12c4 18 16 36 34 46-10-3-28-4-46-4Z', C.shingleD), many(4, (i) => line(`M${104 - i * 6} ${90 + i * 9}q16-3 ${32 + i * 12} 0`, C.shingleD, 1.400)), r(110, 68, 20, 12, C.woodD), row(3, 112, 70, 6, r, 3, 9, C.cream), cone(120, 69, 32, 16, C.shingle, C.shingleD), cross(120, 54, 6), c(120, 76, 3, C.gold),
    win(108, 134, 24, 36, C.dark), line('M114 170v-26M120 170v-30M126 170v-26', C.slate, 1.800), c(95, 140, 5.500, C.berry), c(95, 140, 2.500, C.white), c(145, 140, 5.500, C.berry), c(145, 140, 2.500, C.white),
    ...[[54, 178, 1.200, C.berry, C.gold], [188, 178, 1.200, C.blueD, C.white], [28, 184, 0.9, C.leafD, C.gold], [212, 184, 0.9, C.goldD, C.berry]].map(([x, y, s, a, b]) => g(`translate(${x} ${y}) scale(${s})`, r(-3.500, -44, 7, 44, a, 1), r(-13, -35, 26, 7, a, 2), p('M-15-38 0-52 15-38l-3 3L0-46l-12 11Z', C.woodD), zig(-10, -30, 20, 3, b, 1.600), p('M0-22l3 4-3 4-3-4ZM0-12l3 4-3 4-3-4Z', b))),
    c(78, 178, 8, C.rock), c(160, 178, 9, C.rockD), c(148, 183, 6, C.rock), c(94, 184, 6, C.rockD),
  ],
  // Zvolen Castle: a compact white block with corner turrets
  s2u36: [
    hill(134), wall(48, 74, 144, 62, C.white, C.whiteD, 0.2), merlons(48, 74, 144, 16, C.white, 7), p('M58 68h124l-16-24H74Z', C.tile), p('M150 44h16l16 24h-20Z', C.tileD), r(84, 38, 7, 14, C.creamD), r(146, 38, 7, 14, C.creamD),
    ...[48, 192].map((x) => tower(x, 62, 20, 98, 24, { a: C.white, b: C.whiteD, ra: C.slate, rb: C.slateD }) + p(`M${x - 10} 98h20l-7 9h-6Z`, C.stoneD) + sq(x - 2.500, 72, 5, 9)), tower(98, 60, 14, 84, 18, { a: C.white, b: C.whiteD, ra: C.slate, rb: C.slateD }), tower(142, 60, 14, 84, 18, { a: C.white, b: C.whiteD, ra: C.slate, rb: C.slateD }),
    row(8, 66, 88, 14, sq, 7, 11, C.slate), row(3, 66, 110, 14, win, 7, 13, C.slate), row(3, 150, 110, 14, win, 7, 13, C.slate), win(111, 106, 18, 30, C.woodD), r(107, 102, 26, 4, C.sandD),
    p('M28 150c20-12 50-16 92-16s72 4 92 16l4 16c-26-12-60-14-96-14s-70 2-96 14Z', C.sand), p('M160 136c24 2 40 6 52 14l4 16c-14-7-32-10-50-12Z', C.sandD), row(9, 44, 146, 19, sq, 4, 5, C.woodD), tree(30, 182, 0.9), tree(56, 184, 0.8), tree(186, 184, 0.8), tree(212, 182, 0.9), p('M112 188l4-36h8l4 36Z', '#efe0c4'),
  ],
  // Bača, his koliba, his cheese
  s2u37: [
    p('M0 160c40-60 90-56 130-34s70-14 110 34Z', '#9fd0a8'), ground(), fir(222, 156, 1.400), fir(204, 150, 1.100), fir(14, 156, 1.200),
    logs(118, 112, 86, 56), p('M108 114l28-42h50l28 42Z', C.shingle), p('M176 72h10l28 42h-18Z', C.shingleD), line('M126 92h70M118 102h86', C.shingleD, 1.400), win(164, 128, 18, 40, C.dark), r(130, 126, 18, 14, C.glass), r(138, 126, 2, 14, C.woodD), steam(150, 62, 0.6),
    ...[0, 1, 2].map((i) => c(140 + i * 15, 178, 7.500, '#fff0c8') + p(`M${140 + i * 15} 170.500a7.500 7.500 0 0 1 0 15c4-4 4-11 0-15Z`, '#ecd08d')), r(128, 183, 60, 4, C.woodD, 2),
    g('translate(72 184)', p('M-13 0v-36h12V0ZM2 0v-36h12V0Z', C.white), r(-15, -7, 14, 7, C.woodD, 2), r(2, -7, 14, 7, C.woodD, 2), p('M-17-34l3-40h29l3 40c-10 4-25 4-35 0Z', C.white), p('M-24-30c0-26 4-42 14-46l2 48ZM25-30c0-26-4-42-13-46l-3 48Z', '#8a5a3c'), r(-13, -46, 27, 13, C.goldD, 2), row(4, -10, -44, 6.500, r, 4, 9, C.gold), c(0, -88, 13, C.skin), p('M0-101a13 13 0 0 1 0 26c6-7 6-19 0-26Z', C.skinD), line('M-8-83q4 4 8 0 4 4 8 0', C.white, 4), c(-5, -90, 1.800, C.dark), c(5, -90, 1.800, C.dark), e(0, -97, 25, 5.500, C.dark), p('M-13-97c0-17 26-17 26 0Z', C.dark), r(-13, -102, 26, 4, C.berry), line('M-28 0v-92', C.woodL, 4), p('M-38-92c4-8 12-8 20-4-6 2-8 5-9 9h-8Z', C.stone), c(-27, -52, 5, C.skin)),
    sheep(112, 186, 0.95), sheep(28, 178, 0.85),
  ],
  // Hronský Beňadik: fortified Gothic abbey
  s2u38: [
    hill(126), wall(86, 76, 96, 56, C.cream, C.creamD, 0.16), p('M80 78l16-32h76l16 32Z', C.tile), p('M156 46h16l16 32h-20Z', C.tileD), row(5, 100, 88, 15, win, 7, 28, C.slate), many(6, (i) => r(94 + i * 15, 82, 3, 50, C.creamD)),
    tower(72, 54, 22, 134, 42, { a: C.cream, b: C.creamD, ra: C.slate, rb: C.slateD }), tower(108, 54, 22, 134, 42, { a: C.cream, b: C.creamD, ra: C.slate, rb: C.slateD }), wall(82, 70, 16, 64, C.cream, C.creamD), p('M80 72l10-16 10 16Z', C.cream), c(90, 86, 6, C.slate), c(90, 86, 3, C.gold), p('M82 134v-20a8 8 0 0 1 16 0v20Z', C.woodD), row(2, 69, 62, 36, win, 6, 14), row(2, 69, 88, 36, win, 6, 14), cross(72, 14, 4), cross(108, 14, 4),
    wall(178, 92, 34, 44, C.sand, C.sandD), roof(174, 94, 42, 14), row(2, 184, 104, 12, sq, 6, 9, C.slate),
    p('M34 150l10-20h160l12 20 4 16c-30-10-66-12-100-12s-66 2-94 12Z', C.stone), p('M172 130h32l12 20 4 16c-14-5-30-8-46-10Z', C.stoneD), merlons(44, 130, 160, 16, C.stone, 5), wall(36, 116, 22, 40, C.stone, C.stoneD), cone(47, 117, 28, 18), win(44, 126, 6, 11), row(7, 72, 138, 18, sq, 4, 6), tree(26, 182, 0.9), tree(212, 182, 0.9), tree(74, 180, 0.7), tree(170, 182, 0.8),
  ],
  // Veľký Rozsutec: jagged dolomite crown over flowering meadows
  s2u39: [
    shadow(112), p('M4 186 44 128l26-10 16-34 12 2 8-30 10 8 12-30 14 22 10-6 8 32 12 4 14 32 24 12 30 56Z', C.rockL), p('M128 34l14 22 10-6 8 32 12 4 14 32 24 12 30 56h-80l-14-54-12-34Z', C.rockD), p('M86 84l12 2 8-30 10 8-6 34-14 22-18 6Z', '#dfe6eb'), line('M118 70l-6 34M140 70l6 34M160 92l8 30M100 100l-8 22', '#93a1ae', 3),
    p('M4 186c10-30 34-54 66-56 30 14 72 14 102-2 34 4 54 30 64 58-30 6-202 6-232 0Z', C.fir), p('M172 128c34 4 54 30 64 58-20 4-60 5-100 5 26-16 40-40 36-63Z', C.firD), many(9, (i) => fir(38 + i * 21, 148 + Math.abs(4 - i) * 2, 0.7)),
    p('M4 186c36-24 76-28 116-28s80 4 116 28c-30 6-202 6-232 0Z', C.grass), p('M120 158c40 0 80 4 116 28-20 4-70 5-116 5 26-8 26-24 0-33Z', C.grassD),
    ...[[34, 180, C.gold], [54, 174, C.berry], [76, 182, C.white], [98, 172, C.gold], [118, 182, C.berry], [142, 174, C.white], [164, 182, C.gold], [186, 176, C.berry], [206, 183, C.white], [66, 168, C.white], [152, 166, C.gold]].map(([x, y, col]) => line(`M${x} ${y}v7`, C.leafD, 1.800) + many(5, (i) => c(x + Math.cos(i * 1.257) * 2.800, y + Math.sin(i * 1.257) * 2.800, 2, col)) + c(x, y, 1.600, C.ember)),
    line('M60 50q5-6 9 0 4-6 9 0M176 44q5-6 9 0 4-6 9 0', C.dark, 2.500),
  ],
  // Vartovka: stone watchtower with a signal fire
  s2u40: [
    hill(140), wall(96, 74, 48, 90, C.stone, C.stoneD), many(8, (i) => many(4, (j) => r(99 + j * 11 + (i % 2) * 4, 80 + i * 10, 8, 5, j > 2 ? '#8696a3' : '#acb8c1', 2))),
    r(80, 46, 80, 30, C.wood), r(134, 46, 26, 30, C.woodD), many(10, (i) => r(83 + i * 8, 48, 1.400, 26, C.woodD)), row(4, 90, 53, 17, sq, 8, 8), p('M72 48 120 14l48 34Z', C.shingle), p('M120 14l48 34h-40Z', C.shingleD), line('M84 76l12 14M156 76l-12 14', C.woodD, 5), win(112, 132, 16, 32, C.woodD), win(116, 96, 8, 14),
    line('M150 92l26 22M156 164l20-50M152 128h20', C.woodD, 4), many(5, (i) => line(`M${174 - i * 4} ${118 + i * 10}h8`, C.woodL, 3)),
    // beacon and its answer on the next hill
    line('M42 176l16-12M58 176l-16-12', C.woodD, 5), p('M50 172c-13 0-15-13-7-22 0 6 4 6 5 3 0-8-1-12 4-20 1 9 10 13 10 25 0 8-5 14-12 14Z', C.ember), p('M50 172c-6 0-7-6-3-11 1 3 3 3 4-3 4 4 5 14-1 14Z', C.goldL), line('M52 128c-8-10 8-16 0-28s6-14 2-24', '#8a97a3', 6, 'opacity=".55"'),
    p('M186 168c10-18 20-26 30-26 8 2 14 14 20 30Z', C.leafD), p('M214 142c-5 0-6-6-3-10 1 2 2 2 3-6 5 5 6 16 0 16Z', C.ember), line('M216 122c-4-6 4-10 0-18', '#8a97a3', 4, 'opacity=".55"'), tree(78, 180, 0.7), tree(186, 184, 0.8), tree(22, 180, 0.7),
  ],
}
