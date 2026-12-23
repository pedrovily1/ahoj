// Section 1: Bratislava and the west.
import { C, c, cone, cross, e, fir, flag, g, ground, hill, line, many, merlons, onion, p, paving, r, roof, row, shadow, sq, tower, tree, wall, water, win } from './kit.mjs'

export default {
  // Bratislava Castle: white block, red roof, four corner towers
  s1u1: [
    hill(128),
    tower(84, 50, 16, 80, 20, { a: C.white, b: C.whiteD }), tower(156, 52, 16, 80, 20, { a: C.white, b: C.whiteD }),
    wall(64, 78, 112, 56, C.white, C.whiteD, 0.2), roof(60, 80, 120, 20, C.tile, C.tileD, 14),
    tower(62, 58, 22, 138, 26, { a: C.white, b: C.whiteD }), tower(178, 62, 20, 138, 24, { a: C.white, b: C.whiteD }),
    row(7, 82, 88, 12, sq, 5, 8, C.slate), row(7, 82, 104, 12, sq, 5, 8, C.slate), win(114, 118, 12, 18, C.woodD),
    row(2, 57, 68, 7, sq, 3.5, 6), row(2, 173, 72, 7, sq, 3.5, 6), sq(59, 92, 6, 8, C.slate), sq(175, 92, 6, 8, C.slate),
    p('M30 156c30-14 60-18 90-18s60 4 90 18l-4 10c-28-12-56-16-86-16s-58 4-86 16Z', C.creamD), p('M30 156c30-14 60-18 90-18s60 4 90 18l-1 3c-29-12-58-17-89-17s-60 5-89 17Z', C.cream),
    tree(34, 178, 0.9), tree(52, 184, 0.7), tree(204, 180, 0.9), tree(186, 186, 0.7),
  ],
  // Čumil: bronze worker leaning out of a manhole
  s1u2: [
    shadow(110), e(120, 160, 112, 28, '#d9c7a5'), e(120, 157, 112, 27, '#efe0c4'),
    many(5, (i) => many(9, (j) => { const x = 28 + j * 23 + (i % 2) * 11, y = 138 + i * 10; return Math.hypot((x - 116) / 100, (y - 157) / 23) < 0.95 ? r(x, y, 17, 6, '#dfcba6', 3) : '' })),
    e(118, 154, 56, 16, C.slateD), e(118, 156, 48, 12, '#15222f'),
    g('rotate(-14 196 146)', e(196, 150, 30, 9, C.slateD), e(196, 146, 30, 9, C.slate), e(196, 146, 21, 5.500, C.slateD)),
    p('M86 158c0-34 14-50 34-50s34 16 34 50c-16 6-52 6-68 0Z', C.bronze), p('M120 108c20 0 34 16 34 50-6 3-16 4-26 4 8-16 6-40-8-54Z', C.bronzeD),
    // folded arms on the rim
    p('M66 150c10-12 30-16 46-12l22 8c6 8 0 14-8 14H78c-10 0-16-4-12-10Z', '#b98f55'), p('M172 150c-10-12-30-16-42-10l-26 10c-2 8 4 11 12 11h46c10 0 14-5 10-11Z', C.bronze), line('M106 152c10-6 22-8 34-6', C.bronzeD, 2.5),
    // head, chin on arms
    p('M92 100c0-20 12-32 28-32s28 12 28 32c0 22-12 38-28 38s-28-16-28-38Z', '#c59a5e'), p('M120 68c16 0 28 12 28 32 0 22-12 38-28 38 14-14 18-46 0-70Z', C.bronze),
    p('M84 90c0-28 16-42 36-42s36 14 36 42c-20-9-52-9-72 0Z', C.bronzeD), p('M84 90c0-28 16-42 36-42-14 8-20 22-20 38-6 1-11 2-16 4Z', C.bronze), p('M80 92c22-12 58-12 80 0-2 6-6 7-10 5-20-8-40-8-60 0-4 2-8 1-10-5Z', C.bronze),
    c(108, 108, 4, C.dark), c(132, 108, 4, C.dark), c(109.5, 106.5, 1.3, C.white), c(133.5, 106.5, 1.3, C.white),
    p('M116 110h8l3 10c-4 4-10 4-14 0Z', C.bronzeD), line('M108 126q12 9 24 0', C.dark, 3),
  ],
  // Most SNP: leaning pylon, flying-saucer restaurant, one fan of cables
  s1u3: [
    shadow(112), water(150),
    tree(18, 152, 0.8), tree(34, 154, 0.7), tree(222, 152, 0.9), tree(206, 154, 0.7),
    line('M176 50 20 128M176 54 62 131M176 58 104 133M182 50 230 126', C.slate, 2),
    p('M168 48h7l-8 104h-14ZM184 48h7l12 104h-14Z', C.stone), p('M171 48h4l-8 104h-7ZM188 48h3l12 104h-7Z', C.stoneD), r(162, 104, 34, 5, C.stoneD),
    p('M2 134C60 122 180 122 238 134v9C180 131 60 131 2 143Z', C.white), p('M2 139C60 127 180 127 238 139v4C180 131 60 131 2 143Z', C.stoneD),
    e(180, 44, 42, 8, C.slateD), p('M138 40c10-14 24-18 42-18s32 4 42 18c-14 10-70 10-84 0Z', C.white), p('M180 22c18 0 32 4 42 18-7 5-24 7-42 7 16-6 16-18 0-25Z', C.whiteD),
    p('M141 38c12 8 66 8 78 0l-3-4c-14 6-58 6-72 0Z', C.blueD), row(8, 148, 35, 9, sq, 5, 3, C.glass), r(179, 8, 2, 15, C.slate), c(180, 8, 2.5, C.berry),
    line('M22 172h28M150 170h34', C.waterL, 3),
  ],
  // Michael's Gate: white tower, green baroque helmet, archway between old houses
  s1u4: [
    paving(),
    wall(26, 104, 54, 72, '#ffd98a', '#f2bf5e', 0.25), roof(22, 106, 62, 16), row(3, 34, 114, 15, sq, 7, 11, C.slate), row(3, 34, 134, 15, sq, 7, 11, C.slate), win(34, 156, 11, 20, C.woodD), win(56, 156, 14, 20, C.woodD),
    wall(160, 98, 54, 78, '#f7b3a1', '#e59180', 0.3), roof(156, 100, 62, 16, C.tile, C.tileD), row(3, 168, 108, 15, sq, 7, 11, C.slate), row(3, 168, 130, 15, sq, 7, 11, C.slate), win(170, 154, 12, 22, C.woodD), win(192, 154, 12, 22, C.woodD),
    wall(88, 96, 64, 80, C.white, C.whiteD), r(84, 94, 72, 6, C.whiteD), wall(96, 58, 48, 38, C.white, C.whiteD), r(92, 55, 56, 5, C.whiteD),
    c(120, 76, 9, C.gold), c(120, 76, 7, C.white), line('M120 71v5l4 2', C.dark, 1.6),
    p('M94 55c0-16 14-14 16-24h20c2 10 16 8 16 24Z', C.copper), p('M120 31h10c2 10 16 8 16 24h-26Z', C.copperD), wall(112, 20, 16, 12, C.cream, C.creamD), p('M109 20c0-7 7-7 8-13h6c1 6 8 6 8 13Z', C.copper), p('M120 7h3c1 6 8 6 8 13h-11Z', C.copperD), r(119, 0, 2, 8, C.goldD), c(120, 2, 2.5, C.gold),
    win(104, 134, 32, 42, C.dark), p('M104 176v-26a16 16 0 0 1 8-14v40Z', C.slate), row(2, 98, 106, 39, win, 6, 11, C.slate), row(1, 116, 108, 0, win, 8, 13, C.slate),
  ],
  // Slovak National Theatre: cream neo-Renaissance front, arcade, muses on the roof
  s1u5: [
    paving(),
    wall(24, 84, 192, 88, '#ffe9bf', '#f0cd90', 0.14), r(20, 80, 200, 6, C.sandD), r(24, 122, 192, 4, C.sandD),
    p('M30 80c2-18 12-24 28-24s26 6 28 24ZM154 80c2-18 12-24 28-24s26 6 28 24Z', C.copper), p('M58 56c16 0 26 6 28 24H64c4-8 2-18-6-24ZM182 56c16 0 26 6 28 24h-22c4-8 2-18-6-24Z', C.copperD),
    wall(74, 70, 92, 102, '#fff4dc', '#f3d9a6', 0.16), r(70, 66, 100, 6, C.sandD), p('M82 66 120 42l38 24Z', '#fff4dc'), p('M120 42l38 24h-38Z', '#f3d9a6'), c(120, 58, 5, C.goldD),
    many(5, (i) => win(80 + i * 17, 84, 12, 30, C.slateD) + r(80 + i * 17, 106, 12, 8, C.sandD)), many(5, (i) => win(80 + i * 17, 134, 12, 38, C.woodD)),
    row(3, 32, 94, 14, win, 8, 20, C.slate), row(3, 172, 94, 14, win, 8, 20, C.slate), row(3, 32, 136, 14, win, 8, 22, C.slate), row(3, 172, 136, 14, win, 8, 22, C.slate),
    // Thalia with panthers, simplified to a lyre group
    p('M110 42c-6-10-2-18 4-20M130 42c6-10 2-18-4-20', 'none', `stroke="${C.goldD}" stroke-width="3.500" stroke-linecap="round"`), line('M114 24h12M117 26v14M120 26v14M123 26v14', C.goldD, 1.6), r(108, 40, 24, 4, C.goldD),
    // Ganymede's fountain
    e(120, 180, 32, 7, C.stoneD), e(120, 178, 28, 5, C.water), p('M114 178l3-12h6l3 12Z', C.bronzeD), line('M112 164q-8 2-10 12M128 164q8 2 10 12', C.waterD, 2), c(120, 163, 4, C.bronze),
  ],
  // The Blue Church: Art Nouveau, round tower, everything blue
  s1u6: [
    ground(),
    wall(96, 92, 100, 82, '#cfeaff', '#a9d6f7', 0.2), p('M90 94c10-34 30-44 56-44s46 10 56 44Z', '#4aa3e8'), p('M146 50c26 0 46 10 56 44h-40c4-18-2-34-16-44Z', '#2b84cf'), many(6, (i) => line(`M${106 + i * 15} 88v-${[14, 26, 32, 32, 26, 14][i]}`, '#7cc2f3', 1.500)),
    p('M116 174v-54c0-20 10-30 26-30s26 10 26 30v54Z', '#e6f5ff'), p('M150 91c12 3 18 13 18 29v54h-14v-54c0-14-1-22-4-29Z', '#c0e2fa'), win(131, 146, 22, 28, C.navy), c(142, 122, 10, '#4aa3e8'), c(142, 122, 6.500, '#ffe39a'), line('M126 104q16-14 32 0', '#4aa3e8', 3),
    win(102, 118, 8, 24, C.navy), win(176, 118, 8, 24, C.navy), r(92, 150, 104, 4, '#4aa3e8'),
    wall(56, 58, 38, 116, '#dff1ff', '#b5dbf7'), r(52, 90, 46, 5, '#4aa3e8'), r(52, 56, 46, 5, '#4aa3e8'), c(75, 76, 8, C.white), line('M75 71v5l3 2', C.navy, 1.600), r(56, 134, 38, 4, '#4aa3e8'),
    wall(61, 38, 28, 19, '#dff1ff', '#b5dbf7'), row(3, 64, 42, 8, win, 5, 13, C.navy), p('M56 38c0-18 10-26 19-26s19 8 19 26Z', '#4aa3e8'), p('M75 12c9 0 19 8 19 26H82c2-10 0-20-7-26Z', '#2b84cf'), cross(75, 13, 6), win(69, 104, 12, 20, C.navy), win(67, 150, 16, 24, C.navy),
    tree(26, 178, 1.200), tree(214, 180, 1),
  ],
  // Devín: ruin on a cliff over the Danube and Morava, the little Maiden Tower on its own needle
  s1u7: [
    shadow(112),
    p('M58 176 70 112l18-26 26-14 44 2 30 22 20 40 16 40Z', C.rock), p('M158 74l30 22 20 40 16 40h-50l-20-50Z', C.rockD), p('M70 112l18-26 26-14-8 40-16 30Z', C.rockL), line('M112 96l-6 30M140 92l6 36M96 130l-8 24', C.rockD, 3),
    p('M98 78V52l8 4 4-8h12l2 10 10-2V44l14-6 8 8 2 14 10 4v16Z', C.cream), p('M134 56V44l14-6 8 8 2 14 10 4v16h-28Z', C.creamD), win(106, 62, 6, 10), win(144, 52, 6, 11), sq(120, 62, 5, 7), p('M172 96V80l8 3 4-5 8 4v24Z', C.creamD), sq(179, 88, 4, 6),
    p('M22 178 30 112l12-10 12 12 8 64Z', C.rock), p('M42 102l12 12 8 64H44Z', C.rockD), wall(33, 76, 18, 28, C.cream, C.creamD), merlons(33, 76, 18, 3, C.cream), win(39, 84, 5, 9), flag(42, 74, C.gold),
    p('M64 128l20-6 16 6 20-4 22 6 22-6 18 6v9l-18-5-22 6-22-6-20 4-16-6-20 6Z', C.sandD),
    water(166), tree(206, 170, 0.8), tree(74, 172, 0.7), tree(190, 172, 0.6),
  ],
  // Smolenice: fairy-tale white castle with one tall tower, deep woods
  s1u8: [
    hill(118),
    fir(40, 164, 0.9), fir(200, 162, 0.9), fir(56, 150, 0.8), fir(186, 148, 0.8),
    wall(70, 88, 102, 44, C.white, C.whiteD, 0.25), roof(66, 90, 60, 18), roof(118, 90, 58, 22), row(5, 78, 98, 11, sq, 5, 9, C.slate), row(3, 140, 98, 10, sq, 5, 9, C.slate), row(5, 78, 114, 11, sq, 5, 8, C.slate),
    tower(70, 76, 16, 134, 24, { a: C.white, b: C.whiteD }), tower(172, 80, 18, 134, 26, { a: C.white, b: C.whiteD }),
    wall(112, 38, 28, 96, C.white, C.whiteD), r(107, 46, 38, 6, C.sandD), row(3, 113, 40, 9, sq, 4, 5), p('M108 38l6-10h24l6 10Z', C.copper), p('M126 28h12l6 10h-18Z', C.copperD), cone(126, 29, 22, 20, C.copper, C.copperD), r(125, 2, 2, 8, C.goldD),
    row(2, 118, 60, 11, win, 5, 10), row(2, 118, 80, 11, win, 5, 10), win(119, 112, 14, 22, C.woodD),
    p('M50 134h140v12c-40-4-100-4-140 0Z', C.creamD), merlons(50, 134, 140, 16, C.cream), sq(68, 95, 4, 8), sq(170, 98, 4, 8),
    fir(74, 176, 1), fir(98, 180, 0.8), fir(152, 180, 0.9), fir(176, 176, 1), fir(126, 184, 0.7),
  ],
  // Trnava, "Little Rome": a skyline of church towers behind the brick town wall
  s1u9: [
    paving(),
    wall(34, 96, 60, 60, C.cream, C.creamD, 0.2), roof(30, 98, 68, 26),
    tower(48, 58, 20, 156, 0, { a: C.cream, b: C.creamD }), onion(48, 58, 22, C.slate, C.slateD), tower(80, 58, 20, 156, 0, { a: C.cream, b: C.creamD }), onion(80, 58, 22, C.slate, C.slateD), row(2, 45.500, 66, 32, win, 5, 12), row(2, 45.500, 92, 32, win, 5, 12), cross(48, 25, 4), cross(80, 25, 4),
    wall(146, 100, 62, 56, '#ffe0a6', '#eebf74', 0.25), p('M146 100q31-34 62 0Z', C.tile), tower(156, 74, 18, 156, 0, { a: '#ffe0a6', b: '#eebf74' }), onion(156, 74, 20), tower(198, 74, 18, 156, 0, { a: '#ffe0a6', b: '#eebf74' }), onion(198, 74, 20), row(2, 153.500, 84, 42, win, 5, 12), win(170, 112, 14, 22, C.woodD), cross(156, 44, 4), cross(198, 44, 4),
    wall(108, 48, 26, 108, C.white, C.whiteD), r(103, 60, 36, 5, C.stoneD), c(121, 78, 9, C.goldD), c(121, 78, 7, C.white), line('M121 73v5l4 2', C.dark, 1.600), onion(121, 48, 26), r(120, 4, 2, 10, C.goldD), c(121, 4, 2.500, C.gold), row(2, 114, 96, 10, win, 5, 11), row(1, 118, 50, 0, win, 6, 9),
    wall(16, 146, 208, 32, '#d98a63', '#b86a47', 0.12), merlons(16, 146, 208, 18, '#d98a63', 6), many(3, (i) => line(`M20 ${154 + i * 8}h200`, '#c67852', 1.500)), win(108, 152, 26, 26, C.dark),
    wall(28, 138, 22, 40, '#e39a72', '#b86a47'), merlons(28, 138, 22, 4, '#e39a72', 5), wall(190, 138, 22, 40, '#e39a72', '#b86a47'), merlons(190, 138, 22, 4, '#e39a72', 5), win(36, 150, 5, 10), win(198, 150, 5, 10),
  ],
  // Nitra Castle: cathedral with a green spire above the wall, Nitra below
  s1u10: [
    hill(112),
    wall(118, 80, 84, 40, '#ffe3b0', '#eec383', 0.2), roof(114, 82, 92, 20), row(7, 126, 90, 10.500, sq, 5, 8, C.slate), row(7, 126, 104, 10.500, sq, 5, 8, C.slate),
    wall(60, 84, 44, 36, C.white, C.whiteD, 0.2), roof(54, 86, 54, 24), row(3, 66, 94, 10, win, 5, 16, C.slate),
    wall(92, 46, 28, 76, C.white, C.whiteD), r(89, 62, 34, 4, C.stoneD), r(89, 44, 34, 4, C.stoneD), onion(106, 45, 28), r(105, 2, 2, 8, C.goldD), cross(106, 9, 4), c(106, 76, 7.500, C.goldD), c(106, 76, 5.500, C.white), line('M106 72v4l3 1', C.dark, 1.400), row(2, 98, 49, 11, win, 5, 10), win(103, 92, 6, 12),
    p('M40 124l12-6h146l14 8 6 22-20-8H60l-26 10Z', C.sand), p('M170 118h28l14 8 6 22-20-8h-24Z', C.sandD), row(6, 66, 126, 22, sq, 4, 6, C.woodD), p('M32 150l8-26 16 6-4 12Z', C.sandD),
    tree(30, 180, 0.9), tree(52, 178, 1), tree(78, 172, 1), tree(104, 176, 0.9), tree(130, 172, 1.050), tree(158, 176, 0.9), tree(184, 174, 1), tree(208, 180, 0.9),
  ],
  // Skalický trdelník: spiral pastry rolled in sugar and nuts, on an embroidered cloth
  s1u11: [
    shadow(104), p('M14 176 40 146h160l26 30c-40 12-172 12-212 0Z', C.white), p('M14 176c40 12 172 12 212 0l-3-4c-44 10-162 10-206 0Z', C.berry), line('M34 164l8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6', C.berry, 2.500),
    ...[[52, 150, -8], [148, 152, 8]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M-26-86h64v84c-12 8-52 8-64 0Z', '#d9914a'), p('M20-86h18v84c-4 3-10 4-18 5Z', '#b36c2c'), many(5, (i) => line(`M-26 ${-68 + i * 16}q32 14 64-4`, '#a35f25', 4) + line(`M-24 ${-74 + i * 16}q26 10 50 0`, '#f0b775', 3)), e(6, -86, 32, 10, '#e8a963'), e(6, -86, 21, 6, '#6d3b16'), many(16, (i) => r(-22 + ((i * 23) % 56), -78 + ((i * 31) % 74), 5, 3, i % 2 ? '#fff1d6' : '#8a4b22', 1.500)))),
    g('translate(100 158) rotate(90) scale(.8)', p('M-24-40h46V46c-10 6-36 6-46 0Z', '#e39f58'), p('M8-40h14V46c-3 2-8 3-14 4Z', '#b36c2c'), many(5, (i) => line(`M-24 ${-24 + i * 16}q23 12 46-3`, '#a35f25', 4)), e(-1, -40, 23, 8, '#f0b775'), e(-1, -40, 14, 4.500, '#6d3b16'), many(9, (i) => r(-18 + ((i * 17) % 34), -28 + ((i * 29) % 66), 5, 3, i % 2 ? '#fff1d6' : '#8a4b22', 1.500))),
  ],
  // Bojnice: the romantic castle with a forest of pointed roofs, lake in front
  s1u12: [
    hill(120),
    wall(58, 86, 126, 50, C.sand, C.sandD, 0.25), roof(54, 88, 80, 22, C.slate, C.slateD), roof(118, 88, 70, 26, C.slate, C.slateD),
    tower(98, 48, 18, 100, 38, { a: C.cream, b: C.creamD, ra: C.slate, rb: C.slateD }), tower(140, 44, 16, 100, 40, { a: C.cream, b: C.creamD, ra: C.slate, rb: C.slateD }), tower(120, 58, 22, 136, 44, { a: C.cream, b: C.creamD, ra: C.slate, rb: C.slateD }),
    tower(66, 74, 24, 142, 44, { a: C.sand, b: C.sandD, ra: C.slate, rb: C.slateD }), tower(178, 66, 28, 142, 48, { a: C.sand, b: C.sandD, ra: C.slate, rb: C.slateD }), r(162, 76, 32, 4, C.creamD), r(52, 84, 28, 4, C.creamD),
    row(2, 60, 92, 9, win, 5, 10), row(2, 171, 86, 10, win, 5, 11), row(2, 171, 108, 10, win, 5, 11), row(2, 60, 112, 9, win, 5, 10), row(2, 114, 68, 9, win, 4, 10), win(95, 58, 5, 11), win(137, 56, 5, 11), row(2, 88, 98, 12, win, 6, 13, C.slate), row(2, 142, 98, 12, win, 6, 13, C.slate), win(112, 112, 16, 26, C.woodD),
    ...[[66, 31], [120, 15], [178, 19], [98, 11], [140, 5]].map(([x, y]) => c(x, y, 2, C.gold)),
    p('M42 146c40-10 120-10 156 0l4 12H38Z', C.rock), p('M150 139c20 1 36 3 48 7l4 12h-44Z', C.rockD), tree(40, 166, 1), tree(62, 164, 0.8), tree(200, 166, 1.050), tree(178, 164, 0.8), tree(100, 162, 0.6), tree(146, 162, 0.6),
    p('M14 180c30-16 60-18 106-18s80 4 106 18c-34 8-178 8-212 0Z', C.water), line('M60 172h26M120 177h34M160 170h20', C.waterL, 2.500), g('translate(104 172)', e(0, 0, 8, 4, C.white), line('M-6-1q-6-4-3-10', C.white, 3), c(-9, -11, 2.200, C.white), p('M-11-12l-4 2 4 1Z', C.ember)),
  ],
  // Piešťany: the Crutch Breaker in front of the Colonnade Bridge
  s1u13: [
    shadow(110), water(154), r(4, 128, 232, 10, C.white), r(4, 136, 232, 5, C.whiteD), many(5, (i) => p(`M${22 + i * 46} 141h14l4 26h-22Z`, C.stone)),
    r(4, 92, 232, 7, C.white), r(4, 98, 232, 3, C.whiteD), many(13, (i) => r(10 + i * 18, 100, 3.500, 28, C.white)), many(13, (i) => r(12 + i * 18, 100, 1.500, 28, C.stoneD)),
    p('M84 184l6-28h60l6 28c-16 5-56 5-72 0Z', C.stone), p('M124 156h26l6 28c-8 3-20 4-32 4Z', C.stoneD),
    // figure snapping the crutch over his raised knee
    p('M108 156l4-44 14-4 2 20-6 28Z', C.bronzeD), p('M118 112l28-6 6 12-6 38h-12l2-32-14 2Z', C.bronze), p('M98 74c4-14 28-18 36-6l-4 46-24 2Z', C.bronze), p('M122 62c8 0 12 4 12 6l-4 46-12 1c6-16 8-36 4-53Z', C.bronzeD),
    line('M102 74 80 92l10 14M132 72l26 14 6 14', C.bronze, 9), c(120, 48, 12, C.bronze), p('M120 36a12 12 0 0 1 0 24c6-6 6-18 0-24Z', C.bronzeD), p('M108 46c2-12 20-14 24-2-8-2-16-2-24 2Z', C.bronzeD),
    line('M62 90 122 108M126 112l54-14', C.woodL, 5), line('M56 84l10 14', C.woodL, 6), p('M118 104l4 4-3 3 7 2-1-8Z', C.gold), line('M122 96l-3-8M130 98l5-7', C.gold, 2.500),
  ],
  // Topoľčianky: classicist front with columns under a green dome
  s1u14: [
    ground(),
    fir(26, 172, 1.500), fir(214, 172, 1.500), fir(44, 170, 1.100), fir(198, 170, 1.100),
    wall(44, 104, 152, 66, C.white, C.whiteD, 0.14), roof(40, 106, 160, 18, C.slate, C.slateD), row(3, 54, 114, 14, sq, 7, 14, C.slate), row(3, 152, 114, 14, sq, 7, 14, C.slate), row(3, 54, 140, 14, sq, 7, 16, C.slate), row(3, 152, 140, 14, sq, 7, 16, C.slate),
    wall(96, 62, 48, 20, C.cream, C.creamD), row(5, 100, 66, 9, win, 5, 13), p('M92 62c0-24 14-34 28-34s28 10 28 34Z', C.copper), p('M120 28c14 0 28 10 28 34h-20c4-14 0-26-8-34Z', C.copperD), wall(115, 18, 10, 12, C.cream, C.creamD), cone(120, 19, 14, 12, C.copper, C.copperD),
    wall(88, 98, 64, 72, C.cream, C.creamD, 0.2), p('M82 98 120 78l38 20Z', C.white), p('M120 78l38 20h-38Z', C.whiteD), r(82, 97, 76, 5, C.whiteD), c(120, 91, 4, C.goldD),
    many(4, (i) => r(90 + i * 17.500, 102, 7, 62, C.white) + r(94.500 + i * 17.500, 102, 2.500, 62, C.whiteD) + r(88.500 + i * 17.500, 102, 10, 3, C.whiteD)), win(114, 132, 13, 32, C.woodD), p('M78 164h84l8 10H70Z', C.stone), r(70, 172, 100, 4, C.stoneD),
    p('M112 176h16l10 10h-36Z', '#efe0c4'),
  ],
  // Čachtice: pale, broken walls on a bare limestone hill
  s1u15: [
    hill(104, '#a8cf7c', '#83b35f'),
    p('M64 116l22-18 30-6 40 2 26 14 14 22-30-8-30 10-26-10-28 8Z', '#e8e4d8'), p('M156 94l26 14 14 22-30-8-10-14Z', '#c8c3b2'),
    p('M58 112V92l7 3 3-9 8 5 5-3v28Z', C.white), p('M76 91l5-3v28h-8Z', C.whiteD), win(64, 97, 5, 9),
    p('M88 100V66l6 5 5-11 8 6 4-4 3 10v32Z', C.white), p('M103 63l4 3 4-4 3 10v32h-11Z', C.whiteD), win(94, 78, 6, 12), sq(105, 76, 4, 7),
    p('M124 98V50l7-6 4 8 8-14 7 9 6-3 3 14v44Z', C.white), p('M146 42l4 5 6-3 3 14v44h-15Z', C.whiteD), win(131, 58, 7, 14), win(145, 64, 6, 13, C.slateD), win(132, 80, 7, 12), sq(147, 84, 5, 7),
    p('M166 108V84l8 4 5-8 9 7v28Z', C.white), p('M181 82l7 5v28h-9Z', C.whiteD), win(171, 92, 5, 10),
    p('M50 124l24-8 22 6 26-8 24 8 26-8 26 12-2 10-24-10-26 8-24-8-26 8-22-6-22 6Z', '#f6f3ea'),
    // ravens
    line('M38 58q5-6 9 0q4-6 9 0M186 44q5-6 9 0q4-6 9 0M60 34q4-5 7 0q3-5 7 0', C.dark, 2.500),
    tree(28, 180, 0.9), tree(48, 172, 0.8), tree(196, 172, 0.9), tree(216, 182, 0.8), tree(84, 178, 0.7), tree(150, 180, 0.7), line('M112 184c-10-14 20-20 6-34 8-8 4-14 2-22', '#e9dcb8', 5),
  ],
  // Trenčín: square Matthias tower above the rock, and the Well of Love
  s1u16: [
    hill(112),
    p('M66 156 78 112l84-4 20 44-30 12-50-2Z', C.rock), p('M140 109l22-1 20 44-30 12Z', C.rockD), line('M96 122l-6 26M122 120l4 30', C.rockD, 3),
    wall(58, 86, 40, 36, C.sand, C.sandD, 0.25), merlons(58, 86, 40, 6, C.sand, 6), row(3, 64, 96, 11, win, 5, 11), wall(140, 82, 48, 40, C.cream, C.creamD, 0.25), roof(136, 84, 56, 16, C.shingle, C.shingleD), row(4, 146, 92, 10, sq, 5, 9), wall(182, 98, 16, 26, C.sand, C.sandD), cone(190, 99, 20, 18, C.shingle, C.shingleD),
    wall(98, 44, 38, 78, C.cream, C.creamD), r(94, 44, 46, 14, C.woodD), r(94, 44, 46, 3, C.wood), row(5, 98, 49, 8, sq, 4, 6), p('M92 45 117 14l25 31Z', C.shingle), p('M117 14l25 31h-25Z', C.shingleD), flag(117, 15), win(113, 68, 7, 13), win(113, 92, 7, 13),
    p('M40 134l30-10 50 6 50-8 34 14-4 10-32-12-48 8-50-6-26 8Z', C.creamD),
    tree(32, 178, 0.9), tree(206, 178, 0.9), tree(186, 182, 0.7),
    // the well, with a heart
    e(84, 182, 24, 6, C.stoneD), r(62, 164, 44, 17, C.stone), r(92, 164, 14, 17, C.stoneD), e(84, 164, 22, 6, C.stoneD), e(84, 164, 17, 4, C.dark), line('M66 164v-24M102 164v-24', C.woodD, 4), cone(84, 142, 56, 16, C.shingle, C.shingleD), line('M84 142v12', C.dark, 1.500),
    p('M132 176c-12-8-14-14-10-18 4-3 8 0 10 4 2-4 6-7 10-4 4 4 2 10-10 18Z', C.berry),
  ],
}
