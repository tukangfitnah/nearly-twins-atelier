// scenes-a.js — Scene 1 The Bakery Window, Scene 2 Platform Two.
// paint(p, on): on(i) is true only in the twin, switching difference i.

export const bakery = {
  id: 'bakery', title: 'The Bakery Window', sub: 'dawn, and the first loaves are out',
  par: 150,
  diffs: [
    { x: 512, y: 52, r: 30, label: 'one smoke puff has drifted away' },
    { x: 196, y: 66, r: 26, label: 'the sign’s croissant became a star' },
    { x: 196, y: 128, r: 26, label: 'an awning stripe changed its mind' },
    { x: 228, y: 232, r: 28, label: 'a loaf left the top shelf' },
    { x: 318, y: 262, r: 26, label: 'the cake lost its cherry' },
    { x: 116, y: 332, r: 28, label: 'the cat’s bell is gone' },
    { x: 478, y: 222, r: 28, label: 'the wreath bow turned teal' },
    { x: 420, y: 352, r: 28, label: 'today’s price quietly rose' },
    { x: 66, y: 402, r: 28, label: 'the geraniums changed colour' },
    { x: 404, y: 128, r: 26, label: 'the hanging lamp went out' },
    { x: 96, y: 88, r: 28, label: 'a pigeon joined the upstairs sill' },
    { x: 540, y: 398, r: 28, label: 'the flour sack wears a heart now' },
  ],
  paint(p, on) {
    p.sky('#f7c98b', '#fdeeda');
    p.circle(64, 56, 30, '#ffd98a'); p.circle(64, 56, 40, 'rgba(255,205,110,.35)');
    p.cloud(180, 44, 0.8, 'rgba(255,244,224,.9)');
    p.cloud(430, 34, 0.65, 'rgba(255,244,224,.85)');
    // neighbouring rooftops
    p.poly([[0, 150], [70, 108], [140, 150]], '#b06a4a'); p.rect(8, 150, 124, 300, '#d9a06b');
    p.poly([[452, 138], [528, 96], [600, 138]], '#9c5a40'); p.rect(462, 138, 138, 312, '#c98d5f');
    // chimney + smoke (diff 0)
    p.rect(496, 66, 30, 52, '#8a4f38'); p.rect(492, 60, 38, 10, '#6f3d2b');
    p.circle(511, 46, 11, 'rgba(255,255,255,.85)');
    if (!on(0)) p.circle(524, 30, 14, 'rgba(255,255,255,.7)');
    p.circle(540, 16, 10, 'rgba(255,255,255,.55)');
    // upstairs window + pigeon (diff 10)
    p.rect(64, 62, 64, 66, '#7a4a30', 4); p.rect(70, 68, 52, 54, '#ffe9bf');
    p.line(96, 68, 96, 122, '#7a4a30', 4); p.rect(58, 126, 76, 8, '#7a4a30', 3);
    p.rect(70, 68, 14, 54, '#c4553b'); p.rect(108, 68, 14, 54, '#c4553b');
    if (on(10)) p.bird(96, 116, 0.62, '#7d8ea3');
    // main shopfront
    p.bricks(128, 92, 344, 358, '#c97e52', '#a8643f', 42, 19);
    p.rect(118, 84, 364, 14, '#6f3d2b', 4);
    // sign board (diff 1)
    p.rect(168, 40, 264, 52, '#3d2b20', 10);
    p.rect(174, 46, 252, 40, '#54382a', 8);
    p.text('MILL & CRUMB', 314, 60, 23, '#f6ecd7');
    p.text('baked at dawn', 314, 80, 12, '#e0a83c', 'center', 'Georgia, serif', 'italic');
    if (on(1)) { p.star(196, 66, 11, '#f4c95d'); p.ellipse(404, 66, 13, 8, '#e8a33d', -0.5); }
    else {
      for (const cx of [196, 404]) {
        p.ellipse(cx, 66, 13, 8, '#e8a33d', -0.5);
        p.line(cx - 6, 60, cx - 2, 72, '#b97a24', 2.5);
        p.line(cx + 2, 59, cx + 6, 71, '#b97a24', 2.5);
      }
    }
    // awning (diff 2)
    p.awning(138, 108, 250, 26, '#b8432f', '#f6ecd7', 10);
    if (on(2)) { p.rect(138 + 50, 108, 25, 26, '#2e7d74'); p.circle(200, 134, 12.5, '#2e7d74'); }
    // big window
    p.rect(146, 142, 234, 196, '#5a3a26', 6);
    p.rect(154, 150, 218, 180, '#ffe3ae');
    p.rect(154, 150, 218, 180, 'rgba(255,170,80,.18)');
    // shelves of bread (diff 3: one loaf missing)
    const loaf = (x, y, c) => { p.ellipse(x, y, 17, 10, c); p.line(x - 8, y - 5, x - 3, y + 1, 'rgba(120,70,20,.55)', 2); p.line(x + 1, y - 6, x + 6, y, 'rgba(120,70,20,.55)', 2); };
    p.rect(162, 244, 202, 7, '#8a5a34', 3);
    loaf(186, 234, '#d98e3f'); if (!on(3)) loaf(150 + 78, 234, '#c47c30');
    loaf(272, 234, '#e2a355'); loaf(316, 234, '#d98e3f'); loaf(352, 234, '#c47c30');
    p.rect(162, 196, 202, 7, '#8a5a34', 3);
    for (let i = 0; i < 5; i++) {
      const x = 188 + i * 42;
      p.ellipse(x, 184, 13, 9, ['#e8b06a', '#d98e3f', '#f0c078'][i % 3]);
      p.circle(x, 176, 4, '#a8643f');
    }
    // cake stand (diff 4: cherry)
    p.line(318, 322, 318, 296, '#8a5a34', 5); p.ellipse(318, 324, 30, 6, '#8a5a34');
    p.ellipse(318, 292, 34, 8, '#f6ecd7');
    p.rect(292, 262, 52, 28, '#f2b8c6', 5); p.rect(292, 262, 52, 9, '#fff0f3', 5);
    p.circle(304, 272, 3.4, '#e4572e'); p.circle(332, 272, 3.4, '#e4572e');
    if (!on(4)) { p.circle(318, 256, 6, '#c1272d'); p.line(318, 251, 323, 244, '#4a7c3a', 2.5); }
    // jars + pretzel row
    for (let i = 0; i < 4; i++) {
      const x = 182 + i * 34;
      p.rect(x - 11, 292, 22, 34, ['#e8a33d', '#c4553b', '#7fae5a', '#b5651d'][i], 5);
      p.rect(x - 12, 286, 24, 8, '#5a3a26', 3);
    }
    p.ring(352, 306, 13, '#b97a24', 6); p.ring(352, 306, 5, '#b97a24', 4);
    // window shine + frame cross
    p.poly([[170, 330], [240, 150], [282, 150], [212, 330]], 'rgba(255,255,255,.20)');
    p.line(263, 150, 263, 330, '#5a3a26', 5);
    // cat on the sill (diff 5: bell)
    p.rect(140, 338, 246, 10, '#5a3a26', 4);
    p.cat(104, 330, 1.05, '#4a4a55', 1);
    p.rect(116, 314, 16, 6, '#c1272d', 3);
    if (!on(5)) p.circle(126, 324, 4.5, '#f4c95d');
    // door + wreath (diff 6)
    p.rect(448, 150, 72, 200, '#2e5e4e', 6);
    p.rect(458, 162, 52, 74, '#bfe3d8', 4); p.line(484, 162, 484, 236, '#2e5e4e', 4);
    p.rect(458, 248, 52, 88, '#27604f', 4); p.circle(510, 292, 5, '#f4c95d');
    p.ring(484, 222, 21, '#3f7d44', 9);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      p.circle(484 + Math.cos(a) * 21, 222 + Math.sin(a) * 21, 3.2, '#c1272d');
    }
    const bow = on(6) ? '#2e7d74' : '#e4572e';
    p.poly([[484, 244], [468, 234], [468, 254]], bow);
    p.poly([[484, 244], [500, 234], [500, 254]], bow);
    p.circle(484, 244, 5, bow);
    // hanging lamp (diff 9)
    p.line(404, 98, 404, 116, '#3d2b20', 3);
    p.tri(390, 128, 28, 14, '#3d2b20');
    if (on(9)) p.circle(404, 132, 7, '#9aa5ad');
    else { p.circle(404, 132, 16, 'rgba(255,214,120,.45)'); p.circle(404, 132, 7, '#ffe9a8'); }
    // chalkboard (diff 7)
    p.rect(392, 318, 56, 68, '#5a3a26', 4); p.rect(397, 323, 46, 58, '#2f4038');
    p.text('today', 420, 336, 12, '#f6ecd7', 'center', 'Georgia, serif', 'italic');
    p.text(on(7) ? '9' : '4', 420, 358, 26, '#f4c95d');
    p.text('coins', 420, 374, 11, '#cdbfa3');
    // geranium pots (diff 8)
    for (const px of [66, 168]) {
      p.poly([[px - 17, 414], [px + 17, 414], [px + 12, 442], [px - 12, 442]], '#b4552f');
      p.rect(px - 19, 406, 38, 10, '#9c4a28', 3);
      for (let i = 0; i < 6; i++) p.circle(px - 14 + i * 6, 398 - (i % 3) * 5, 8, '#4a7c3a');
      const bloom = px === 66 && on(8) ? '#7d5ba6' : '#e4572e';
      p.circle(px - 9, 392, 5, bloom); p.circle(px + 3, 386, 5.5, bloom); p.circle(px + 12, 394, 4.5, bloom);
    }
    // flour sacks + crates (diff 11)
    p.ellipse(540, 404, 30, 36, '#e8dcc0'); p.rect(522, 366, 36, 12, '#c9b18f', 4);
    if (on(11)) p.heart(540, 404, 13, '#c4553b');
    else {
      p.line(540, 422, 540, 388, '#b97a24', 3);
      for (let i = 0; i < 4; i++) {
        p.ellipse(532, 416 - i * 8, 6, 4, '#e0a83c', -0.6);
        p.ellipse(548, 416 - i * 8, 6, 4, '#e0a83c', 0.6);
      }
    }
    p.rect(468, 402, 52, 40, '#a97a48', 3);
    p.line(468, 415, 520, 415, '#8a5f34', 3); p.line(468, 429, 520, 429, '#8a5f34', 3);
    p.circle(482, 398, 9, '#c1272d'); p.circle(500, 396, 9, '#e4572e'); p.circle(491, 388, 9, '#d98e3f');
    // pavement
    p.rect(0, 442, 600, 8, '#8a6a4f');
    p.speckles(31, 60, 0, 380, 600, 66, 'rgba(90,58,38,.25)');
  },
};

export const station = {
  id: 'station', title: 'Platform Two', sub: 'the 9:15 is late, as is traditional',
  par: 165,
  diffs: [
    { x: 118, y: 84, r: 30, label: 'the clock jumped an hour' },
    { x: 376, y: 62, r: 30, label: 'this is platform three now' },
    { x: 472, y: 206, r: 32, label: 'a cat rides in the window seat' },
    { x: 196, y: 384, r: 28, label: 'the suitcase turned plum' },
    { x: 84, y: 404, r: 28, label: 'a third pigeon arrived' },
    { x: 548, y: 150, r: 28, label: 'the signal turned green' },
    { x: 330, y: 246, r: 28, label: 'the poster lost its star' },
    { x: 150, y: 300, r: 28, label: 'a bench slat went missing' },
    { x: 520, y: 84, r: 30, label: 'one steam puff too many' },
    { x: 252, y: 306, r: 48, label: 'her ticket changed hands' },
    { x: 356, y: 314, r: 28, label: 'the lamp is lit at noon' },
    { x: 58, y: 150, r: 28, label: 'the roof bird flew off' },
  ],
  paint(p, on) {
    p.sky('#a8d4e6', '#eaf6fb');
    p.circle(548, 48, 24, '#fff3c4'); p.circle(548, 48, 34, 'rgba(255,243,196,.4)');
    p.cloud(150, 40, 0.9, 'rgba(255,255,255,.95)');
    p.cloud(392, 30, 0.7, 'rgba(255,255,255,.9)');
    // distant hills + town
    p.poly([[0, 210], [110, 150], [230, 210]], '#8fbf9f');
    p.poly([[180, 210], [320, 140], [470, 210]], '#7cae8d');
    for (let i = 0; i < 6; i++) {
      const x = 24 + i * 44;
      p.rect(x, 186 - (i % 3) * 8, 30, 30, ['#e8dcc0', '#d9b48a', '#c9d6d0'][i % 3]);
      p.tri(x - 3, 188 - (i % 3) * 8, 36, 14, '#a85f43');
    }
    // station building left
    p.rect(0, 120, 210, 210, '#e5cf9f');
    p.poly([[0, 122], [105, 82], [210, 122]], '#8a4f38');
    if (!on(11)) p.bird(58, 140, 0.7, '#5b7a99');
    p.rect(20, 150, 52, 66, '#7a4a30', 4); p.rect(26, 156, 40, 54, '#cfe8f2');
    p.line(46, 156, 46, 210, '#7a4a30', 3);
    p.rect(140, 150, 52, 66, '#7a4a30', 4); p.rect(146, 156, 40, 54, '#ffe9bf');
    p.line(166, 156, 166, 210, '#7a4a30', 3);
    // clock (diff 0)
    p.circle(118, 84, 27, '#f6ecd7'); p.ring(118, 84, 27, '#3d2b20', 5);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      p.circle(118 + Math.sin(a) * 20, 84 - Math.cos(a) * 20, 1.8, '#3d2b20');
    }
    const hourA = (on(0) ? 10.25 : 9.25) / 12 * Math.PI * 2;
    p.line(118, 84, 118 + Math.sin(hourA) * 13, 84 - Math.cos(hourA) * 13, '#3d2b20', 4.5);
    p.line(118, 84, 118 + Math.sin(0.25 * Math.PI * 2) * 19, 84 - Math.cos(0.25 * Math.PI * 2) * 19, '#3d2b20', 3);
    p.circle(118, 84, 3.4, '#c1272d');
    // platform sign (diff 1)
    p.line(300, 96, 300, 150, '#3d4a52', 6);
    p.rect(216, 38, 168, 48, '#1d3f4e', 8);
    p.text(`PLATFORM ${on(1) ? '3' : '2'}`, 300, 63, 26, '#f6ecd7');
    // canopy
    p.poly([[0, 238], [600, 218], [600, 238], [0, 258]], '#5b7a99');
    p.poly([[0, 258], [600, 238], [600, 246], [0, 266]], '#47637d');
    for (const x of [36, 330, 564]) p.line(x, 262, x, 392, '#3d4a52', 7);
    // poster (diff 6)
    p.rect(300, 214, 60, 76, '#f6ecd7', 3); p.rect(300, 214, 60, 76, 'rgba(0,0,0,0)');
    p.rect(306, 220, 48, 40, '#e4572e');
    p.circle(330, 240, 13, '#ffd98a');
    if (!on(6)) p.star(330, 240, 8, '#fff3c4');
    p.text('SEASIDE', 330, 270, 11, '#1d3f4e');
    p.text('by rail', 330, 282, 10, '#8a6a4f', 'center', 'Georgia, serif', 'italic');
    // train right (diffs 2, 8)
    p.rect(368, 150, 232, 118, '#2e6e5e', 10);
    p.rect(368, 150, 232, 26, '#24584b', 10);
    p.rect(368, 238, 232, 12, '#e0a83c');
    p.circle(404, 282, 17, '#26343d'); p.circle(404, 282, 7, '#8a9aa5');
    p.circle(472, 282, 17, '#26343d'); p.circle(472, 282, 7, '#8a9aa5');
    p.circle(540, 282, 17, '#26343d'); p.circle(540, 282, 7, '#8a9aa5');
    for (let i = 0; i < 3; i++) {
      const x = 388 + i * 72;
      p.rect(x, 186, 52, 44, '#f6ecd7', 6); p.rect(x + 4, 190, 44, 36, '#bfe0ee', 4);
    }
    // passenger silhouettes; cat appears in middle window (diff 2)
    p.circle(414, 208, 10, '#5a4632'); p.ellipse(414, 228, 13, 9, '#7a4a6b');
    p.circle(558, 208, 10, '#3d2b20'); p.rect(544, 192, 28, 7, '#26343d', 3); p.ellipse(558, 228, 13, 9, '#33526b');
    if (on(2)) p.cat(486, 214, 0.62, '#e08a3c', -1);
    else { p.circle(486, 208, 10, '#8a5a3a'); p.ellipse(486, 228, 13, 9, '#a8432f'); }
    p.rect(368, 128, 44, 30, '#26343d', 5); // chimney stack
    p.circle(390, 112, 12, 'rgba(255,255,255,.9)');
    p.circle(406, 92, 15, 'rgba(255,255,255,.8)');
    if (on(8)) p.circle(520, 84, 17, 'rgba(255,255,255,.85)');
    p.circle(428, 74, 11, 'rgba(255,255,255,.65)');
    // signal (diff 5)
    p.line(548, 268, 548, 176, '#26343d', 6);
    p.rect(534, 120, 28, 58, '#26343d', 7);
    p.circle(548, 136, 8, on(5) ? '#3a4a42' : '#e4572e');
    p.circle(548, 160, 8, on(5) ? '#57c785' : '#3a4a42');
    // platform floor
    p.rect(0, 330, 600, 120, '#b9a888');
    p.rect(0, 330, 600, 12, '#e0a83c');
    for (let x = 0; x < 600; x += 48) p.line(x, 342, x - 14, 450, 'rgba(120,100,70,.35)', 3);
    p.speckles(47, 70, 0, 346, 600, 100, 'rgba(90,74,50,.22)');
    // bench (diff 7: missing slat)
    for (let i = 0; i < 3; i++) {
      if (on(7) && i === 1) continue;
      p.rect(96, 282 + i * 13, 108, 8, '#8a5a34', 3);
    }
    p.rect(96, 324, 108, 9, '#a97a48', 3);
    p.line(104, 333, 104, 356, '#3d4a52', 6); p.line(196, 333, 196, 356, '#3d4a52', 6);
    // traveller with ticket (diff 9: ticket hand)
    p.circle(252, 262, 13, '#e8b48a');
    p.ellipse(252, 248, 20, 6, '#b8432f'); p.rect(238, 228, 28, 20, '#b8432f', 6);
    p.poly([[236, 278], [268, 278], [274, 344], [230, 344]], '#33526b');
    p.line(240, 344, 238, 388, '#26343d', 9); p.line(264, 344, 266, 388, '#26343d', 9);
    p.line(238, 388, 226, 392, '#26343d', 7); p.line(266, 388, 278, 392, '#26343d', 7);
    p.line(240, 288, 216, 316, '#33526b', 9); p.line(264, 288, 288, 316, '#33526b', 9);
    const tx = on(9) ? 292 : 212;
    p.rect(tx - 11, 302, 22, 15, '#fff8e6', 2);
    p.line(tx - 7, 308, tx + 7, 308, '#c4553b', 2.5);
    // suitcases (diff 3)
    p.rect(168, 362, 56, 42, on(3) ? '#7d4a7e' : '#a85f2f', 7);
    p.line(168, 376, 224, 376, 'rgba(0,0,0,.3)', 4); p.line(168, 390, 224, 390, 'rgba(0,0,0,.3)', 4);
    p.rect(186, 350, 20, 13, 'none'); p.ring(196, 356, 9, '#5a3a26', 4);
    p.rect(232, 376, 44, 30, '#2e7d74', 6); p.line(232, 391, 276, 391, 'rgba(0,0,0,.3)', 4);
    p.star(254, 384, 7, '#f4c95d');
    // lamp (diff 10)
    p.lamp(356, 392, 1, on(10) ? 'rgba(255,214,120,.55)' : 'rgba(255,255,255,.14)');
    // pigeons (diff 4)
    p.bird(64, 408, 0.8, '#7d8ea3');
    p.bird(104, 420, 0.7, '#93a5b8', -1);
    if (on(4)) p.bird(84, 392, 0.75, '#6b7f96');
    p.speckles(9, 26, 40, 424, 90, 14, '#e0c98a', 1.6);
    // luggage trolley
    p.rect(448, 368, 84, 10, '#5a4632', 3);
    p.circle(462, 392, 11, '#26343d'); p.circle(518, 392, 11, '#26343d');
    p.line(532, 368, 552, 330, '#5a4632', 6);
    p.rect(460, 330, 40, 38, '#7a4a6b', 6); p.rect(504, 340, 34, 28, '#c98d3f', 5);
    p.line(460, 349, 500, 349, 'rgba(0,0,0,.3)', 4);
  },
};
