// scenes-c.js — Scene 5 The Pigeon Loft, Scene 6 The Keeper's Kitchen.

export const loft = {
  id: 'loft', title: 'The Pigeon Loft', sub: 'rooftop post office, est. whenever',
  par: 180,
  diffs: [
    { x: 160, y: 228, r: 30, label: 'a pigeon wears a tiny post cap' },
    { x: 300, y: 84, r: 28, label: 'the weathervane points west now' },
    { x: 400, y: 230, r: 28, label: 'one nest holds a blue egg' },
    { x: 92, y: 342, r: 28, label: 'the seed sack spilled a heart' },
    { x: 540, y: 330, r: 28, label: 'the water tower lost a hoop' },
    { x: 240, y: 382, r: 28, label: 'a letter changed its stamp' },
    { x: 384, y: 282, r: 28, label: 'the bell rope grew a tassel' },
    { x: 188, y: 394, r: 34, label: 'the cat is dreaming of fish' },
    { x: 552, y: 118, r: 30, label: 'a second balloon drifted by' },
    { x: 66, y: 120, r: 26, label: 'the chimney pot turned teal' },
    { x: 362, y: 408, r: 28, label: 'one roof tile is painted rose' },
    { x: 430, y: 380, r: 26, label: 'the perch gained a third bird' },
  ],
  paint(p, on) {
    p.sky('#7ec3e8', '#dff2fb');
    p.circle(70, 60, 26, '#fff3c4'); p.circle(70, 60, 38, 'rgba(255,243,196,.45)');
    p.cloud(240, 46, 0.9, 'rgba(255,255,255,.95)');
    p.cloud(430, 120, 0.7, 'rgba(255,255,255,.9)');
    // balloons (diff 8)
    const balloon = (x, y, c) => {
      p.ellipse(x, y, 17, 21, c); p.poly([[x - 5, y + 20], [x + 5, y + 20], [x, y + 28]], c);
      p.line(x, y + 28, x - 4, y + 52, 'rgba(60,60,80,.6)', 1.8);
      p.ellipse(x - 6, y - 7, 5, 8, 'rgba(255,255,255,.55)', -0.4);
    };
    balloon(500, 84, '#e4572e');
    if (on(8)) balloon(552, 118, '#2e7d74');
    // city skyline
    const towers = [[0, 210, 58], [52, 176, 66], [112, 226, 52], [430, 196, 62], [486, 160, 58], [540, 214, 60]];
    for (const [x, y, w] of towers) {
      p.rect(x, y, w, 450 - y, '#a8bfd0');
      for (let wy = y + 14; wy < 330; wy += 26) {
        for (let wx = x + 9; wx < x + w - 12; wx += 20) p.rect(wx, wy, 11, 15, '#e8f2f8');
      }
    }
    // roof
    p.poly([[0, 450], [0, 368], [600, 344], [600, 450]], '#8a5a44');
    for (let row = 0; row < 4; row++) {
      for (let x = -10; x < 600; x += 42) {
        const y = 362 + row * 24 - (x / 600) * 20;
        const rose = on(10) && row === 2 && x === 326;
        p.rect(x + (row % 2) * 20, y, 38, 20, rose ? '#e88bb0' : ['#9c6a4e', '#8a5a44', '#a87454'][(row + x) % 3 === 0 ? 0 : 1], 6);
      }
    }
    // chimney (diff 9)
    p.bricks(36, 150, 52, 150, '#b06a4a', '#96603f', 26, 16);
    p.rect(30, 138, 64, 14, '#7a4a30', 3);
    p.rect(48, 112, 28, 28, on(9) ? '#2e7d74' : '#c98d5f', 4);
    p.circle(62, 96, 9, 'rgba(255,255,255,.85)'); p.circle(74, 78, 12, 'rgba(255,255,255,.7)');
    // loft house
    p.rect(150, 168, 300, 196, '#e8dcc0');
    p.planks(150, 168, 300, 196, ['#e8dcc0', '#dfd0ae'], 24);
    p.poly([[132, 172], [300, 104], [468, 172]], '#b8432f');
    p.poly([[132, 172], [300, 104], [468, 172], [452, 172], [300, 118], [148, 172]], '#9c3826');
    // weathervane (diff 1)
    p.line(300, 104, 300, 64, '#26343d', 4);
    const dir = on(1) ? -1 : 1;
    p.line(300 - 30 * dir, 76, 300 + 30 * dir, 76, '#26343d', 4);
    p.poly([[300 + 30 * dir, 76], [300 + 16 * dir, 68], [300 + 16 * dir, 84]], '#e0a83c');
    p.bird(300, 56, 0.55, '#26343d', dir);
    p.text('N', 300, 96, 13, '#26343d');
    // nest boxes grid; one blue egg (diff 2)
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const x = 168 + c * 68, y = 190 + r * 66;
        p.rect(x, y, 56, 54, '#c9b18f', 5);
        p.ellipse(x + 28, y + 26, 17, 20, '#4a3826');
        p.ellipse(x + 28, y + 44, 22, 7, '#a97a48');
      }
    }
    // occupants
    p.bird(196, 222, 0.72, '#7d8ea3'); p.bird(264, 222, 0.72, '#e8e2d4', -1);
    p.bird(196, 288, 0.72, '#93a5b8', -1); p.bird(332, 288, 0.72, '#6b7f96');
    // blue egg nest (top row, fourth box)
    p.ellipse(392, 232, 8, 10, on(2) ? '#7ec3e8' : '#f6ecd7');
    p.ellipse(408, 232, 8, 10, '#f6ecd7');
    // landing perch + birds (diff 11)
    p.rect(158, 330, 284, 9, '#8a5f34', 4);
    p.bird(206, 316, 0.8, '#7d8ea3');
    // post cap pigeon (diff 0) stands left on perch extension
    p.rect(96, 252, 70, 8, '#8a5f34', 4);
    p.bird(150, 238, 0.95, '#93a5b8');
    if (on(0)) {
      p.ellipse(164, 222, 13, 6, '#2e5e8e');
      p.rect(154, 210, 20, 13, '#2e5e8e', 5);
      p.circle(164, 216, 4, '#f4c95d');
    }
    p.bird(292, 316, 0.8, '#e8e2d4', -1); p.bird(368, 316, 0.8, '#6b7f96');
    // ground perch right (diff 11)
    p.line(396, 416, 470, 416, '#8a5f34', 7);
    p.line(404, 416, 404, 442, '#8a5f34', 6); p.line(462, 416, 462, 442, '#8a5f34', 6);
    p.bird(412, 400, 0.72, '#7d8ea3'); p.bird(446, 400, 0.72, '#e8e2d4', -1);
    if (on(11)) p.bird(430, 384, 0.72, '#b5651d');
    // bell + rope (diff 6)
    p.line(384, 172, 384, 210, '#6b4a2f', 4);
    p.poly([[368, 238], [400, 238], [392, 208], [376, 208]], '#e0a83c');
    p.circle(384, 244, 6, '#b97a24');
    p.line(384, 250, 384, 282, '#a97a48', 3.5);
    if (on(6)) { p.poly([[384, 282], [374, 302], [394, 302]], '#c1272d'); }
    // seed sack (diff 3)
    p.ellipse(92, 336, 30, 34, '#d9c49a'); p.rect(74, 300, 36, 12, '#bfa87c', 4);
    p.text('SEED', 92, 330, 13, '#7a5a34');
    if (on(3)) p.heart(92, 356, 10, '#c4553b');
    else { p.circle(84, 356, 4, '#b97a24'); p.circle(98, 360, 4, '#b97a24'); p.circle(92, 350, 4, '#b97a24'); }
    p.speckles(8, 30, 56, 372, 76, 16, '#e0c98a', 1.8);
    // letters (diff 5)
    const letter = (x, y, stamp) => {
      p.rect(x - 26, y - 16, 52, 34, '#fff8e6', 3);
      p.poly([[x - 26, y - 16], [x + 26, y - 16], [x, y + 4]], '#e8dcc0');
      p.rect(x + 12, y - 13, 11, 13, stamp, 2);
      p.line(x - 18, y + 8, x + 2, y + 8, '#b8a888', 2.5);
    };
    letter(240, 386, on(5) ? '#2e7d74' : '#c1272d');
    letter(300, 398, '#33526b');
    p.rect(196, 356, 34, 26, '#b8432f', 4); p.text('POST', 213, 370, 11, '#fff8e6');
    // sleeping cat (diff 7)
    p.ellipse(148, 420, 34, 15, '#4a4a55');
    p.circle(178, 410, 13, '#4a4a55');
    p.tri(168, 400, 9, 10, '#4a4a55'); p.tri(180, 399, 9, 10, '#4a4a55');
    p.line(170, 412, 176, 412, '#f6ecd7', 2.5); p.line(182, 412, 188, 412, '#f6ecd7', 2.5);
    if (on(7)) {
      p.circle(210, 376, 15, 'rgba(255,255,255,.85)');
      p.circle(196, 392, 8, 'rgba(255,255,255,.8)');
      p.ellipse(210, 376, 11, 6, '#7ec3e8');
      p.poly([[200, 376], [190, 368], [190, 384]], '#7ec3e8');
      p.circle(216, 374, 1.8, '#10222b');
    } else {
      p.text('z', 204, 390, 16, '#33526b', 'center', 'Georgia, serif', 'italic');
      p.text('z', 218, 374, 21, '#33526b', 'center', 'Georgia, serif', 'italic');
    }
    // water tower (diff 4)
    p.line(508, 442, 522, 356, '#6b4a2f', 8); p.line(572, 442, 558, 356, '#6b4a2f', 8);
    p.line(512, 404, 568, 404, '#6b4a2f', 6);
    p.rect(500, 272, 80, 88, '#a97a48', 8);
    p.planks(500, 272, 80, 88, ['#a97a48', '#9c6f3f'], 18);
    p.tri(492, 276, 96, 34, '#8a4f38');
    p.rect(500, 292, 80, 7, '#5a4632');
    if (!on(4)) p.rect(500, 330, 80, 7, '#5a4632');
    p.bird(540, 250, 0.7, '#7d8ea3', -1);
  },
};

export const kitchen = {
  id: 'kitchen', title: 'The Keeper’s Kitchen', sub: 'soup on, storm coming, kettle singing',
  par: 180,
  diffs: [
    { x: 470, y: 110, r: 30, label: 'the lighthouse beam swept round' },
    { x: 152, y: 94, r: 30, label: 'a plate joined the dresser' },
    { x: 262, y: 150, r: 26, label: 'the clock’s pendulum stopped left' },
    { x: 62, y: 242, r: 32, label: 'the kettle lost its whistle steam' },
    { x: 330, y: 268, r: 28, label: 'the soup gained a carrot top' },
    { x: 520, y: 300, r: 28, label: 'the oilskin coat turned yellow' },
    { x: 216, y: 402, r: 30, label: 'the rug’s stripe went missing' },
    { x: 420, y: 404, r: 28, label: 'the dog is wearing the scarf' },
    { x: 66, y: 48, r: 28, label: 'one herb pot flowered' },
    { x: 356, y: 96, r: 26, label: 'the map gained a red X' },
    { x: 262, y: 404, r: 26, label: 'a bootprint crossed the floor' },
    { x: 540, y: 202, r: 28, label: 'the gull outside turned round' },
  ],
  paint(p, on) {
    p.sky('#f2e3c2', '#e8d3a8');
    p.planks(0, 0, 600, 450, ['#f2e3c2', '#ecd9b4'], 38);
    // window with lighthouse view (diffs 0, 11)
    p.rect(396, 44, 168, 196, '#6b4a2f', 8);
    p.rect(406, 54, 148, 176, '#2b3a5e');
    p.speckles(17, 40, 410, 58, 140, 90, 'rgba(255,255,255,.8)', 1.4);
    p.circle(436, 84, 13, '#f6ecd7'); p.circle(444, 78, 11, '#2b3a5e');
    // sea
    p.rect(406, 178, 148, 52, '#1d4a6e');
    for (let i = 0; i < 5; i++) p.line(414 + i * 28, 192 + (i % 2) * 14, 436 + i * 28, 192 + (i % 2) * 14, 'rgba(190,235,255,.55)', 3);
    // lighthouse on rocks
    p.poly([[452, 230], [470, 196], [508, 196], [528, 230]], '#3d4a52');
    p.poly([[478, 198], [482, 118], [498, 118], [502, 198]], '#f6ecd7');
    p.poly([[480, 172], [500, 172], [501, 152], [479, 152]], '#c1272d');
    p.poly([[481, 140], [499, 140], [499, 126], [481, 126]], '#c1272d');
    p.rect(478, 104, 24, 16, '#26343d', 3); p.circle(490, 112, 6, '#ffe9a8');
    p.tri(474, 106, 32, 14, '#26343d');
    if (on(0)) p.poly([[496, 112], [554, 84], [554, 140]], 'rgba(255,233,168,.4)');
    else p.poly([[484, 112], [410, 84], [410, 140]], 'rgba(255,233,168,.4)');
    // gull on sill outside (diff 11)
    p.bird(540, 214, 0.8, '#eef2f4', on(11) ? -1 : 1);
    p.line(480, 54, 480, 230, '#6b4a2f', 6); p.line(406, 142, 554, 142, '#6b4a2f', 6);
    p.rect(390, 238, 180, 10, '#6b4a2f', 4);
    // dresser with plates (diff 1)
    p.rect(36, 60, 168, 128, '#7a5636', 6);
    p.rect(44, 68, 152, 112, '#8a6540');
    p.rect(44, 118, 152, 7, '#6b4a2f');
    const plate = (x, y, c) => { p.circle(x, y, 19, '#f6ecd7'); p.ring(x, y, 13, c, 3); p.circle(x, y, 4, c); };
    plate(74, 94, '#33526b'); plate(120, 94, '#c4553b');
    if (on(1)) plate(166, 94, '#2e7d74');
    else { p.rect(148, 76, 36, 36, '#a97a48', 4); p.heart(166, 94, 9, '#c4553b'); }
    for (let i = 0; i < 4; i++) {
      const x = 62 + i * 38;
      p.rect(x - 12, 140, 24, 32, ['#e8a33d', '#7fae5a', '#c4553b', '#b5651d'][i], 5);
      p.rect(x - 13, 134, 26, 8, '#5a3a26', 3);
    }
    // herb pots on dresser top (diff 8)
    for (const x of [66, 112, 158]) {
      p.poly([[x - 9, 60], [x + 9, 60], [x + 14, 38], [x - 14, 38]], '#b4552f');
      p.rect(x - 15, 34, 30, 7, '#9c4a28', 3);
      for (let i = -2; i <= 2; i++) p.line(x, 40, x + i * 7, 20 - Math.abs(i) * -2, '#4a7c3a', 3.4);
      p.circle(x, 26, 7, '#5d9a4a');
    }
    if (on(8)) { p.circle(66, 16, 6, '#e88bb0'); p.circle(58, 24, 4.5, '#e88bb0'); p.circle(74, 24, 4.5, '#f2b8c6'); }
    // wall clock with pendulum (diff 2)
    p.rect(238, 66, 48, 118, '#6b4a2f', 8);
    p.circle(262, 96, 21, '#f6ecd7'); p.ring(262, 96, 21, '#4a3826', 4);
    p.line(262, 96, 262, 82, '#33241a', 3.5); p.line(262, 96, 274, 102, '#33241a', 3);
    const px = on(2) ? 248 : 276;
    p.line(262, 122, px, 162, '#b97a24', 3.5);
    p.circle(px, 168, 9, '#e0a83c');
    // chart / map (diff 9)
    p.rect(312, 58, 72, 76, '#f6ecd7', 3);
    p.poly([[320, 120], [336, 92], [356, 104], [372, 78], [378, 120]], '#b8cfae');
    p.line(320, 86, 344, 100, '#7ec3e8', 3); p.line(344, 100, 368, 88, '#7ec3e8', 3);
    p.circle(330, 76, 7, '#f4c95d');
    if (on(9)) { p.line(348, 104, 362, 118, '#c1272d', 4); p.line(362, 104, 348, 118, '#c1272d', 4); }
    p.text('the bay', 348, 126, 10, '#7a5a34', 'center', 'Georgia, serif', 'italic');
    // stove + kettle (diff 3)
    p.rect(36, 286, 118, 104, '#33393f', 8);
    p.rect(50, 306, 90, 58, '#26343d', 6);
    p.ellipse(95, 338, 26, 18, '#e8734a'); p.ellipse(95, 344, 16, 11, '#f4a95d');
    p.line(52, 386, 138, 386, '#1d262c', 5);
    p.circle(64, 296, 5, '#8a9aa5'); p.circle(126, 296, 5, '#8a9aa5');
    p.ellipse(92, 268, 30, 22, '#5a6a72');
    p.poly([[66, 258], [44, 240], [62, 282]], '#5a6a72');
    p.ring(92, 242, 15, '#46545c', 5);
    p.circle(92, 248, 6, '#33393f');
    if (!on(3)) {
      p.circle(48, 228, 8, 'rgba(255,255,255,.85)');
      p.circle(40, 208, 11, 'rgba(255,255,255,.7)');
      p.circle(48, 186, 8, 'rgba(255,255,255,.55)');
    }
    // table with soup (diff 4)
    p.rect(210, 306, 220, 14, '#8a6540', 4);
    p.line(228, 320, 222, 398, '#6b4a2f', 9); p.line(412, 320, 418, 398, '#6b4a2f', 9);
    p.rect(210, 344, 220, 8, '#7a5636');
    // big soup pot
    p.ellipse(330, 282, 46, 14, '#46545c');
    p.poly([[284, 282], [376, 282], [366, 308], [294, 308]], '#5a6a72');
    p.ellipse(330, 280, 42, 11, '#e8734a');
    p.circle(312, 278, 5, '#f4a95d'); p.circle(344, 283, 5, '#f4a95d'); p.circle(330, 276, 4, '#7fae5a');
    if (on(4)) {
      p.poly([[330, 280], [322, 258], [338, 258]], '#e8734a');
      p.line(330, 258, 324, 244, '#4a7c3a', 4); p.line(330, 258, 330, 242, '#5d9a4a', 4);
      p.line(330, 258, 337, 245, '#4a7c3a', 4);
    }
    p.circle(296, 256, 8, 'rgba(255,255,255,.7)'); p.circle(356, 248, 10, 'rgba(255,255,255,.6)');
    // bowls, bread, mugs
    const bowl = (x) => { p.poly([[x - 22, 292], [x + 22, 292], [x + 14, 308], [x - 14, 308]], '#33526b'); p.ellipse(x, 292, 22, 6, '#e8734a'); };
    bowl(246); bowl(404);
    p.ellipse(330, 322, 30, 12, '#d98e3f');
    p.line(316, 316, 322, 324, 'rgba(120,70,20,.55)', 2.5); p.line(332, 315, 338, 323, 'rgba(120,70,20,.55)', 2.5);
    p.rect(268, 320, 18, 20, '#c4553b', 4); p.rect(372, 320, 18, 20, '#2e7d74', 4);
    // chairs
    for (const x of [196, 448]) {
      p.rect(x - 22, 318, 44, 9, '#7a5636', 3);
      p.rect(x - 22, 272, 8, 48, '#7a5636'); p.rect(x + 14, 272, 8, 48, '#7a5636');
      p.rect(x - 22, 284, 44, 7, '#8a6540'); p.rect(x - 22, 300, 44, 7, '#8a6540');
      p.line(x - 16, 327, x - 16, 386, '#6b4a2f', 7); p.line(x + 16, 327, x + 16, 386, '#6b4a2f', 7);
    }
    // oilskin coat + boots (diff 5)
    p.line(520, 252, 520, 262, '#6b4a2f', 5);
    const coat = on(5) ? '#f4c95d' : '#c4553b';
    p.poly([[496, 264], [544, 264], [552, 352], [488, 352]], coat);
    p.rect(496, 264, 48, 14, 'rgba(0,0,0,.18)');
    p.line(520, 278, 520, 352, 'rgba(0,0,0,.25)', 4);
    p.circle(520, 296, 3.4, '#33241a'); p.circle(520, 318, 3.4, '#33241a');
    p.ellipse(520, 258, 17, 10, coat);
    p.rect(494, 366, 20, 34, '#26343d', 4); p.rect(526, 366, 20, 34, '#26343d', 4);
    p.rect(494, 394, 28, 9, '#1d262c', 3); p.rect(526, 394, 28, 9, '#1d262c', 3);
    // floorboards under everything at floor level
    p.planks(0, 402, 600, 48, ['#c9a86e', '#bd9c60'], 16);
    // rug (diff 6)
    p.ellipse(262, 414, 150, 30, '#a8432f');
    p.ellipse(262, 414, 126, 23, '#c4553b');
    if (!on(6)) p.ellipse(262, 414, 100, 17, '#e8dcc0');
    p.ellipse(262, 414, 72, 12, '#7a6a9e');
    // bootprint (diff 10)
    if (on(10)) {
      p.ellipse(262, 404, 10, 17, 'rgba(70,50,30,.55)', 0.25);
      p.ellipse(266, 428, 9, 8, 'rgba(70,50,30,.55)', 0.25);
    }
    // dog with scarf (diff 7)
    p.ellipse(420, 412, 34, 17, '#a97a48');
    p.circle(452, 400, 15, '#b98a54');
    p.ellipse(444, 390, 7, 12, '#8a5f34', 0.4);
    p.ellipse(464, 406, 10, 7, '#b98a54');
    p.circle(468, 402, 3.4, '#26343d'); p.circle(456, 396, 2.6, '#26343d');
    p.line(388, 406, 366, 392, '#a97a48', 8);
    p.line(402, 426, 402, 442, '#a97a48', 8); p.line(438, 426, 438, 442, '#a97a48', 8);
    if (on(7)) {
      p.rect(432, 402, 22, 9, '#2e7d74', 4);
      p.rect(446, 408, 9, 26, '#2e7d74', 3);
      p.line(446, 422, 455, 422, '#f4c95d', 3);
    } else {
      p.rect(432, 402, 22, 9, '#c1272d', 4);
    }
    p.cat(150, 416, 0.85, '#e08a3c', 1);
    // hanging pans
    for (const [x, r] of [[170, 17], [214, 13]]) {
      p.line(x, 196, x, 214, '#6b4a2f', 4);
      p.circle(x, 214 + r, r, '#5a6a72'); p.circle(x, 214 + r, r - 6, '#46545c');
    }
    p.rect(150, 188, 90, 7, '#6b4a2f', 3);
  },
};
