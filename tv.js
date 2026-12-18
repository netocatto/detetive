(function () {
  var R = REG, $ = function (i) { return document.getElementById(i); }, VEL = window.__veloz || 1, AUSENTE = 15000 / VEL, LENTO = 50000 / VEL;
  // E sobrevive a um recarregar da TV. js = { u, b, nm, w vitórias, on, req, joga }
  var E = { et: 'sala', js: [], P: null, v: 'hotel', curta: false, nivel: 0, nd: 2, calmo: 1, em: 0 }, desde = Date.now(), some = {}, saindo = false, T, antes = 0, vistoN = 0, pinos = {}, passeio = 0, feito = '';
  function guarda() { E.em = Date.now(); E.cod = T.cod; try { sessionStorage.setItem('sh_tv', JSON.stringify(E)); } catch (e) { } }
  function acha(u) { return E.js.filter(function (j) { return j.u === u; })[0]; }
  function nome(u) { var j = acha(u); return j ? j.nm : '?'; }
  function bon(u) { var j = acha(u); return j ? j.b : 'c0'; }
  function ativos() { return E.js.filter(function (j) { return j.on; }); }
  function humanos() { return E.js.filter(function (j) { return j.on && !j.bot; }); }
  function adm() { return humanos()[0] || E.js.filter(function (j) { return !j.bot; })[0]; }
  function na(u) { return E.P && E.P.ids.indexOf(u) >= 0; }
  function lento() { return E.et === 'jogo' && !!R.espera(E.P) && Date.now() - desde > LENTO; }
  function nc(c) { return R.nome(E.P.v, c); }
  function msgTV() {
    var P = E.P, u = P.ult, q = P.palp, n = nome(u.u);
    return { comeca: n + ' começa a investigação', rolou: n + ' tirou ' + (P.dado ? R.soma(P.dado) : ''), secreta: n + ' usou uma passagem secreta', ficou: n + ' ficou no lugar', andou: u.l === undefined ? n + ' parou no corredor' : n + ' está em: ' + nc(20 + u.l), palpite: n + ' deu um palpite', nao: n + ' não tem nenhuma', tem: n + ' tem e vai mostrar uma carta', ninguem: 'Ninguém tem essas cartas!', mostrou: n + ' mostrou uma carta para ' + nome(u.para), passou: n + ' passou a vez', errou: n + ' acusou e errou' }[u.t] || '';
  }
  // ---------- o que cada celular vê: só as cartas daquela pessoa e o que é público
  function visao(j) {
    var P = E.P, a = adm() === j, u = j.u, v = { req: j.req, e: E.et, adm: a, quem: adm() ? adm().nm : '', b: j.b, nm: j.nm, som: SOM.on ? 1 : 0, on: ativos().length, v: E.v, curta: E.curta ? 1 : 0, robos: E.js.filter(function (x) { return x.bot; }).length, nivel: E.nivel || 0, nd: E.nd === 1 ? 1 : 2, calmo: E.calmo === 0 ? 0 : 1 };
    if (E.et === 'sala' || !P) return v; v.v = P.v; v.curta = P.curta ? 1 : 0; v.joga = na(u); v.n = P.n; v.f = P.f; v.vez = nome(R.da_vez(P)); v.msg = msgTV(); v.gente = P.ids.map(function (x) { return [bon(x), nome(x), P.maos[x].length, P.fora[x] ? 1 : 0]; });
    var ix = function (x) { return P.ids.indexOf(x); }; if (E.et === 'fim') { v.venc = nome(P.fim.u); v.eu = P.fim.u === u; v.sol = P.sol; v.sobrou = P.fim.t === 'sobrou'; }
    if (a && lento()) v.lento = nome(R.espera(P)); if (!v.joga) return v;
    v.id = P.id; v.ix = ix(u); v.mao = P.maos[u]; v.vistas = P.vistas[u].map(function (x) { return [x[0], ix(x[1])]; }); v.log = P.log.slice(-60).map(function (l) { return [ix(l[0]), l[1], l[2].map(ix), l[3] === null ? -1 : ix(l[3])]; }); v.fora = !!P.fora[u]; v.minha = R.da_vez(P) === u && E.et === 'jogo';
    v.pos = {}; P.ids.forEach(function (x) { v.pos[ix(x)] = P.pos[x]; }); if (v.minha) v.dado = P.dado;
    if (P.palp && P.f !== 'rola') { v.palp = { u: ix(P.palp.u), c: P.palp.c, quem: P.palp.quem ? ix(P.palp.quem) : -1 }; if (P.f === 'resposta' && P.palp.quem === u) { v.tenho = R.tem(P, u); v.ja = v.tenho.filter(function (c) { return P.vistas[P.palp.u].some(function (x) { return x[0] === c; }); }); } if (v.minha && P.f === 'livre' && P.palp.carta !== undefined) v.palp.carta = P.palp.carta; }
    return v;
  }
  function manda() { E.js.forEach(function (j) { if (j.on && !j.bot) T.envia(j.u, visao(j)); }); }
  function mudou() { if (E.P && E.P.n !== antes) { antes = E.P.n; desde = Date.now(); } if (E.P && E.P.f === 'fim' && E.et === 'jogo') { E.et = 'fim'; var g = acha(E.P.fim.u); if (g) g.w = (g.w || 0) + 1; } guarda(); desenha(); manda(); }

  // ---------- entrada e mensagens
  function entra(u, b) {
    var j = acha(u), nm = Sessao.limpaNome(b.nm) || 'Jogador', oc = E.js.filter(function (x) { return x.u !== u; }), erro = '';
    if (!j && E.et !== 'jogo' && E.js.length >= R.MAX) { var ub = E.js.filter(function (x) { return x.bot; }).pop(); if (ub) { E.js.splice(E.js.indexOf(ub), 1); oc = oc.filter(function (x) { return x !== ub; }); } }
    if (!j && E.js.length >= R.MAX) erro = 'A sala já tem ' + R.MAX + ' pessoas.'; else if (oc.some(function (x) { return x.nm.toLowerCase() === nm.toLowerCase(); })) erro = 'Já tem alguém com o nome ' + nm + '. Escolha outro.';
    if (erro) return T.envia(u, { req: b.req, erro: erro }, true);
    var livre = function (x) { return !oc.some(function (o) { return o.b === x; }); }, bo = CORES.map(function (x) { return x[0]; }); var rb = E.et !== 'jogo' && oc.filter(function (o) { return o.bot && o.b === b.b; })[0]; if (rb) { rb.b = ''; rb.b = bo.filter(function (x) { return x !== b.b && livre(x); })[0]; }       // a pessoa escolhe a cor antes do robô
    if (!livre(b.b) || bo.indexOf(b.b) < 0) b.b = bo.filter(livre)[0];
    if (!j) { j = { u: u, w: 0 }; E.js.push(j); } j.b = b.b; j.nm = nm; j.req = b.req; j.on = true; clearTimeout(some[u]); Sessao.ordem(u); ordena(); mudou();
  }
  function ordena() { var g = E.js.filter(function (j) { return !j.bot; }).sort(function (a, c) { return Sessao.ordem(a.u) - Sessao.ordem(c.u); }); E.js = g.concat(E.js.filter(function (j) { return j.bot; })); }
  function robos(n) {
    var r = E.js.filter(function (j) { return j.bot; }), g = E.js.length - r.length; n = Math.max(0, Math.min(Math.floor(+n) || 0, R.MAX - g, BOT.NOMES.length)); while (r.length > n) { var x = r.pop(); E.js.splice(E.js.indexOf(x), 1); }
    while (r.length < n) { var us = E.js.map(function (j) { return j.b; }), nm = BOT.NOMES.filter(function (q) { return !E.js.some(function (j) { return j.nm.toLowerCase() === q.toLowerCase(); }); })[0], co = CORES.map(function (c) { return c[0]; }).filter(function (c) { return us.indexOf(c) < 0; })[0]; if (!nm || !co) break; x = { u: 'bot-' + co + '-' + Date.now().toString(36), bot: 1, b: co, nm: nm, on: true, w: 0 }; E.js.push(x); r.push(x); }
  }
  function presenca(u, sim) { var j = acha(u); if (!j) return; clearTimeout(some[u]); if (!sim) some[u] = setTimeout(function () { j.on = false; if (E.et === 'sala' || !na(u)) E.js = E.js.filter(function (x) { return x !== j; }); mudou(); }, 4000); }
  function sala() { E.js = ativos(); E.et = 'sala'; E.P = null; antes = vistoN = 0; }
  function comeca() { var l = ativos(); if (l.length < R.MIN) return; E.js = l; E.P = R.nova(l.map(function (j) { return j.u; }), E.v, E.curta, null, E.nd); E.et = 'jogo'; antes = 0; vistoN = 0; desde = Date.now(); }
  function menu() { if (saindo) return; saindo = true; try { sessionStorage.removeItem('sh_tv'); } catch (e) { } T.fecha().then(function () { location.href = '../'; }); }
  function msg(u, b) {
    if (b.a === 'entra') return entra(u, b); var j = acha(u), a = j && adm() === j, P = E.P, jg = P && E.et === 'jogo' && na(u) && b.n === P.n; if (!j) return;       // n: toque repetido ou atrasado não vale
    if (b.a === 'rola' && jg) { if (!R.rola(P, u)) return; } else if (b.a === 'secreta' && jg) { if (!R.secreta(P, u)) return; } else if (b.a === 'anda' && jg) { if (!R.anda(P, u, b.d)) return; } else if (b.a === 'palpite' && jg) { if (!R.palpite(P, u, b.c[0], b.c[1])) return; } else if (b.a === 'mostra' && jg) { if (!R.mostra(P, u, b.c)) return; } else if (b.a === 'termina' && jg) { if (!R.termina(P, u)) return; } else if (b.a === 'acusa' && jg) { if (!R.acusa(P, u, b.c)) return; }
    else if (!a) return; else if (b.a === 'porele' && lento() && b.n === P.n) R.sozinho(P); else if (b.a === 'comeca' && E.et !== 'jogo') comeca(); else if (b.a === 'v' && E.et !== 'jogo' && CASOS[b.v]) { E.v = b.v; if (E.et === 'fim') sala(); } else if (b.a === 'curta' && E.et !== 'jogo') E.curta = !!b.v; else if (b.a === 'robos' && E.et === 'sala') robos(b.v); else if (b.a === 'nd' && E.et !== 'jogo') E.nd = +b.v === 1 ? 1 : 2; else if (b.a === 'calmo') E.calmo = b.v ? 1 : 0; else if (b.a === 'nivel' && E.et !== 'jogo') E.nivel = b.v ? 1 : 0; else if (b.a === 'som') SOM.troca(!SOM.on); else if (b.a === 'para') sala(); else if (b.a === 'menu') return menu(); else return; mudou();
  }
  // a TV faz as perguntas em ordem, uma por vez, e joga por quem sumiu
  setInterval(function () {
    aviso(); if (!T.cod || E.et !== 'jogo') return; var P = E.P, d = Date.now() - desde, w = R.espera(P), rit = E.calmo === 0 ? .45 : 1, ul = P.ult;
    if (P.f === 'pergunta') { if (d > (P.ult.t === 'palpite' ? 5000 : 2600) * rit / VEL) { R.pergunta(P); mudou(); } return; }
    if (w && humanos().length) { var j = acha(w), rap = P.ids.every(function (u) { var h = acha(u); return h && h.bot || P.fora[u]; }) ? .35 : 1; if (j && j.bot) { if (d > ({ rola: 2600, anda: 2800, palpite: 2600, resposta: 4000, livre: 7000 }[P.f] + (ul.t === 'errou' ? 5000 : 0)) * rit * rap / VEL + (ul.cam ? ul.cam.length * 290 / VEL : 0)) { BOT.joga(P, E.nivel); mudou(); } return; } if (j && !j.on && d > AUSENTE) { R.sozinho(P); return mudou(); } } if (d > LENTO && feito !== 'l' + P.n) { feito = 'l' + P.n; manda(); }
  }, 200);

  // ---------- desenho
  var ultV = '';
  function pino(u) { if (!pinos[u]) { var e = document.createElement('div'); e.className = 'pino'; e.innerHTML = peao(bon(u)); $('pinos').appendChild(e); pinos[u] = e; } return pinos[u]; }
  function poe(u, p) { var e = pino(u), k = CASOS[E.P.v]; e.style.left = (p[0] / k.W * 100).toFixed(3) + '%'; e.style.top = (p[1] / k.H * 100).toFixed(3) + '%'; e.style.zIndex = Math.round(p[1] * 10); }
  function arruma() { var P = E.P; Object.keys(pinos).forEach(function (u) { if (!P || P.ids.indexOf(u) < 0) { pinos[u].remove(); delete pinos[u]; } }); if (P) P.ids.forEach(function (u) { poe(u, lugar(P, u)); pino(u).classList.toggle('vez', E.et === 'jogo' && R.da_vez(P) === u); pino(u).classList.toggle('fora', !!P.fora[u]); }); }
  function caminha(u, cam) { var id = ++passeio, i = 0; pino(u).style.zIndex = 400; (function um() { if (id !== passeio || !E.P) return; if (i >= cam.length) { passeio++; return arruma(); } var c = cam[i++]; poe(u, [c[0] + .5, c[1] + .5]); SOM.sfx('passo'); setTimeout(um, 290 / VEL); })(); }
  function dado(n) { var p = { 1: [[5, 5]], 2: [[3, 3], [7, 7]], 3: [[2.6, 2.6], [5, 5], [7.4, 7.4]], 4: [[3, 3], [7, 3], [3, 7], [7, 7]], 5: [[2.8, 2.8], [7.2, 2.8], [5, 5], [2.8, 7.2], [7.2, 7.2]], 6: [[3, 2.6], [3, 5], [3, 7.4], [7, 2.6], [7, 5], [7, 7.4]] }[n] || []; return '<svg class="dado" viewBox="0 0 10 10"><defs><radialGradient id="osso" cx=".35" cy=".3"><stop offset="0" stop-color="#f7ecd2"/><stop offset="1" stop-color="#c5ad7c"/></radialGradient></defs><rect x=".3" y=".3" width="9.4" height="9.4" rx="2" fill="url(#osso)"/>' + p.map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r=".95" fill="#2a130d"/>'; }).join('') + '</svg>'; }
  function quadro() {
    var P = E.P, q = P && P.palp, f = P && P.f, s = '', h = ''; if (E.et !== 'jogo' || !q || f === 'rola' || f === 'anda' || f === 'palpite') { if (P && E.et === 'jogo' && P.ult.t === 'errou') s = 'errou'; } else s = 'palpite';
    if (s === 'palpite') {
      var i = P.ids.indexOf(q.u), or = P.ids.slice(i + 1).concat(P.ids.slice(0, i)); h = '<h2>' + esc(nome(q.u)) + ' desconfia de</h2><div class="tres">' + q.c.map(function (c) { return carta(P.v, c); }).join('') + '</div><div class="resp">' + or.map(function (u, k) { var st = k < q.nao.length ? 'nao' : u === q.quem ? (f === 'resposta' ? 'tem' : 'deu') : f === 'pergunta' && k === q.nao.length ? 'agora' : ''; return '<div class="' + st + '"><b>' + esc(nome(u)) + '</b><em>' + ({ nao: 'Não tem', tem: 'Escolhendo', deu: 'Mostrou', agora: 'Será?' }[st] || '') + '</em></div>'; }).join('') + '</div><p>' + esc(f === 'livre' ? (q.quem ? nome(q.quem) + ' mostrou uma carta em segredo.' : 'Ninguém tem nenhuma dessas cartas!') : f === 'resposta' ? nome(q.quem) + ' está escolhendo qual carta mostrar.' : 'Alguém tem uma dessas cartas?') + '</p>';
    } else if (s === 'errou') h = '<h2>' + esc(nome(P.ult.u)) + ' acusou e errou</h2><div class="tres">' + P.ult.c.map(function (c) { return carta(P.v, c); }).join('') + '</div><p>Não foi isso. ' + esc(nome(P.ult.u)) + ' sai da investigação, mas continua mostrando cartas.</p>';
    if (quadro.h !== h) { quadro.h = h; $('quadro').innerHTML = h; $('quadro').hidden = !h; }
  }
  function desenha() {
    var P = E.P, sl = E.et === 'sala', fim = E.et === 'fim', v = P ? P.v : E.v, k = CASOS[v], a = adm(); $('tela').className = v + ' ' + E.et; if (ultV !== v) { ultV = v; $('mapa').innerHTML = tabuleiro(v); R.cartas(false).forEach(function (c) { new Image().src = imagem(v, c); }); Object.keys(pinos).forEach(function (u) { pinos[u].remove(); delete pinos[u]; }); }
    if (P && P.n !== vistoN) {
      var u = P.ult, novo = vistoN > 0; vistoN = P.n; if (novo) { if (u.t === 'rolou') SOM.sfx('dado'); if (u.t === 'secreta') SOM.sfx('secreta'); if (u.t === 'palpite') SOM.sfx('palpite'); if (u.t === 'nao') SOM.sfx('nao'); if (u.t === 'mostrou') SOM.sfx('mostra'); if (u.t === 'ninguem') SOM.sfx('ninguem'); if (u.t === 'errou') SOM.sfx('errou'); if (fim) SOM.sfx('acertou'); }
      if (novo && u.t === 'andou' && u.cam.length) { arruma(); var h0 = u.cam[0]; poe(u.u, [h0[0] + .5, h0[1] + .5]); caminha(u.u, u.cam); } else { passeio++; arruma(); } if (u.t === 'rolou') { $('dados').innerHTML = P.dado.map(dado).join(''); $('dados').className = ''; void $('dados').offsetWidth; $('dados').className = 'gira'; }
    } else if (!P) arruma();
    quadro(); $('lado').hidden = sl || fim; $('entra').hidden = !sl; $('final').hidden = !fim; $('menu').hidden = E.et === 'jogo';
    if (E.et === 'jogo') {
      var z = R.da_vez(P); $('vez').innerHTML = 'Vez de<b>' + esc(nome(z)) + '</b>'; $('dados').hidden = !P.dado; if (P.dado && !$('dados').innerHTML) $('dados').innerHTML = P.dado.map(dado).join(''); $('msg').textContent = msgTV();
      $('gente').innerHTML = P.ids.map(function (u, i) { var j = acha(u); return '<li class="' + (i === P.vez ? 'vez' : '') + (P.fora[u] ? ' fora' : '') + (j && !j.on ? ' off' : '') + '">' + ponto(bon(u)) + '<span>' + esc(nome(u)) + '</span><em>' + (P.fora[u] ? 'fora' : P.maos[u].length) + '</em></li>'; }).join('');
    }
    if (sl) { var n = E.js.length; $('tit').textContent = k.titulo; $('hist').textContent = k.historia; $('txt').textContent = !n ? 'Aponte a câmera do celular para o código.' : n < R.MIN ? (R.MIN - n === 1 ? 'Falta 1 pessoa.' : 'Faltam ' + (R.MIN - n) + ' pessoas.') : a.nm + ' escolhe o caso e começa pelo celular.'; $('turma').innerHTML = E.js.map(function (j) { return '<div>' + peao(j.b) + '<span>' + esc(j.nm) + (j.w ? ' <small>' + j.w + (j.w > 1 ? ' casos' : ' caso') + '</small>' : '') + '</span></div>'; }).join(''); }
    if (fim) { var h = '<h1>' + esc(nome(P.fim.u)) + (P.fim.t === 'sobrou' ? ' venceu, só restou um detetive!' : ' resolveu o caso!') + '</h1><div class="tres">' + P.sol.map(function (c) { return carta(P.v, c); }).join('') + '</div><p>' + esc(a ? a.nm + ' escolhe no celular se tem outro caso.' : '') + '</p>'; if (desenha.f !== h) { desenha.f = h; $('final').innerHTML = h; } } else desenha.f = '';
    aviso();
  }
  function aviso() { var m = SOM.mudo(), l = $('liga'); if (l.hidden !== m) return; l.hidden = !m; if (m) l.focus(); else if (!$('menu').hidden) $('menu').focus(); }
  T = Rede.TV({ msg: msg, presenca: presenca, sala: function (c) {
    var v = null, s = Sessao.curto(c), u = new URL('celular.html?sala=' + c, location.href).href, q = qrcode(0, 'M'); q.addData(u); q.make(); $('qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); $('cod').textContent = $('cod2').textContent = s;
    try { v = JSON.parse(sessionStorage.getItem('sh_tv')); } catch (e) { } if (v && v.cod === c && Date.now() - v.em < 3 * 3600e3) { E = v; if (E.P) antes = E.P.n; E.js.forEach(function (j) { if (!j.bot) presenca(j.u, false); }); } desde = Date.now(); window.__joinURL = u; desenha();
  } });
  // a TV pode ter guardado uma página antiga: na sala de espera, confere a versão publicada e recarrega uma vez
  var VERSAO = '6'; function confere() { var x = new XMLHttpRequest(); x.open('GET', 'versao.txt?' + Date.now()); x.onload = function () { var n = x.responseText.trim(); if (x.status !== 200 || !/^\d+$/.test(n) || +n <= +VERSAO || E.et !== 'sala' || new URLSearchParams(location.search).get('v') === n) return; location.replace('?v=' + n); }; x.send(); } confere(); setInterval(function () { if (E.et === 'sala') confere(); }, 60000);
  window.__sa = { E: function () { return E; }, T: T, muda: mudou }; $('menu').onclick = menu; $('liga').onclick = function () { setTimeout(aviso, 300); }; $('menu').focus(); desenha();
  T.abre().catch(function (e) { $('txt').textContent = 'Não consegui abrir a sala. Confira a internet e recarregue a página.'; console.warn(e); });
})();
