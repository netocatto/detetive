// Robôs do Sherlock. Só usam o que um jogador veria: a própria mão, as cartas que lhe mostraram, os palpites públicos e quantas cartas cada um tem
(function (G) {
  var R = G.REG, B = {}; B.NOMES = ['Bot Íris', 'Bot Ugo', 'Bot Nina', 'Bot Tom', 'Bot Lola', 'Bot Zeca', 'Bot Rita', 'Bot Gil', 'Bot Olga'];
  function sorte(a) { return a[Math.floor(Math.random() * a.length)]; }
  // o que u pode concluir: lista de cartas ainda possíveis no envelope, por tipo. nivel 1 cruza os palpites de todos; nivel 0 só lembra do que viu
  B.sabe = function (P, u, nivel) {
    var cs = R.cartas(P.curta), dono = {}, nao = {}, env = {}, mao = P.maos[u], qtd = {}, mudou = true; P.ids.forEach(function (p) { nao[p] = {}; qtd[p] = P.maos[p].length; });
    mao.forEach(function (c) { dono[c] = u; }); cs.forEach(function (c) { if (mao.indexOf(c) < 0) nao[u][c] = 1; }); P.vistas[u].forEach(function (x) { dono[x[0]] = x[1]; });
    var log = P.log.filter(function (l) { return nivel || l[0] === u; }); log.forEach(function (l) { l[2].forEach(function (p) { l[1].forEach(function (c) { nao[p][c] = 1; }); }); });
    while (mudou) {
      mudou = false; cs.forEach(function (c) { if (dono[c] !== undefined) P.ids.forEach(function (p) { if (p !== dono[c] && !nao[p][c]) { nao[p][c] = 1; mudou = true; } }); else if (!env[c] && P.ids.every(function (p) { return nao[p][c]; })) { env[c] = 1; mudou = true; } });
      if (nivel) {
        log.forEach(function (l) { if (l[3] === null) return; if (l[1].some(function (c) { return dono[c] === l[3]; })) return; var r = l[1].filter(function (c) { return !nao[l[3]][c]; }); if (r.length === 1) { dono[r[0]] = l[3]; mudou = true; } });
        P.ids.forEach(function (p) { var t = cs.filter(function (c) { return dono[c] === p; }).length, pode = cs.filter(function (c) { return dono[c] === undefined && !nao[p][c]; }); if (!pode.length) return; if (t === qtd[p]) { pode.forEach(function (c) { nao[p][c] = 1; }); mudou = true; } else if (t + pode.length === qtd[p]) { pode.forEach(function (c) { dono[c] = p; }); mudou = true; } });
      }
    }
    return [0, 1, 2].map(function (t) { var l = cs.filter(function (c) { return R.tipo(c) === t && dono[c] === undefined; }), e = l.filter(function (c) { return env[c]; }); return e.length ? e : l; });
  };
  function destino(P, u, loc) {
    var n = P.dado[0] + P.dado[1], a = R.alcance(P, u, n), quer = loc.map(function (c) { return c - 20; }), aq = P.pos[u].l, ja = Object.keys(a.loc).map(Number), b = ja.filter(function (i) { return quer.indexOf(i) >= 0; }); if (b.length) return { l: sorte(b) };
    // nenhum local útil ao alcance: anda na direção do mais perto. Se só resta o local onde já está, entra em outro qualquer para poder palpitar
    var longe = R.alcance(P, u, 99), m = null; quer.forEach(function (i) { var c = longe.loc[i]; if (c && (!m || c.length < m.length)) m = c; }); if (quer.length === 1 && ja.length || !m && ja.length) return { l: sorte(ja) }; if (!m) return null;
    for (var k = Math.min(n, m.length) - 1; k >= 0; k--) if (a.cel[m[k].join()]) return { c: m[k] }; return null;
  }
  // uma ação do robô que a partida está esperando
  B.joga = function (P, nivel) {
    var u = R.espera(P), s, t, c; if (!u) return; if (P.f === 'resposta') { t = R.tem(P, u); c = t.filter(function (x) { return P.vistas[P.palp.u].some(function (y) { return y[0] === x; }); }); return R.mostra(P, u, sorte(c.length ? c : t)); }
    s = B.sabe(P, u, nivel); if ((P.f === 'rola' || P.f === 'livre') && s.every(function (l) { return l.length === 1; })) return R.acusa(P, u, s.map(function (l) { return l[0]; }));
    if (P.f === 'rola') { t = P.pos[u].l === undefined ? -1 : R.passagem(P.v, P.pos[u].l); return t >= 0 && s[2].indexOf(20 + t) >= 0 ? R.secreta(P, u) : R.rola(P, u); }
    if (P.f === 'anda') return R.anda(P, u, destino(P, u, s[2])) || R.anda(P, u); if (P.f === 'palpite') return R.palpite(P, u, sorte(s[0]), sorte(s[1])); return R.termina(P, u);
  };
  G.BOT = B;
})(typeof window === 'undefined' ? globalThis : window);
