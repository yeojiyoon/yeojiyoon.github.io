// Magic Academy pixel art · all original
(function () {
  const K = '#1a1030';
  // portraits 16x16 — k outline, s skin, h hair, r robe, d robe dark, y gold, w white, p blush, g gray, a fur, e eye
  const SPR = {
    witch: ['.......kk.......', '......kddk......', '.....kddddk.....', '....kddyyddk....', '...kddddddddk...', '.kkkkkkkkkkkkkk.', '..khhhhhhhhhhk..', '..khsssssssshk..', '..khsksssskshk..', '..khsssssssshk..', '..khspssssspshk.', '...khsskksshk...', '....kssssssk....', '...kddddddddk...', '..kddkddddkddk..', '..kkk.kkkk.kkk..'],
    student: ['....kkkkkkkk....', '...khhhhhhhhk...', '..khhhhhhhhhhk..', '..khhsssssshhk..', '..khsksssskshk..', '..khssssssssshk.', '..khspsssspshk..', '...khsskksshk...', '....kssssssk....', '...krrryyrrrk...', '..krrrryyrrrrk..', '..krrrrrrrrrrk..', '..kssrrrrrrssk..', '...krrrrrrrrk...', '...kdk....kdk...', '...kkk....kkk...'],
    cat: ['..k.........k...', '.kak.......kak..', '.kaak.....kaak..', '.kaaakkkkkaaak..', 'kaaaaaaaaaaaaak.', 'kaaaaaaaaaaaaak.', 'kaakkaaaaakkaak.', 'kaakkaaaaakkaak.', 'kappaaaaaaappak.', 'kaaaaakwkaaaaak.', '.kaaaaaaaaaaak..', '..kkaaaaaaakk...', '...kaaaaaaak....', '...kaakkkaak....', '...kkk...kkk....'],
    bunny: ['....kk....kk....', '...kwwk..kwwk...', '...kwpk..kpwk...', '...kwpk..kpwk...', '...kwwk..kwwk...', '..kkwwkkkkwwkk..', '.kwwwwwwwwwwwwk.', 'kwwwwwwwwwwwwwwk', 'kwwkwwwwwwwkwwwk', 'kwwkwwwwwwwkwwwk', 'kwpwwwwkkwwwwpwk', 'kwwwwwwwwwwwwwwk', '.kwwwwwwwwwwwwk.', '..kkwwwwwwwwkk..', '...kwwkkkkwwk...', '...kkk....kkk...'],
    owl: ['....kkkkkkkk....', '...kddddddddk...', '..kkkkkkkkkkkk..', '....kkkkyk......', '..k.......y..k..', '..khkkkkkkkhkk..', '.khhhhhhhhhhhhk.', 'khwwwhhhhhhwwwhk', 'kwwkwwhhhhwwkwwk', 'khwwwhhyyhhwwwhk', '.khhhhhyyhhhhhk.', '.khhssshhssshhk.', '.khsssssssssshk.', '..khsssssssshk..', '...khhhhhhhhk...', '...kyyk..kyyk...'],
  };
  const SC = { k: K, g: '#c6c3cf', s: '#ffe3cf', y: '#f2c35b', r: '#5a4ab3', d: '#7b4bb3', h: '#8a5a34', p: '#ff9fcf', w: '#ffffff', a: '#3b3346', e: K };
  // monsters 16x16 — k outline, a main, b shade, c accent, w white, e eye
  const MON = [
    { id: 'slime', name: '젤리 슬라임', lv: 1, rare: 1, pal: { a: '#7fe0a0', b: '#3fae6a', c: '#c9ffd9' }, lore: '연금술 실습실 배수구에서 태어났어요. 말랑해서 때려도 기분이 좋아요.',
      px: ['................', '................', '......kkkk......', '....kkaaaakk....', '...kaaacaaaak...', '..kaaaccaaaaak..', '..kaaaaaaaaaak..', '.kaaekaaaekaaak.', '.kaaekaaaekaaak.', '.kaaaaaaaaaaaak.', '.kaaaabbbbaaaak.', 'kaaaaaaaaaaaaaak', 'kbaaaaaaaaaaaabk', 'kbbbbbbbbbbbbbbk', '.kkkkkkkkkkkkkk.', '................'] },
    { id: 'candle', name: '촛불 유령', lv: 1, rare: 1, pal: { a: '#f4f1ff', b: '#c9c2e6', c: '#ffcf4a' }, lore: '복도 촛대에서 빠져나온 작은 유령. 밤샘 공부하는 학생을 좋아해요.',
      px: ['.......kck......', '......kccck.....', '.......kck......', '.....kkkkkk.....', '....kaaaaaak....', '...kaaaaaaaak...', '..kaaekaaekaak..', '..kaaekaaekaak..', '..kaaaaaaaaaak..', '..kaaaabbaaaak..', '..kaaaaaaaaaak..', '..kaaaaaaaaaak..', '..kbaaaaaaaabk..', '..kbkaakaakabk..', '..kk.kk.kk.kkk..', '................'] },
    { id: 'book', name: '날뛰는 마법서', lv: 2, rare: 1, pal: { a: '#c0563f', b: '#7a2e22', c: '#fff3d4' }, lore: '도서관 금서 구역에서 탈출한 책. 표지를 덮으면 얌전해져요.',
      px: ['................', '..kk........kk..', '.kcck......kcck.', '.kccck....kccck.', '..kccckkkkccck..', '...kcckaakcck...', '...kaaaaaaaak...', '...kaekaaekak...', '...kaaaaaaaak...', '...kaakkkkaak...', '...kaaaaaaaak...', '...kbbbbbbbbk...', '....kkkkkkkk....', '................', '................', '................'] },
    { id: 'mandrake', name: '맨드레이크', lv: 3, rare: 2, pal: { a: '#6fc25a', b: '#c9a46a', c: '#8a6a3a' }, lore: '약초학 온실의 말썽꾸러기. 뽑을 때는 꼭 귀를 막아요.',
      px: ['.....k.kk.k.....', '....kak.akak....', '....kaakaaak....', '.....kaaaak.....', '......kaak......', '....kkbbbbkk....', '...kbbbbbbbbk...', '..kbbekbbekbbk..', '..kbbbbbbbbbbk..', '..kbbbkkkkbbbk..', '..kbbbbbbbbbbk..', '...kbbbbbbbbk...', '....kckbbkck....', '...kck.kk.kck...', '...kk......kk...', '................'] },
    { id: 'bat', name: '종탑 박쥐', lv: 4, rare: 2, pal: { a: '#6b4fa0', b: '#3d2b66', c: '#ff8fb0' }, lore: '시계탑 종 안에 사는 박쥐 무리. 종이 울리면 깜짝 놀라 날아올라요.',
      px: ['................', '................', 'k......kk......k', 'kk....kaak....kk', 'kak..kaaaak..kak', 'kaak.kacack.kaak', 'kaaakaaaaaakaaak', 'kaaaaaekkeaaaaak', '.kaaaaaaaaaaaak.', '..kaakaaaakaak..', '...kk.kwwk.kk...', '.......kk.......', '................', '................', '................', '................'] },
    { id: 'shroom', name: '포자 요정', lv: 5, rare: 2, pal: { a: '#ff6b8a', b: '#b8344f', c: '#fff3d4' }, lore: '금지된 숲 입구에서 춤추는 버섯. 포자를 맡으면 졸음이 와요.',
      px: ['................', '.....kkkkkk.....', '...kkaaaaaakk...', '..kaacaaaacaak..', '.kaaaaaacaaaaak.', '.kacaaaaaaaacak.', 'kkkkkkkkkkkkkkkk', '....kccccccck...', '....kcekccekck..', '....kcccccccck..', '....kccckkccck..', '.....kcccccck...', '.....kckkkkck...', '.....kk....kk...', '................', '................'] },
    { id: 'gargoyle', name: '지붕 가고일', lv: 7, rare: 3, pal: { a: '#9aa0ad', b: '#5d6270', c: '#ffcf4a' }, lore: '학교 지붕을 지키는 돌 조각상. 해가 지면 슬그머니 움직여요.',
      px: ['..k..........k..', '.kak........kak.', '.kaak.kkkk.kaak.', 'kaaakkaaaakkaaak', 'kaaakaaaaaakaaak', 'kaaakacaacakaaak', '.kakaaaaaaaakak.', '..kaaabkkbaaak..', '..kaaaawwaaaak..', '...kaaaaaaaak...', '..kbaaaaaaaabk..', '..kbkaaaaaakbk..', '..kk.kaaaak.kk..', '....kbk..kbk....', '....kkk..kkk....', '................'] },
    { id: 'shadowcat', name: '그림자 고양이', lv: 9, rare: 3, pal: { a: '#2e2448', b: '#1a1430', c: '#ffe14a' }, lore: '교장실 의자 밑에 사는 고양이. 눈만 반짝여서 찾기 어려워요.',
      px: ['................', '..k.........k...', '.kak.......kak..', '.kaak.....kaak..', '.kaaakkkkkaaak..', 'kaaaaaaaaaaaaak.', 'kaaccaaaaaccaak.', 'kaackaaaaackaak.', 'kaaaaaaaaaaaaak.', 'kaaaaakbkaaaaak.', '.kaaaaaaaaaaak.k', '..kkaaaaaaakk.ka', '...kaaaaaaak.kak', '...kaakkkaakkak.', '...kkk...kkkk...', '................'] },
    { id: 'mimic', name: '미믹 보물상자', lv: 12, rare: 4, pal: { a: '#b8743a', b: '#6b3f1c', c: '#f2c35b' }, lore: '시험지 보관함인 척하는 상자. 손을 넣으면 앙 물어요.',
      px: ['................', '..kkkkkkkkkkkk..', '.kaaaaaaaaaaaak.', '.kacaaaaaaaacak.', '.kaaaaaaaaaaaak.', '.kkkkkkkkkkkkkk.', '.kwkwkwkwkwkwkk.', '.k............k.', '.kwkwkwkwkwkwkk.', '.kkkkkkkkkkkkkk.', '.kaaaaacckaaaak.', '.kbaaaacckaaabk.', '.kbaaaaaaaaaabk.', '.kbbbbbbbbbbbbk.', '.kkkkkkkkkkkkkk.', '................'] },
    { id: 'lich', name: '해골 마법사', lv: 15, rare: 4, pal: { a: '#efe9d6', b: '#5a3aa0', c: '#7af0ff' }, lore: '졸업을 못 한 채 수백 년째 남은 선배. 시험 범위를 물어보면 화내요.',
      px: ['.......kk.......', '......kbbk......', '.....kbbbbk.....', '....kbbccbbk....', '..kkkkkkkkkkkk..', '....kaaaaaak....', '...kaaaaaaaak...', '...kakkaakkak...', '...kakcaakcak...', '...kaaaaaaaak...', '....kakakaak....', '....kbbbbbbk....', '...kbbbbbbbbk...', '..kbbkbbbbkbbk..', '..kbk.kbbk.kbk..', '..kk..kkkk..kk..'] },
    { id: 'golem', name: '서리 골렘', lv: 20, rare: 5, pal: { a: '#9fd8ff', b: '#4a8fd0', c: '#ffffff' }, lore: '겨울 방학 동안 운동장을 지키는 얼음 거인. 봄이 오면 사라져요.',
      px: ['....kkkkkkkk....', '...kaaaaaaaak...', '...kacaaaacak...', '...kaaekkeaak...', '...kaaaaaaaak...', '.kkkkkkkkkkkkkk.', 'kaaaakaaaakaaaak', 'kacaakaacakacaak', 'kaaaakaaaakaaaak', 'kbbbkkaaaakkbbbk', 'kbbk.kaaaak.kbbk', '.kk..kbbbbk..kk.', '....kbbkkbbk....', '....kbbk.kbbk...', '....kkkk.kkkk...', '................'] },
    { id: 'dragon', name: '아기 별용', lv: 25, rare: 5, pal: { a: '#ff7a8a', b: '#c23a55', c: '#ffd76a' }, lore: '천문탑 꼭대기 알에서 깨어난 용. 별가루를 먹고 자라요.',
      px: ['......k...k.....', '.....kck.kck....', '....kaaakaaak...', '...kaaaaaaaaak..', '..kaaewaaaaaaak.', '..kaaeeaaaaaaak.', '.kaaaaaaaaakkk..', '.kaaakkkaaak....', 'kk.kbbbbaaak.kk.', 'kck.kbbbbaakkcck', '.kcckbbbbaaaccck', '..kkkbbbbbaakkk.', '....kbbbbbbak...', '....kakkkkkak...', '....kk....kkk...', '................'] },
  ];
  // 8x8 icons
  const ICO = {
    star: ['...##...', '...##...', '########', '.######.', '..####..', '.##..##.', '.#....#.', '........'],
    heart: ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...', '........'],
    moon: ['..###...', '.##.....', '##......', '##......', '##.....#', '.##...##', '..####..', '........'],
    book: ['.##..##.', '#..##..#', '#.#..#.#', '#..##..#', '#.#..#.#', '#..##..#', '.######.', '........'],
    scroll: ['.######.', '#.####.#', '.#....#.', '.#.##.#.', '.#....#.', '.#.##.#.', '#.####.#', '.######.'],
    coin: ['..####..', '.#....#.', '#..##..#', '#.#....#', '#..##..#', '.#....#.', '..####..', '........'],
    check: ['.......#', '......##', '#....##.', '##..##..', '.####...', '..##....', '........', '........'],
    plus: ['...##...', '...##...', '...##...', '########', '########', '...##...', '...##...', '...##...'],
    card: ['.######.', '.#....#.', '.#.##.#.', '.#####..', '.#.##.#.', '.#....#.', '.######.', '........'],
    potion: ['..####..', '...##...', '..#..#..', '.#....#.', '#.####.#', '#######.', '.######.', '........'],
    pen: ['......##', '.....###', '....###.', '...###..', '..###...', '.###....', '##......', '#.......'],
    wand: ['......#.', '.....#.#', '......#.', '.....#..', '....#...', '...#....', '..#.....', '.#......'],
    hat: ['....#...', '...##...', '...###..', '..####..', '..#####.', '.######.', '########', '........'],
    robe: ['..#..#..', '.######.', '##.##.##', '#.####.#', '..####..', '..####..', '.######.', '........'],
    cat: ['#.....#.', '##...##.', '#######.', '#.#.#.#.', '#######.', '.#####..', '.#...#..', '........'],
    owl: ['#.....#.', '.#####..', '#.#.#.#.', '#######.', '.##.##..', '.#####..', '..#.#...', '........'],
    crystal: ['..####..', '.#..#.#.', '#..#...#', '#......#', '.#....#.', '..####..', '.######.', '........'],
    broom: ['.......#', '......#.', '.....#..', '....#...', '..###...', '.####...', '#####...', '.#.#....'],
    candy: ['#......#', '##.##.##', '.######.', '.######.', '##.##.##', '#......#', '........', '........'],
    gift: ['..#..#..', '########', '#...#..#', '########', '#...#..#', '#...#..#', '########', '........'],
    sword: ['.......#', '......##', '.....##.', '#...##..', '.#.##...', '..##....', '.#.#....', '#...#...'],
    shield: ['########', '#.###..#', '#.###..#', '#..###.#', '.#.###.#', '.#....#.', '..#..#..', '...##...'],
    crown: ['#..##..#', '##.##.##', '########', '########', '#.#..#.#', '########', '........', '........'],
    clock: ['..####..', '.#....#.', '#...#..#', '#...#..#', '#..##..#', '#......#', '.#....#.', '..####..'],
    cal: ['.#...#..', '########', '#......#', '#.#.#.##', '#......#', '#.#.#.##', '########', '........'],
    bag: ['..####..', '.#....#.', '########', '#......#', '#.####.#', '#......#', '########', '........'],
    fire: ['...#....', '..##....', '..###.#.', '.######.', '.##.###.', '##...##.', '.#####..', '........'],
    skull: ['.######.', '########', '#..##..#', '#..##..#', '########', '.##..##.', '.#.##.#.', '........'],
    chest: ['.######.', '#......#', '########', '#..##..#', '########', '#......#', '########', '........'],
  };
  function draw(m, pal, s, cls) {
    let r = ''; m.forEach((row, y) => { let x = 0; while (x < row.length) { const ch = row[x]; if (ch === '.') { x++; continue; } let e = x; while (row[e + 1] === ch) e++; r += `<rect x="${x}" y="${y}" width="${e - x + 1}" height="1" fill="${pal[ch] || '#000'}"/>`; x = e + 1; } });
    return `<svg class="px ${cls || ''}" viewBox="0 0 ${m[0].length} ${m.length}" width="${m[0].length * s}" height="${m.length * s}" shape-rendering="crispEdges">${r}</svg>`;
  }
  window.ART = {
    SPR, MON, ICO,
    spr: (n, s = 5) => draw(SPR[n] || SPR.witch, SC, s),
    mon: (m, s = 5, shadow) => draw(m.px, shadow ? { k: '#0d0820', a: '#0d0820', b: '#0d0820', c: '#0d0820', w: '#0d0820', e: '#0d0820' } : Object.assign({ k: K, w: '#ffffff', e: K }, m.pal), s, 'mon'),
    ico: (n, s = 2, c = 'var(--acc)') => { const m = ICO[n] || ICO.star; let r = ''; m.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '#') r += `<rect x="${x}" y="${y}" width="1" height="1"/>`; })); return `<svg class="px" viewBox="0 0 8 8" width="${8 * s}" height="${8 * s}" fill="${c}" shape-rendering="crispEdges">${r}</svg>`; },
  };
})();
