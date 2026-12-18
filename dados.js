// Sherlock: as duas versões do caso. Cartas: suspeitos 0 a 9, armas 10 a 19, locais 20 a 31
// Local: [nome, '', '', x, y, largura, altura, portas]. Porta = casa do corredor encostada no local. As imagens de img/ seguem estas medidas
(function (G) {
  var ARMAS = ['Revólver', 'Castiçal', 'Chave inglesa', 'Punhal', 'Corda', 'Veneno', 'Machadinha', 'Navalha', 'Atiçador de lareira', 'Bengala'].map(function (n) { return [n]; });
  function l(n, x, y, w, h, p) { return [n, '', '', x, y, w, h, p]; } function s(t) { return t.split(', ').map(function (n) { return [n]; }); }
  G.CASOS = {
    hotel: {
      nome: 'Hotel na serra', titulo: 'O hóspede da suíte 13', historia: 'A tempestade fechou a estrada, e o hóspede mais rico do hotel amanheceu sem vida. Quem fez isso ainda está aqui dentro.', W: 28, H: 18,
      sus: s('Gerente Aurélio, Baronesa Cecília, Governanta Noêmia, Sommelier Pierre, Escritora Matilde, Porteiro Jerônimo, Relojoeiro Anselmo, Padre Tobias, Violinista Lia, Barão Leopoldo'), arm: ARMAS,
      loc: [l('Biblioteca', 0, 0, 7, 5, [[5, 5], [7, 3]]), l('Sala de música', 9, 0, 5, 5, [[11, 5]]), l('Adega', 14, 0, 5, 5, [[16, 5], [19, 3]]), l('Observatório', 21, 0, 7, 5, [[23, 5]]), l('Casa de banhos', 0, 7, 6, 4, [[6, 9], [3, 11]]), l('Recepção', 8, 7, 7, 4, [[10, 6], [7, 9], [12, 11]]), l('Estufa', 16, 7, 6, 4, [[15, 9], [19, 11]]), l('Rouparia', 23, 7, 5, 4, [[22, 9], [25, 6]]), l('Sala de jogos', 0, 13, 8, 5, [[4, 12], [8, 15]]), l('Suíte 13', 9, 13, 5, 5, [[12, 12]]), l('Capela', 14, 13, 7, 5, [[17, 12], [21, 15]]), l('Cocheira', 22, 13, 6, 5, [[25, 12]])],
      seg: [[0, 11], [3, 8], [2, 9]], fora: function (x, y) { return y < 2 && (x === 7 || x === 8 || x === 19 || x === 20) || y > 15 && (x === 8 || x === 21); },
      ini: [[8, 2], [21, 13], [20, 2], [8, 13], [0, 5], [27, 12], [27, 5], [0, 12], [15, 11], [15, 6]]
    },
    navio: {
      nome: 'Navio', titulo: 'A última noite a bordo', historia: 'O dono do transatlântico foi encontrado sem vida na última noite da travessia. Ninguém desembarca até o caso ser resolvido.', W: 28, H: 18,
      sus: s('Capitão Valdir, Condessa Olímpia, Doutora Helena, Maestro Ludovico, Crupiê Samira, Mágico Zoltan, Magnata Getúlio, Cantora Dalva, Chef Baltazar, Telegrafista Inácio'), arm: ARMAS,
      loc: [l('Teatro', 2, 0, 7, 5, [[6, 5]]), l('Restaurante', 9, 0, 7, 5, [[10, 5], [14, 5]]), l('Sala de rádio', 16, 0, 4, 5, [[17, 5]]), l('Enfermaria', 20, 0, 5, 5, [[22, 5]]), l('Casa de máquinas', 0, 7, 6, 4, [[4, 6], [6, 9]]), l('Cassino', 8, 7, 6, 4, [[10, 6], [14, 8], [11, 11]]), l('Piscina', 16, 7, 5, 4, [[15, 9], [18, 11]]), l('Ponte de comando', 23, 7, 5, 4, [[22, 8], [24, 11]]), l('Porão de carga', 2, 13, 6, 5, [[5, 12]]), l('Barbearia', 8, 13, 5, 5, [[10, 12]]), l('Convés dos botes', 13, 13, 7, 5, [[14, 12], [18, 12]]), l('Suíte real', 20, 13, 5, 5, [[22, 12]])],
      seg: [[0, 11], [3, 8], [4, 7]], fora: function (x, y) { return (y < 5 || y > 12) && (x < 2 || x > 24) || (y === 5 || y === 6 || y === 11 || y === 12) && (x < 1 || x > 26); },
      ini: [[1, 5], [26, 12], [26, 5], [1, 12], [7, 7], [21, 10], [15, 7], [14, 10], [22, 7], [7, 10]]
    }
  };
  // cores dos peões, na ordem de img/peoes.webp
  G.CORES = [['c0', 'Vermelho', '#b3202c'], ['c1', 'Azul', '#2c62b8'], ['c2', 'Verde', '#2a8f52'], ['c3', 'Dourado', '#d9aa30'], ['c4', 'Roxo', '#7440a8'], ['c5', 'Branco', '#e4dfd2'], ['c6', 'Preto', '#3a3a42'], ['c7', 'Laranja', '#d66a22'], ['c8', 'Turquesa', '#22a0a8'], ['c9', 'Rosa', '#c4578c']];
})(typeof window === 'undefined' ? globalThis : window);
