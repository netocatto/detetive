// Cartas, peões e tabuleiro, iguais na TV e no celular
(function (G) {
  G.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  function ix(b) { var i = CORES.map(function (c) { return c[0]; }).indexOf(b); return i < 0 ? 0 : i; }
  G.peao = function (b) { return '<i class="peao" style="background-position:' + (ix(b) * 100 / 9).toFixed(3) + '% 0"></i>'; };
  G.ponto = function (b) { return '<i class="ponto" style="background:' + CORES[ix(b)][2] + '"></i>'; };
  G.imagem = function (v, c) { var t = REG.tipo(c); return 'img/' + (t === 0 ? v[0] + c : t === 1 ? 'a' + (c - 10) : v[0] + 'l' + (c - 20)) + '.webp?v=2'; };
  G.figura = function (v, c) { return '<i class="fg t' + REG.tipo(c) + '" style="background-image:url(' + imagem(v, c) + ')"></i>'; };
  G.carta = function (v, c) { return '<span class="cta">' + figura(v, c) + '<b>' + esc(REG.nome(v, c)) + '</b></span>'; };
  G.tabuleiro = function (v) {
    var k = CASOS[v]; return '<div class="tab" style="background-image:url(img/' + v + '.webp?v=2)">' + k.loc.map(function (l, i) { return '<b class="' + (l[5] < 6 && l[0].length > 14 ? 'l' : '') + '" style="left:' + ((l[3] + .16) / k.W * 100).toFixed(3) + '%;top:' + ((l[4] + l[6] - .16) / k.H * 100).toFixed(3) + '%">' + l[0] + (REG.passagem(v, i) >= 0 ? '<svg viewBox="0 0 20 20" aria-label="Passagem secreta"><path d="M2 17h4v-4h4V9h4V5h4" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"/></svg>' : '') + '</b>'; }).join('') + '</div>';
  };
  // onde a base do peão encosta no chão, em casas. Dentro de um local, lado a lado
  G.lugar = function (P, u) {
    var p = P.pos[u], k = CASOS[P.v]; if (p.c) return [p.c[0] + .5, p.c[1] + .5]; var l = k.loc[p.l], j = P.ids.filter(function (x) { return P.pos[x].l === p.l; }), i = j.indexOf(u), por = Math.min(j.length, 5), li = Math.floor(i / por), na = Math.min(por, j.length - li * por);
    return [l[3] + l[5] / 2 + (i % por - (na - 1) / 2) * Math.min(1.1, (l[5] - .5) / por), l[4] + l[6] - 1.2 - li * .95];
  };
})(window);
