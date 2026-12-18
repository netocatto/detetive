(function () {
  var R = REG, $ = function (i) { return document.getElementById(i); }, app = $('app'), par = new URLSearchParams(location.search), cod = String(par.get('sala') || '').toUpperCase(), v = null, troca = false, b, aba = 'jogo', html = {}, ant = {}, sel = [null, null, null], acusa = false, enviou = -1, aberta = -1, notas = { id: '', m: {}, q: {}, t: '' }, CS = 46;
  if (!/^S[A-Z0-9]{4}$/.test(cod)) { location.replace('../entrar/'); return; }
  function le(k) { try { return localStorage.getItem(k); } catch (e) { return null; } } function poe(k, x) { try { localStorage.setItem(k, x); } catch (e) { } }
  b = le('sa_b') || ELENCO[Math.floor(Math.random() * ELENCO.length)][0];
  var C = Rede.Celular({ view: chegou, rede: function (t) { if ($('rede')) $('rede').textContent = t; }, fora: function (t) { v = null; entrada(t); } });
  C.banco().then(function (db) { Sessao.segue(db, cod); }, function () { });
  function acorda() { try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(function () { }); } catch (e) { } } document.addEventListener('visibilitychange', function () { if (!document.hidden) acorda(); });
  function treme(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { } }
  function digitando() { return document.activeElement && document.activeElement.tagName === 'TEXTAREA'; }
  function chegou(x) {
    v = x; if (troca && v.e !== 'jogo') return; troca = false; b = v.b;
    if (v.id && notas.id !== v.id) { var g = null; try { g = JSON.parse(le('sa_notas')); } catch (e) { } notas = g && g.id === v.id ? g : { id: v.id, m: {}, q: {}, t: '' }; aba = 'jogo'; aberta = -1; }
    var ch = !!(v.tenho || v.minha && v.f === 'rola'), k = (v.id || '') + v.n; if (k !== ant.k) { sel = [null, null, null]; if (!v.minha || v.f === 'anda') acusa = false; if (ch) { treme(v.tenho ? [90, 60, 90] : [60, 60, 60]); if (!digitando()) aba = 'jogo'; } ant.k = k; enviou = -1; } if (v.e !== 'jogo' && v.e !== ant.e && !digitando()) aba = 'jogo'; ant.e = v.e;
    mostra();
  }
  function entrada(erro) {
    html = {}; app.innerHTML = '<div class="pg"><form id="f"><h1>Sem Álibi</h1><label for="nome">Seu nome</label><input id="nome" maxlength="14" autocomplete="off" value="' + esc(Sessao.nome()) + '"><label>Seu boneco</label><div class="bon">' + ELENCO.map(function (e) { return '<button type="button" data-b="' + e[0] + '" aria-label="' + e[1] + '" aria-pressed="' + (e[0] === b) + '">' + rosto(e[0]) + '</button>'; }).join('') + '</div><div id="pe"><p class="erro" id="er" role="status">' + esc(erro || '') + '</p><button class="vai">Entrar</button></div></form></div>';
    $('f').onclick = function (e) { var x = e.target.closest('[data-b]'); if (!x) return; b = x.dataset.b; [].forEach.call(document.querySelectorAll('[data-b]'), function (y) { y.setAttribute('aria-pressed', y === x); }); };
    $('f').onsubmit = function (e) {
      e.preventDefault(); var n = Sessao.limpaNome($('nome').value), bt = document.querySelector('.vai'); if (!n) { $('er').textContent = 'Digite seu nome.'; return $('nome').focus(); } Sessao.nome(n); poe('sa_b', b); bt.disabled = true; $('er').textContent = ''; acorda(); troca = false;
      C.entra(cod, b, n).then(function () { Sessao.lembra(cod); }, function (x) { if ($('er')) { $('er').textContent = x.message; bt.disabled = false; } });
    };
  }
  function bt(a, t, cls, mais) { return '<button class="' + (cls || 'leve') + '" data-a="' + a + '"' + (mais || '') + '>' + t + '</button>'; }
  function G(i) { return v.gente[i] ? v.gente[i][1] : '?'; }
  function sei(c) { if (v.mao.indexOf(c) >= 0) return { m: 1 }; var i, l = v.vistas; for (i = 0; i < l.length; i++) if (l[i][0] === c) return { de: l[i][1] }; return null; }
  function guarda() { poe('sa_notas', JSON.stringify(notas)); }
  function zona(id, h) { if (html[id] === h) return false; html[id] = h; var e = $(id); e.innerHTML = h; return true; }

  // ---------- abas
  function selo(c) { var s = sei(c), m = notas.m[c]; return s ? (s.m ? '<em class="sl ok">Sua</em>' : '<em class="sl ok">' + esc(G(s.de)) + '</em>') : m ? '<em class="sl ' + m + '">' + { x: 'Descartada', s: 'Provável', d: 'Dúvida' }[m] + '</em>' : ''; }
  function grade(t, tudo) { return '<div class="gr">' + R.cartas(v.curta).filter(function (c) { return R.tipo(c) === t; }).map(function (c) { return '<button class="' + (sei(c) || notas.m[c] === 'x' ? 'sab' : '') + '" data-s="' + c + '" aria-pressed="' + (sel[t] === c) + '">' + figura(v.v, c) + '<b>' + R.nome(v.v, c) + '</b>' + selo(c) + '</button>'; }).join('') + '</div>'; }
  function adm() { return !v.adm ? '' : '<div class="adm">' + (v.lento ? bt('porele', 'Jogar por ' + esc(v.lento)) : '') + bt('som', v.som ? 'Desligar a música' : 'Ligar a música') + (v.e === 'jogo' ? bt('para', 'Parar a partida') : bt('menu', 'Voltar ao menu na TV')) + '</div>'; }
  function opcoes() { return '<h2>Onde aconteceu?</h2><div class="op">' + Object.keys(CASOS).map(function (k) { return '<button data-a="v" data-x="' + k + '" aria-pressed="' + (v.v === k) + '">' + CASOS[k].nome + '</button>'; }).join('') + '</div><h2>Tamanho do caso</h2><div class="op"><button data-a="curta" data-x="" aria-pressed="' + !v.curta + '">Completo<small>10 suspeitos, 10 armas, 12 locais</small></button><button data-a="curta" data-x="1" aria-pressed="' + !!v.curta + '">Rápido<small>6 suspeitos, 6 armas, 12 locais</small></button></div>'; }
  function sala() {
    var f = v.e === 'fim', h = '<div class="eu">' + rosto(v.b) + '</div><h1>' + (f ? (v.eu ? 'Você resolveu o caso!' : esc(v.venc) + (v.sobrou ? ' venceu' : ' resolveu o caso')) : v.adm ? 'Você é o administrador' : 'Você entrou!') + '</h1>'; if (f) h += '<div class="tres">' + v.sol.map(function (c) { return '<div>' + figura(v.v, c) + '<b>' + R.nome(v.v, c) + '</b></div>'; }).join('') + '</div>';
    return h + (v.adm ? '<p>' + (v.on < 3 ? 'São pelo menos 3 pessoas. ' + (v.on === 2 ? 'Falta 1.' : 'Faltam 2.') : v.on + ' pessoas na sala.') + '</p>' + bt('comeca', f ? 'Jogar outro caso' : 'Começar', 'vai', v.on < 3 ? ' disabled' : '') + (f ? '' : opcoes()) + (f ? bt('v', 'Mudar o caso', 'leve', ' data-x="' + v.v + '"') : '') : '<p>' + esc(v.quem) + ' começa a partida.</p>') + bt('troca', 'Trocar nome ou boneco') + adm();
  }
  function mapa(dest) {
    var k = CASOS[v.v], P = { v: v.v, ids: Object.keys(v.pos), pos: v.pos }, eu = String(v.ix), a = R.alcance(P, eu, v.dado[0] + v.dado[1]), h = '', px = function (n) { return ((n + 1) * CS).toFixed(1) + 'px'; };
    Object.keys(a.cel).forEach(function (s) { var c = s.split(','); h += '<button class="cel" data-c="' + s + '" aria-label="Corredor" style="left:' + px(+c[0]) + ';top:' + px(+c[1]) + '"></button>'; });
    Object.keys(a.loc).forEach(function (i) { var l = k.loc[i]; h += '<button class="lo" data-l="' + i + '" aria-label="Entrar em ' + l[0] + '" style="left:' + px(l[3]) + ';top:' + px(l[4]) + ';width:' + l[5] * CS + 'px;height:' + l[6] * CS + 'px"><span>Entrar</span></button>'; });
    P.ids.forEach(function (u) { var q = lugar(P, u); h += '<span class="pn' + (u === eu ? ' eu1' : '') + '" style="left:' + px(q[0]) + ';top:' + px(q[1]) + '">' + rosto(v.gente[u][0]) + '</span>'; });
    var ls = Object.keys(a.loc); return '<div id="mz"><div style="width:' + (k.W + 2) * CS + 'px;height:' + (k.H + 2) * CS + 'px">' + tabuleiro(v.v) + h + '</div></div><p class="dc">' + (ls.length ? 'Toque em um local iluminado ou em uma casa verde. Arraste para ver mais.' : 'Nenhuma porta ao alcance. Toque em uma casa verde.') + '</p>' + (ls.length ? '<div class="pt">' + ls.map(function (i) { return '<button data-l="' + i + '">' + figura(v.v, 20 + +i) + k.loc[i][0] + '</button>'; }).join('') + '</div>' : '') + bt('fica', 'Ficar onde estou');
  }
  function centra() { var m = $('mz'), p; if (!m) return; p = lugar({ v: v.v, ids: Object.keys(v.pos), pos: v.pos }, String(v.ix)); m.scrollLeft = (p[0] + 1) * CS - m.clientWidth / 2; m.scrollTop = (p[1] + 1) * CS - m.clientHeight / 2; }
  function jogo() {
    if (v.e !== 'jogo') return sala(); if (!v.joga) return '<div class="eu">' + rosto(v.b) + '</div><h1>O caso já começou</h1><p>Você entra na próxima partida.</p>' + adm();
    var k = CASOS[v.v], oc = enviou === v.n ? ' disabled' : '', h = '', aq = v.pos[v.ix].l, s;
    if (v.tenho) return '<h1>Mostre uma carta para ' + esc(G(v.palp.u)) + '</h1><p>Só ' + esc(G(v.palp.u)) + ' vai ver. ' + (v.tenho.length > 1 ? 'Você escolhe qual.' : 'É a única que você tem.') + '</p><div class="gr gd">' + v.tenho.map(function (c) { return '<button data-m="' + c + '"' + oc + '>' + figura(v.v, c) + '<b>' + R.nome(v.v, c) + '</b>' + (v.ja.indexOf(c) >= 0 ? '<em class="sl ok">Já mostrou antes</em>' : '') + '</button>'; }).join('') + '</div>' + adm();
    if (v.minha && acusa) return '<h1>Acusação final</h1><p>Se errar, você sai da investigação e só mostra cartas.</p><h2>Quem foi?</h2>' + grade(0) + '<h2>Com qual arma?</h2>' + grade(1) + '<h2>Onde?</h2>' + grade(2) + '<div class="fx">' + bt('acusar', 'Acusar', 'vai per', sel[0] === null || sel[1] === null || sel[2] === null || oc ? ' disabled' : '') + bt('desiste', 'Desistir da acusação') + '</div>';
    if (v.minha && v.f === 'rola') { s = aq === undefined ? -1 : R.passagem(v.v, aq); return '<div class="eu">' + rosto(v.b) + '</div><h1>Sua vez!</h1><p>' + (aq === undefined ? 'Você está no corredor.' : 'Você está em: ' + k.loc[aq][0] + '.') + '</p>' + bt('rola', 'Rolar os dados', 'vai', oc) + (s >= 0 ? bt('secreta', 'Passagem secreta para ' + k.loc[s][0], 'leve pas', oc) : '') + bt('abreac', 'Fazer a acusação final') + adm(); }
    if (v.minha && v.f === 'anda') return '<h1>Você tirou ' + (v.dado[0] + v.dado[1]) + '</h1>' + mapa() + adm();
    if (v.minha && v.f === 'palpite') return '<h1>Seu palpite em ' + k.loc[aq][0] + '</h1><h2>Quem foi?</h2>' + grade(0) + '<h2>Com qual arma?</h2>' + grade(1) + '<div class="fx">' + bt('palpite', 'Dar o palpite', 'vai', sel[0] === null || sel[1] === null || oc ? ' disabled' : '') + bt('termina', 'Passar sem palpite', 'leve', oc) + '</div>';
    if (v.minha && v.f === 'livre') { var q = v.palp; return (q && q.carta !== undefined ? '<h1>' + esc(G(q.quem)) + ' mostrou para você</h1><div class="gr gd um"><div>' + figura(v.v, q.carta) + '<b>' + R.nome(v.v, q.carta) + '</b></div></div><p>Já está nas suas anotações.</p>' : q ? '<h1>Ninguém tem essas cartas!</h1><p>Só você sabe se alguma delas é sua.</p>' : '<h1>Fim da sua jogada</h1>') + bt('termina', 'Passar a vez', 'vai', oc) + bt('abreac', 'Fazer a acusação final') + adm(); }
    return '<div class="eu">' + rosto(v.b) + '</div><h1>' + (v.minha ? 'Olhe para a TV' : 'Vez de ' + esc(v.vez)) + '</h1><p>' + esc(v.msg) + '</p>' + (v.fora ? '<p><b>Você errou a acusação.</b> Continue por perto para mostrar cartas.</p>' : '') + (v.palp && v.f !== 'livre' ? '<div class="tres">' + v.palp.c.map(function (c) { return '<div>' + figura(v.v, c) + '<b>' + R.nome(v.v, c) + '</b></div>'; }).join('') + '</div>' : '') + adm();
  }
  function cartas() { var de = v.vistas; return '<h1>Suas cartas</h1><div class="gr">' + v.mao.map(function (c) { return '<div>' + figura(v.v, c) + '<b>' + R.nome(v.v, c) + '</b></div>'; }).join('') + '</div>' + (de.length ? '<h1 class="t2a">Já mostraram para você</h1><div class="gr">' + de.map(function (x) { return '<div>' + figura(v.v, x[0]) + '<b>' + R.nome(v.v, x[0]) + '</b><em class="sl ok">' + esc(G(x[1])) + '</em></div>'; }).join('') + '</div>' : '<p>As cartas que mostrarem para você também aparecem aqui.</p>'); }
  function caderno() {
    return '<h1>Anotações</h1><p>Suas cartas e as que te mostraram já vêm marcadas. Toque em uma linha para anotar.</p>' + ['Suspeitos', 'Armas', 'Locais'].map(function (tt, t) {
      var l = R.cartas(v.curta).filter(function (c) { return R.tipo(c) === t; }), r = l.filter(function (c) { return !sei(c) && notas.m[c] !== 'x'; }).length;
      return '<h2>' + tt + ' <small>' + (r === 1 ? 'resta 1' : 'restam ' + r) + '</small></h2><div class="cad">' + l.map(function (c) {
        var s = sei(c), q = notas.q[c] || [], ab = aberta === c && !s; return '<div class="ln' + (s ? ' ok' : notas.m[c] ? ' ' + notas.m[c] : '') + '"><button data-o="' + c + '"' + (s ? ' disabled' : ' aria-expanded="' + ab + '"') + '>' + figura(v.v, c) + '<b>' + R.nome(v.v, c) + '</b>' + (s || !q.length ? '' : '<span class="qs">' + q.map(function (i) { return v.gente[i] ? rosto(v.gente[i][0]) : ''; }).join('') + '?</span>') + selo(c) + '</button>' +
          (ab ? '<div class="ed"><div class="op3">' + [['x', 'Descartar'], ['s', 'Provável'], ['d', 'Dúvida']].map(function (m) { return '<button data-k="' + m[0] + '" aria-pressed="' + (notas.m[c] === m[0]) + '">' + m[1] + '</button>'; }).join('') + '</div><p>Acho que está com:</p><div class="qm">' + v.gente.map(function (g, i) { return i === v.ix ? '' : '<button data-q="' + i + '" aria-pressed="' + (q.indexOf(i) >= 0) + '">' + rosto(g[0]) + '<span>' + esc(g[1]) + '</span></button>'; }).join('') + '</div></div>' : '') + '</div>';
      }).join('') + '</div>';
    }).join('') + '<h2>Observações</h2><textarea id="obs" rows="6" maxlength="1500" placeholder="Escreva suas deduções"></textarea>';
  }
  function palpites() { return '<h1>Palpites</h1>' + (v.log.length ? v.log.slice().reverse().map(function (l) { return '<div class="pl"><b>' + rosto(v.gente[l[0]][0]) + esc(G(l[0])) + '</b><p>' + l[1].map(function (c) { return R.nome(v.v, c); }).join(', ') + '</p><p class="r">' + (l[2].length ? 'Não ' + (l[2].length > 1 ? 'têm' : 'tem') + ': ' + l[2].map(function (i) { return esc(G(i)); }).join(', ') + '. ' : '') + (l[3] < 0 ? '<strong>Ninguém mostrou.</strong>' : '<strong>' + esc(G(l[3])) + ' mostrou.</strong>') + '</p></div>'; }).join('') : '<p>Ainda não teve nenhum palpite.</p>'); }
  var IC = { jogo: '<path d="M12 3 21 12 12 21 3 12Z"/><circle cx="12" cy="12" r="1.500"/>', cartas: '<rect x="8" y="4" width="11" height="15" rx="2"/><path d="M5 7v12a2 2 0 0 0 2 2h8"/>', notas: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>', palpites: '<path d="M4 5h16v11H11l-5 4v-4H4z"/>' };
  function mostra() {
    if (!$('corpo')) { html = {}; app.innerHTML = '<p id="rede" role="status"></p><div class="pg" id="corpo"></div><nav id="nav"></nav>'; }
    var jg = v.joga && v.e !== 'sala', t = jg ? aba : 'jogo', y = scrollY, mz = $('mz'), sx = mz && mz.scrollLeft, sy = mz && mz.scrollTop, foco = digitando(), chave = t + (t === 'jogo' ? v.e + v.n + acusa : ''), ch = v.tenho || v.minha && v.e === 'jogo' && v.f !== 'pergunta' && v.f !== 'resposta';
    if (zona('corpo', t === 'jogo' ? jogo() : t === 'cartas' ? cartas() : t === 'notas' ? caderno() : palpites())) {
      if ($('mz')) { if (mz && chave === ant.ch) { $('mz').scrollLeft = sx; $('mz').scrollTop = sy; } else centra(); } if ($('obs')) { $('obs').value = notas.t; if (foco) $('obs').focus(); } scrollTo(0, chave === ant.ch ? y : 0); } ant.ch = chave;
    zona('nav', jg ? [['jogo', 'Jogo'], ['cartas', 'Cartas'], ['notas', 'Anotações'], ['palpites', 'Palpites']].map(function (x) { return '<button data-t="' + x[0] + '" aria-pressed="' + (t === x[0]) + '" class="' + (x[0] === 'jogo' && ch && t !== 'jogo' ? 'cham' : '') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + IC[x[0]] + '</svg>' + (x[0] === 'jogo' && ch && t !== 'jogo' ? (v.tenho ? 'Responder' : 'Sua vez') : x[1]) + '</button>'; }).join('') : ''); $('nav').hidden = !jg;
  }
  function pede(o) { o.n = v.n; enviou = v.n; var n = v.n; C.pede(o); setTimeout(function () { if (enviou === n && v && v.n === n) { enviou = -1; mostra(); } }, 4000); mostra(); }
  app.addEventListener('input', function (e) { if (e.target.id === 'obs') { notas.t = e.target.value; guarda(); } });
  app.addEventListener('click', function (e) {
    var x = e.target.closest('button'), d, c; if (!x || x.disabled || !v || $('f')) return; d = x.dataset;
    if (d.t) { aba = d.t; return mostra(); } if (d.s) { c = +d.s; sel[R.tipo(c)] = c; return mostra(); } if (d.m) return pede({ a: 'mostra', c: +d.m }); if (d.l) return enviou === v.n ? 0 : pede({ a: 'anda', d: { l: +d.l } }); if (d.c) return enviou === v.n ? 0 : pede({ a: 'anda', d: { c: d.c.split(',').map(Number) } });
    if (d.o) { aberta = aberta === +d.o ? -1 : +d.o; return mostra(); } if (d.k) { if (notas.m[aberta] === d.k) delete notas.m[aberta]; else notas.m[aberta] = d.k; guarda(); return mostra(); } if (d.q) { var q = notas.q[aberta] || [], i = q.indexOf(+d.q); if (i < 0) q.push(+d.q); else q.splice(i, 1); notas.q[aberta] = q; guarda(); return mostra(); }
    c = d.a; if (!c) return; if (c === 'troca') { troca = true; return entrada(); } if (c === 'abreac' || c === 'desiste') { acusa = c === 'abreac'; sel = [null, null, null]; return mostra(); } if (c === 'para' && !confirm('Parar esta partida?')) return;
    if (c === 'acusar') { if (confirm('Acusar ' + sel.map(function (z) { return R.nome(v.v, z); }).join(', ') + '? Se errar, você sai da investigação.')) { acusa = false; pede({ a: 'acusa', c: sel.slice() }); } return; } if (c === 'palpite') return pede({ a: 'palpite', c: sel.slice(0, 2) }); if (c === 'fica') return pede({ a: 'anda' }); if (c === 'rola' || c === 'secreta' || c === 'termina') return pede({ a: c });
    C.pede({ a: c, v: d.x, n: v.n });
  });
  entrada(); if (Sessao.conhece(cod)) document.querySelector('.vai').click();
})();
