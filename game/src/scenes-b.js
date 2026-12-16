// scenes-b.js — Scene 3 The Aquarium Tunnel, Scene 4 Orchard at Dusk.

export const aquarium = {
  id: 'aquarium', title: 'The Aquarium Tunnel', sub: 'everything here is watching you back',
  par: 180,
  diffs: [
    { x: 452, y: 96, r: 30, label: 'the turtle grew a heart on its shell' },
    { x: 128, y: 120, r: 28, label: 'one clownfish swims the other way' },
    { x: 300, y: 66, r: 28, label: 'a bubble escaped the stream' },
    { x: 84, y: 386, r: 28, label: 'the starfish turned grey' },
    { x: 520, y: 300, r: 28, label: 'the treasure chest is open' },
    { x: 210, y: 330, r: 26, label: 'a seahorse turned gold' },
    { x: 368, y: 170, r: 28, label: 'the ray has a spot it did not have' },
    { x: 160, y: 210, r: 26, label: 'the jellyfish lost a tentacle’s glow' },
    { x: 540, y: 250, r: 30, label: 'one kelp frond is missing' },
    { x: 66, y: 196, r: 26, label: 'the diver’s lamp went dark' },
    { x: 300, y: 392, r: 28, label: 'a crab moved into the tunnel' },
    { x: 420, y: 250, r: 26, label: 'the angelfish stripes swapped' },
  ],
  paint(p, on) {
    p.sky('#0d4a6e', '#2e8fb8');
    // god rays
    for (let i = 0; i < 5; i++) {
      p.poly([[60 + i * 120, 0], [110 + i * 120, 0], [60 + i * 120, 450], [0 + i * 120, 450]], 'rgba(190,235,255,.10)');
    }
    p.speckles(77, 90, 0, 0, 600, 380, 'rgba(255,255,255,.35)', 1.6);
    // distant reef silhouettes
    p.poly([[0, 450], [0, 330], [90, 290], [170, 350], [240, 450]], 'rgba(8,52,80,.55)');
    p.poly([[600, 450], [600, 310], [510, 270], [440, 350], [390, 450]], 'rgba(8,52,80,.55)');
    // sandy floor
    p.poly([[0, 450], [0, 402], [200, 384], [420, 392], [600, 404], [600, 450]], '#e6cf9e');
    p.speckles(13, 70, 0, 396, 600, 52, 'rgba(160,128,74,.4)', 1.8);
    // bubble stream (diff 2)
    for (let i = 0; i < 7; i++) {
      const x = 292 + (i % 2) * 16, y = 300 - i * 34;
      p.ring(x, y, 4 + (i % 3) * 2, 'rgba(255,255,255,.75)', 1.8);
    }
    if (on(2)) p.ring(300, 66, 9, 'rgba(255,255,255,.9)', 2.4);
    // turtle (diff 0)
    p.ellipse(452, 100, 52, 34, '#4a8f6b', -0.15);
    p.ellipse(452, 96, 40, 26, '#5da87e', -0.15);
    p.ring(452, 96, 17, 'rgba(20,70,45,.5)', 3);
    p.ring(430, 84, 10, 'rgba(20,70,45,.4)', 2.5); p.ring(476, 84, 10, 'rgba(20,70,45,.4)', 2.5);
    if (on(0)) p.heart(452, 96, 11, '#e4572e');
    p.circle(510, 88, 13, '#6db98d'); p.circle(515, 84, 2.4, '#10222b');
    p.ellipse(416, 128, 18, 8, '#4a8f6b', 0.7); p.ellipse(492, 126, 18, 8, '#4a8f6b', -0.6);
    p.ellipse(424, 72, 16, 7, '#4a8f6b', -0.7);
    // clownfish school (diff 1: one flips)
    const clown = (x, y, s, flip) => {
      p.ellipse(x, y, 20 * s, 12 * s, '#f08a2e');
      p.poly([[x - 18 * s * flip, y], [x - 32 * s * flip, y - 11 * s], [x - 32 * s * flip, y + 11 * s]], '#f08a2e');
      p.rect(x - 4 * s, y - 11 * s, 7 * s, 22 * s, '#fff6ea');
      p.rect(x + 9 * s * flip - 3 * s, y - 10 * s, 6 * s, 20 * s, '#fff6ea');
      p.circle(x + 13 * s * flip, y - 3 * s, 2.4 * s, '#10222b');
    };
    clown(96, 104, 1, 1); clown(150, 138, 0.85, 1);
    clown(128, 120, 0.95, on(1) ? -1 : 1);
    clown(196, 100, 0.7, 1); clown(74, 152, 0.65, 1);
    // jellyfish (diff 7)
    const jelly = (x, y, s, glowOff) => {
      p.ellipse(x, y, 24 * s, 17 * s, 'rgba(244,160,200,.75)');
      p.ellipse(x, y - 4 * s, 15 * s, 10 * s, 'rgba(255,200,225,.8)');
      for (let i = -2; i <= 2; i++) {
        const dim = glowOff && i === 1;
        p.line(x + i * 9 * s, y + 12 * s, x + i * 12 * s, y + 48 * s,
          dim ? 'rgba(150,150,170,.5)' : 'rgba(244,160,200,.75)', 3.4 * s);
      }
    };
    jelly(160, 196, 1, on(7)); jelly(238, 150, 0.7, false); jelly(92, 250, 0.6, false);
    // ray (diff 6)
    p.poly([[300, 170], [368, 138], [436, 170], [368, 196]], '#7d8ea3');
    p.poly([[300, 170], [368, 196], [436, 170], [368, 182]], '#93a5b8');
    p.line(368, 196, 380, 248, '#7d8ea3', 4);
    p.circle(352, 164, 3, '#10222b'); p.circle(384, 164, 3, '#10222b');
    if (on(6)) p.circle(368, 176, 7, '#f6ecd7');
    // angelfish (diff 11: stripe colours swap)
    const angel = (x, y, s, swap) => {
      p.ellipse(x, y, 26 * s, 30 * s, '#f4c95d');
      p.poly([[x - 22 * s, y], [x - 42 * s, y - 22 * s], [x - 42 * s, y + 22 * s]], '#e0a83c');
      const cols = swap ? ['#2e6e9e', '#10222b'] : ['#10222b', '#2e6e9e'];
      p.rect(x - 8 * s, y - 28 * s, 9 * s, 56 * s, cols[0]);
      p.rect(x + 8 * s, y - 25 * s, 8 * s, 50 * s, cols[1]);
      p.circle(x + 17 * s, y - 8 * s, 3 * s, '#10222b');
    };
    angel(420, 250, 1, on(11)); angel(486, 214, 0.65, false);
    // diver silhouette (diff 9)
    p.circle(66, 186, 11, '#26343d');
    p.rect(52, 196, 15, 44, '#26343d', 7);
    p.line(58, 238, 44, 272, '#26343d', 9); p.line(64, 238, 82, 268, '#26343d', 9);
    p.poly([[44, 272], [28, 284], [48, 286]], '#e0a83c'); p.poly([[82, 268], [98, 282], [76, 286]], '#e0a83c');
    p.rect(40, 198, 10, 30, '#8a9aa5', 5);
    if (on(9)) p.circle(84, 196, 5, '#5a6a72');
    else {
      p.poly([[84, 196], [150, 168], [150, 228]], 'rgba(255,240,180,.30)');
      p.circle(84, 196, 5, '#ffe9a8');
    }
    // kelp forest right (diff 8)
    const kelp = (x, h, c) => {
      for (let i = 0; i < 5; i++) {
        p.ellipse(x + Math.sin(i * 1.4) * 9, 404 - i * (h / 5), 9, h / 9, c, Math.sin(i * 1.4) * 0.5);
      }
    };
    kelp(512, 190, '#2e7d5b'); if (!on(8)) kelp(540, 230, '#35936a'); kelp(568, 170, '#27704f');
    kelp(36, 150, '#2e7d5b'); kelp(60, 110, '#35936a');
    // corals + starfish (diff 3)
    const coral = (x, y, c) => {
      p.line(x, y, x, y - 34, c, 9); p.line(x, y - 16, x - 18, y - 40, c, 7);
      p.line(x, y - 22, x + 17, y - 46, c, 7);
      p.circle(x, y - 36, 6, c); p.circle(x - 19, y - 42, 5, c); p.circle(x + 18, y - 48, 5, c);
    };
    coral(120, 408, '#e4572e'); coral(168, 414, '#e88bb0'); coral(452, 412, '#b565d8');
    p.star(84, 392, 17, on(3) ? '#7d8ea3' : '#f08a2e');
    p.star(84, 392, 8, on(3) ? '#93a5b8' : '#f4a95d');
    p.star(356, 420, 13, '#e88bb0');
    // seahorses (diff 5)
    const seahorse = (x, y, s, c) => {
      p.ellipse(x, y, 11 * s, 17 * s, c, 0.3);
      p.circle(x + 8 * s, y - 20 * s, 8 * s, c);
      p.rect(x + 13 * s, y - 23 * s, 13 * s, 6 * s, c, 3 * s);
      p.tri(x - 2 * s, y - 30 * s, 10 * s, 10 * s, c);
      p.ellipse(x - 12 * s, y - 2 * s, 5 * s, 10 * s, c, 0.6);
      p.ring(x - 4 * s, y + 22 * s, 8 * s, c, 5 * s);
      p.circle(x + 10 * s, y - 22 * s, 1.8 * s, '#10222b');
    };
    seahorse(210, 330, 1, on(5) ? '#f4c95d' : '#e88bb0');
    seahorse(258, 352, 0.8, '#7fd1ae');
    // treasure chest (diff 4)
    p.rect(486, 316, 68, 40, '#7a4a26', 5);
    if (on(4)) {
      p.poly([[486, 316], [554, 316], [566, 282], [498, 282]], '#8a5a30');
      p.circle(506, 312, 8, '#f4c95d'); p.circle(524, 306, 9, '#ffd98a'); p.circle(540, 312, 8, '#f4c95d');
      p.star(524, 296, 7, '#fff3c4');
    } else {
      p.ellipse(520, 316, 34, 17, '#8a5a30');
      p.rect(486, 306, 68, 12, '#8a5a30', 5);
    }
    p.rect(512, 314, 16, 20, '#e0a83c', 3); p.circle(520, 324, 4, '#7a4a26');
    p.line(486, 336, 554, 336, 'rgba(0,0,0,.3)', 4);
    // shells + crab (diff 10)
    p.ellipse(150, 428, 14, 9, '#f2b8c6'); p.ellipse(420, 432, 12, 8, '#f6ecd7');
    p.ellipse(96, 434, 10, 7, '#e8dcc0');
    if (on(10)) {
      p.ellipse(300, 396, 20, 13, '#c8432b');
      p.circle(292, 382, 4, '#c8432b'); p.circle(308, 382, 4, '#c8432b');
      p.circle(292, 380, 2, '#10222b'); p.circle(308, 380, 2, '#10222b');
      p.circle(272, 388, 10, '#d95536'); p.circle(328, 388, 10, '#d95536');
      for (const dx of [-16, -6, 6, 16]) p.line(300 + dx, 406, 300 + dx * 1.7, 420, '#c8432b', 4);
    }
    // small fish shoal
    const rand = p.rng(5);
    for (let i = 0; i < 14; i++) {
      const x = 240 + rand() * 200, y = 60 + rand() * 60;
      p.ellipse(x, y, 9, 4.5, 'rgba(190,230,245,.8)');
      p.poly([[x - 8, y], [x - 15, y - 5], [x - 15, y + 5]], 'rgba(190,230,245,.8)');
    }
  },
};

export const orchard = {
  id: 'orchard', title: 'Orchard at Dusk', sub: 'cider weather, and the ladder is out',
  par: 165,
  diffs: [
    { x: 92, y: 74, r: 30, label: 'the moon filled in' },
    { x: 470, y: 262, r: 30, label: 'an owl moved into the hollow' },
    { x: 196, y: 134, r: 28, label: 'one apple ripened gold' },
    { x: 340, y: 322, r: 28, label: 'the ladder lost a rung' },
    { x: 120, y: 360, r: 28, label: 'the basket holds pears now' },
    { x: 520, y: 292, r: 32, label: 'the scarecrow changed hats' },
    { x: 368, y: 84, r: 30, label: 'a kite joined the sky' },
    { x: 420, y: 396, r: 28, label: 'the cider jug lost its stripe' },
    { x: 60, y: 282, r: 28, label: 'the beehive gained a stripe' },
    { x: 380, y: 222, r: 28, label: 'a crow left the fence line' },
    { x: 228, y: 404, r: 26, label: 'the cat found a scarf' },
    { x: 556, y: 210, r: 26, label: 'the windmill sails turned' },
  ],
  paint(p, on) {
    p.sky('#3d3a6e', '#e88a5a');
    p.circle(300, 330, 90, 'rgba(255,170,90,.35)');
    p.speckles(21, 70, 0, 0, 600, 170, 'rgba(255,255,255,.7)', 1.5);
    // moon (diff 0)
    if (on(0)) { p.circle(92, 74, 26, '#f6ecd7'); p.circle(82, 66, 5, '#e2d4b8'); p.circle(102, 84, 4, '#e2d4b8'); }
    else { p.circle(92, 74, 26, '#f6ecd7'); p.circle(106, 66, 22, '#45417a'); }
    p.cloud(210, 60, 0.8, 'rgba(90,80,140,.8)');
    p.cloud(470, 44, 0.7, 'rgba(90,80,140,.75)');
    // hills + windmill (diff 11)
    p.poly([[0, 450], [0, 300], [200, 262], [420, 292], [600, 268], [600, 450]], '#4a5d3a');
    p.poly([[0, 450], [0, 356], [240, 326], [480, 350], [600, 336], [600, 450]], '#5d7347');
    p.poly([[540, 300], [552, 208], [572, 208], [584, 300]], '#e8dcc0');
    p.tri(544, 212, 36, 22, '#8a4f38');
    p.rect(556, 258, 13, 24, '#5a3a26', 5);
    const rot = on(11) ? 0.6 : 0;
    for (let i = 0; i < 4; i++) {
      const a = rot + (i * Math.PI) / 2 + 0.4;
      const ex = 562 + Math.cos(a) * 44, ey = 196 + Math.sin(a) * 44;
      p.line(562, 196, ex, ey, '#e8dcc0', 5);
      p.poly([[ex, ey], [562 + Math.cos(a + 0.32) * 40, 196 + Math.sin(a + 0.32) * 40],
        [562 + Math.cos(a) * 26, 196 + Math.sin(a) * 26]], '#f6ecd7');
    }
    p.circle(562, 196, 6, '#5a3a26');
    // fence + crows (diff 9)
    for (let x = 296; x <= 452; x += 26) p.rect(x, 238, 7, 44, '#6b4a2f', 2);
    p.rect(292, 250, 172, 6, '#7a5636'); p.rect(292, 266, 172, 6, '#7a5636');
    p.bird(330, 228, 0.75, '#26343d');
    if (!on(9)) p.bird(380, 228, 0.75, '#2e3d47', -1);
    p.bird(428, 228, 0.7, '#26343d');
    // big apple tree left (diff 2)
    p.poly([[176, 360], [190, 240], [206, 240], [216, 360]], '#5a3a26');
    p.line(196, 262, 140, 210, '#5a3a26', 13); p.line(198, 252, 258, 200, '#5a3a26', 12);
    p.tree(196, 268, 1.55, 'rgba(0,0,0,0)', ['#b5651d', '#c97e35', '#a8432f', '#96682f', '#d98e3f'], 11);
    const apples = [[150, 150], [196, 128], [244, 156], [128, 196], [262, 204], [176, 216], [222, 104], [150, 244], [246, 250]];
    apples.forEach(([x, y], i) => {
      const gold = on(2) && i === 1;
      p.circle(x, y, 8, gold ? '#f4c95d' : '#c1272d');
      p.line(x, y - 8, x + 3, y - 13, '#4a7c3a', 2.5);
      p.circle(x - 3, y - 3, 2.2, 'rgba(255,255,255,.6)');
    });
    // smaller tree right with hollow + owl (diff 1)
    p.poly([[452, 356], [462, 252], [478, 252], [486, 356]], '#5a3a26');
    p.tree(470, 262, 1.15, 'rgba(0,0,0,0)', ['#c97e35', '#a8432f', '#b5651d', '#d98e3f'], 23);
    p.ellipse(470, 282, 15, 19, '#33241a');
    if (on(1)) {
      p.ellipse(470, 284, 11, 14, '#a97a48');
      p.circle(465, 276, 4.6, '#f6ecd7'); p.circle(475, 276, 4.6, '#f6ecd7');
      p.circle(465, 276, 2.2, '#10222b'); p.circle(475, 276, 2.2, '#10222b');
      p.poly([[470, 281], [466, 286], [474, 286]], '#e0a83c');
    }
    for (const [x, y] of [[428, 176], [512, 190], [470, 150], [440, 222], [506, 236]]) {
      p.circle(x, y, 7, '#c1272d'); p.line(x, y - 7, x + 3, y - 12, '#4a7c3a', 2.5);
    }
    // kite (diff 6) — drawn late, in open sky right of the big tree
    if (on(6)) {
      p.poly([[368, 52], [390, 82], [368, 116], [346, 82]], '#e4572e');
      p.poly([[368, 52], [390, 82], [368, 82]], '#f4c95d');
      p.line(368, 116, 352, 162, '#f6ecd7', 2);
      p.tri(352, 136, 12, 8, '#7fd1ae'); p.tri(346, 154, 12, 8, '#e88bb0');
    }
    // ladder (diff 3)
    p.line(312, 392, 344, 236, '#a97a48', 7); p.line(344, 392, 372, 240, '#a97a48', 7);
    for (let i = 0; i < 6; i++) {
      if (on(3) && i === 2) continue;
      const t = i / 5;
      p.line(314 + t * 30, 378 - t * 128, 346 + t * 26, 378 - t * 128, '#c99a5e', 6);
    }
    // beehive (diff 8)
    p.rect(52, 318, 10, 44, '#6b4a2f');
    const hiveCols = ['#e0a83c', '#c98d2f', '#e8b84d', '#c98d2f'];
    for (let i = 0; i < 4; i++) {
      p.ellipse(57, 306 - i * 17, 26 - i * 3, 13, hiveCols[i]);
    }
    if (on(8)) p.ellipse(57, 289, 22, 6, '#7d4a7e');
    p.ellipse(57, 314, 8, 6, '#5a3a26');
    p.circle(92, 262, 3.4, '#f4c95d'); p.circle(104, 282, 3.4, '#f4c95d'); p.circle(88, 296, 3.4, '#f4c95d');
    // basket of fruit (diff 4)
    p.poly([[86, 368], [154, 368], [144, 414], [96, 414]], '#a97a48');
    p.rect(82, 360, 76, 12, '#8a5f34', 5);
    p.line(96, 384, 146, 384, 'rgba(90,58,38,.5)', 3); p.line(98, 398, 144, 398, 'rgba(90,58,38,.5)', 3);
    const fruit = on(4) ? '#b8c95e' : '#c1272d';
    for (const [x, y] of [[104, 356], [126, 350], [144, 358], [114, 342], [136, 342]]) {
      if (on(4)) { p.ellipse(x, y, 8, 11, fruit); p.line(x, y - 11, x + 3, y - 16, '#5a3a26', 2.5); }
      else { p.circle(x, y, 9, fruit); p.line(x, y - 9, x + 3, y - 14, '#4a7c3a', 2.5); }
    }
    // scarecrow (diff 5)
    p.line(520, 402, 520, 292, '#6b4a2f', 8);
    p.line(478, 318, 562, 306, '#6b4a2f', 7);
    p.poly([[496, 300], [544, 300], [552, 366], [488, 366]], '#7a6a9e');
    p.rect(496, 330, 52, 9, '#5d4f7d');
    p.circle(520, 282, 17, '#e8c98a');
    p.circle(514, 280, 2.4, '#33241a'); p.circle(526, 280, 2.4, '#33241a');
    p.line(513, 290, 527, 290, '#33241a', 2.5);
    if (on(5)) {
      p.rect(502, 238, 36, 30, '#26343d', 4); p.rect(492, 266, 56, 7, '#26343d', 3);
      p.rect(502, 258, 36, 8, '#c1272d');
    } else {
      p.ellipse(520, 264, 30, 7, '#e0c98a'); p.ellipse(520, 256, 17, 11, '#e8d29a');
      p.rect(504, 260, 32, 6, '#b8432f');
    }
    p.line(482, 316, 466, 336, '#e0c98a', 5); p.line(558, 308, 574, 326, '#e0c98a', 5);
    // cider jug + mugs (diff 7)
    p.ellipse(420, 404, 24, 30, '#b5651d');
    p.rect(408, 368, 24, 14, '#9c5518', 4);
    if (!on(7)) p.rect(398, 396, 44, 9, '#f6ecd7');
    p.ring(446, 402, 12, '#9c5518', 6);
    p.rect(462, 408, 20, 24, '#2e7d74', 4); p.ring(484, 420, 7, '#2e7d74', 4);
    p.rect(374, 412, 20, 22, '#c4553b', 4); p.ring(372, 423, 7, '#c4553b', 4);
    // cat with scarf (diff 10)
    p.cat(228, 404, 1, '#3a3a44', 1);
    if (on(10)) {
      p.rect(240, 386, 18, 8, '#e4572e', 4);
      p.rect(252, 392, 8, 24, '#e4572e', 3);
      p.line(252, 404, 260, 404, '#f4c95d', 3);
    }
    // fallen apples + grass tufts
    for (const [x, y] of [[176, 428], [292, 436], [486, 430], [84, 436]]) {
      p.circle(x, y, 7, '#c1272d'); p.line(x, y - 7, x + 3, y - 11, '#4a7c3a', 2);
    }
    const rand = p.rng(3);
    for (let i = 0; i < 46; i++) {
      const x = rand() * 600, y = 386 + rand() * 60;
      p.line(x, y, x - 3, y - 9, '#6d8a52', 2.4); p.line(x, y, x + 3, y - 10, '#7a9a5e', 2.4);
    }
    p.lamp(150, 420, 0.9, 'rgba(255,214,120,.5)');
  },
};
