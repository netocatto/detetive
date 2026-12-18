// Regras do Sem Álibi, sem tela
(function (G) {
  var R = { MIN: 3, MAX: 10 }, C = G.CASOS;
  function sorte(a, r) { return a[Math.floor(r() * a.length)]; }
  function baralha(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  R.tipo = function (c) { return c < 10 ? 0 : c < 20 ? 1 : 2; };
  R.nome = function (v, c) { var k = C[v]; return (c < 10 ? k.sus[c] : c < 20 ? k.arm[c - 10] : k.loc[c - 20])[0]; };
  R.cartas = function (curta) { var n = curta ? 6 : 10, l = [], i; for (i = 0; i < n; i++) l.push(i); for (i = 0; i < n; i++) l.push(10 + i); for (i = 0; i < 12; i++) l.push(20 + i); return l; };
  R.nova = function (ids, v, curta, r, nd) {
    r = r || Math.random; var l = R.cartas(curta), de = function (t) { return sorte(l.filter(function (c) { return R.tipo(c) === t; }), r); }, sol = [de(0), de(1), de(2)], mz = baralha(l.filter(function (c) { return sol.indexOf(c) < 0; }), r);
    var P = { id: Math.floor(r() * 1e9).toString(36), v: v, curta: !!curta, nd: nd === 1 ? 1 : 2, ids: ids.slice(), maos: {}, sol: sol, pos: {}, fora: {}, vistas: {}, vez: 0, f: 'rola', dado: null, n: 1, log: [], ult: { t: 'comeca', u: ids[0] }, palp: null, fim: null };
    ids.forEach(function (u, i) { P.maos[u] = []; P.vistas[u] = []; P.pos[u] = { c: C[v].ini[i] }; }); mz.forEach(function (c, i) { P.maos[ids[i % ids.length]].push(c); }); ids.forEach(function (u) { P.maos[u].sort(function (a, b) { return a - b; }); }); return P;
  };
  R.da_vez = function (P) { return P.ids[P.vez]; };
  // ---- tabuleiro
  R.local = function (v, x, y) { var l = C[v].loc, i; for (i = 0; i < l.length; i++) if (x >= l[i][3] && y >= l[i][4] && x < l[i][3] + l[i][5] && y < l[i][4] + l[i][6]) return i; return -1; };
  R.anda_em = function (v, x, y) { var k = C[v]; return x >= 0 && y >= 0 && x < k.W && y < k.H && !k.fora(x, y) && R.local(v, x, y) < 0; };
  R.passagem = function (v, i) { var s = C[v].seg, k; for (k = 0; k < s.length; k++) { if (s[k][0] === i) return s[k][1]; if (s[k][1] === i) return s[k][0]; } return -1; };
  R.soma = function (d) { return d.reduce(function (a, b) { return a + b; }, 0); };
  // destinos com n passos: cel['x,y'] só com a conta exata (pelo caminho mais curto); loc[i] = cômodo cuja porta está no caminho, mesmo sobrando passos.
  // O valor é o caminho de casas. portas = [cômodo, x, y] ao alcance. Dá para passar por uma casa ocupada, mas não parar nela
  R.alcance = function (P, u, n) {
    var v = P.v, k = C[v], p = P.pos[u], fila = [], vis = {}, o = { cel: {}, loc: {}, portas: [] }, oc = {}, de = p.l === undefined ? -1 : p.l; P.ids.forEach(function (x) { var q = P.pos[x]; if (x !== u && q.c) oc[q.c.join()] = 1; });
    function poe(x, y, cam) { var s = x + ',' + y; if (vis[s]) return; vis[s] = 1; cam = cam.concat([[x, y]]); fila.push([x, y, cam]); if (!oc[s] && cam.length === n) o.cel[s] = cam; }
    if (de >= 0) k.loc[de][7].forEach(function (d) { poe(d[0], d[1], []); }); else { vis[p.c.join()] = 1; fila.push([p.c[0], p.c[1], []]); }
    while (fila.length) {
      var a = fila.shift(), x = a[0], y = a[1], cam = a[2]; if (cam.length >= n) continue;
      k.loc.forEach(function (l, i) { if (i !== de && l[7].some(function (d) { return d[0] === x && d[1] === y; })) { o.portas.push([i, x, y]); if (!o.loc[i]) o.loc[i] = cam; } });
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { if (R.anda_em(v, x + d[0], y + d[1])) poe(x + d[0], y + d[1], cam); });
    }
    return o;
  };
  // distância de cada casa do corredor até o cômodo i
  R.dist = function (v, i) { var m = {}, f = C[v].loc[i][7].map(function (d) { m[d.join()] = 1; return d; }), a; while ((a = f.shift())) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = a[0] + d[0], y = a[1] + d[1], s = x + ',' + y; if (!m[s] && R.anda_em(v, x, y)) { m[s] = m[a.join()] + 1; f.push([x, y]); } }); return m; };
  // ---- a vez
  function muda(P, u) { P.n++; P.ult = u; return true; }
  function passa(P) { var k = 0; do { P.vez = (P.vez + 1) % P.ids.length; } while (P.fora[P.ids[P.vez]] && ++k <= P.ids.length); P.f = 'rola'; P.dado = null; P.palp = null; }
  R.rola = function (P, u, r) { if (P.f !== 'rola' || R.da_vez(P) !== u) return; r = r || Math.random; P.dado = [1 + Math.floor(r() * 6)]; if (P.nd !== 1) P.dado.push(1 + Math.floor(r() * 6)); P.f = 'anda'; return muda(P, { t: 'rolou', u: u }); };
  R.secreta = function (P, u) { var d; if (P.f !== 'rola' || R.da_vez(P) !== u || P.pos[u].l === undefined || (d = R.passagem(P.v, P.pos[u].l)) < 0) return; P.pos[u] = { l: d }; P.f = 'palpite'; return muda(P, { t: 'secreta', u: u, l: d }); };
  // dest = {l: local} ou {c: [x,y]}; sem destino = fica parado, e só vale quando não há para onde ir
  R.anda = function (P, u, dest) {
    if (P.f !== 'anda' || R.da_vez(P) !== u) return; var a = R.alcance(P, u, R.soma(P.dado)), cam;
    if (!dest) { if (Object.keys(a.cel).length || Object.keys(a.loc).length) return; P.f = 'livre'; return muda(P, { t: 'ficou', u: u }); }
    if (dest.l !== undefined) { cam = a.loc[dest.l]; if (!cam) return; P.pos[u] = { l: +dest.l }; P.f = 'palpite'; return muda(P, { t: 'andou', u: u, cam: cam, l: +dest.l }); }
    cam = a.cel[dest.c.join()]; if (!cam) return; P.pos[u] = { c: [+dest.c[0], +dest.c[1]] }; passa(P); return muda(P, { t: 'andou', u: u, cam: cam });
  };
  R.palpite = function (P, u, s, a) {
    var l = R.cartas(P.curta); if (P.f !== 'palpite' || R.da_vez(P) !== u || R.tipo(s) !== 0 || R.tipo(a) !== 1 || l.indexOf(s) < 0 || l.indexOf(a) < 0) return;
    P.palp = { u: u, c: [s, a, 20 + P.pos[u].l], nao: [], quem: null }; P.f = 'pergunta'; return muda(P, { t: 'palpite', u: u });
  };
  R.tem = function (P, u) { return P.maos[u].filter(function (c) { return P.palp.c.indexOf(c) >= 0; }); };
  // pergunta ao próximo da ordem. É o jogo que olha as cartas: quem tem não consegue dizer que não tem
  R.pergunta = function (P) {
    if (P.f !== 'pergunta') return; var q = P.palp, i = P.ids.indexOf(q.u), x = P.ids[(i + q.nao.length + 1) % P.ids.length];
    if (x === q.u) { P.log.push([q.u, q.c, q.nao, null]); P.f = 'livre'; return muda(P, { t: 'ninguem', u: q.u }); }
    if (R.tem(P, x).length) { q.quem = x; P.f = 'resposta'; return muda(P, { t: 'tem', u: x }); } q.nao.push(x); return muda(P, { t: 'nao', u: x });
  };
  R.mostra = function (P, u, c) { var q = P.palp; if (P.f !== 'resposta' || q.quem !== u || R.tem(P, u).indexOf(c) < 0) return; if (!P.vistas[q.u].some(function (x) { return x[0] === c; })) P.vistas[q.u].push([c, u]); q.carta = c; P.log.push([q.u, q.c, q.nao, u]); P.f = 'livre'; return muda(P, { t: 'mostrou', u: u, para: q.u }); };
  R.termina = function (P, u) { if (R.da_vez(P) !== u || (P.f !== 'livre' && P.f !== 'palpite')) return; passa(P); return muda(P, { t: 'passou', u: u }); };
  R.acusa = function (P, u, c) {
    if (R.da_vez(P) !== u || (P.f !== 'rola' && P.f !== 'palpite' && P.f !== 'livre') || P.fora[u]) return; var l = R.cartas(P.curta); if (!c || c.length !== 3 || c.some(function (x, i) { return R.tipo(x) !== i || l.indexOf(x) < 0; })) return;
    if (c.every(function (x, i) { return x === P.sol[i]; })) { P.f = 'fim'; P.fim = { u: u, t: 'acertou' }; return muda(P, { t: 'acertou', u: u, c: c }); }
    P.fora[u] = 1; var v = P.ids.filter(function (x) { return !P.fora[x]; }); if (v.length === 1) { P.f = 'fim'; P.fim = { u: v[0], t: 'sobrou' }; return muda(P, { t: 'sobrou', u: v[0], c: c, de: u }); } passa(P); return muda(P, { t: 'errou', u: u, c: c });
  };
  // quem a partida está esperando, e a jogada automática de quem sumiu
  R.espera = function (P) { return P.f === 'resposta' ? P.palp.quem : P.f === 'pergunta' || P.f === 'fim' ? null : R.da_vez(P); };
  R.sozinho = function (P) {
    var u = R.espera(P); if (!u) return; if (P.f === 'resposta') { var t = R.tem(P, u), ja = t.filter(function (c) { return P.vistas[P.palp.u].some(function (x) { return x[0] === c; }); }); return R.mostra(P, u, (ja.length ? ja : t)[0]); }
    passa(P); return muda(P, { t: 'passou', u: u });
  };
  G.REG = R;
})(typeof window === 'undefined' ? globalThis : window);
