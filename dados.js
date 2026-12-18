// Sem Álibi: as duas versões do caso. Cartas: suspeitos 0 a 9, armas 10 a 19, locais 20 a 31
// Local: [nome, ícone, cor do piso, x, y, largura, altura, portas]. Porta = casa do corredor encostada no local
(function (G) {
  G.CASOS = {
    navio: {
      nome: 'Navio', titulo: 'Crime em alto-mar', historia: 'O dono do navio foi encontrado sem vida na última noite do cruzeiro. Ninguém desembarca até o caso ser resolvido.', W: 26, H: 18,
      sus: [['Capitão Valdir', 'p:2 c:g h:curto o:quepe,barba r:0'], ['Condessa Olímpia', 'p:0 c:b h:coque o:brinco,colar r:1'], ['Chef Baltazar', 'p:3 c:p h:curto o:chef,bigode r:2'], ['Doutora Helena', 'p:1 c:r h:chanel o:oculos,jaleco r:3'], ['Maestro Ludovico', 'p:0 c:b h:juba o:gravata r:4'], ['Crupiê Samira', 'p:2 c:p h:longo o:viseira,gravata r:5'], ['DJ Faísca', 'p:1 c:z h:moicano o:fone,escuros r:6'], ['Mágico Zoltan', 'p:0 c:p h:curto o:cartola,cavanhaque r:7'], ['Mergulhadora Lia', 'p:3 c:m h:rabo o:mascara r:8'], ['Magnata Getúlio', 'p:1 c:g h:careca o:monoculo,bigode r:9']],
      arm: [['Âncora', 'anchor'], ['Extintor', 'fire-extinguisher'], ['Lagosta congelada', 'lobster'], ['Champanhe envenenado', 'bottle-with-popping-cork'], ['Tridente', 'trident-emblem'], ['Vara de pesca', 'fishing-pole'], ['Machado', 'axe'], ['Frigideira', 'cooking'], ['Trompete', 'trumpet'], ['Corrente', 'chains']],
      loc: [['Teatro', 'performing-arts', '#e9c3d8', 2, 0, 6, 4, [[5, 4]]], ['Restaurante', 'fork-and-knife-with-plate', '#f6dcae', 8, 0, 6, 4, [[9, 4], [12, 4]]], ['Cozinha', 'pot-of-food', '#cfe8d2', 14, 0, 6, 4, [[16, 4]]], ['Enfermaria', 'stethoscope', '#d3e6f5', 20, 0, 4, 4, [[21, 4]]],
        ['Casa de máquinas', 'gear', '#cfd3dc', 0, 6, 5, 6, [[5, 8], [3, 5]]], ['Cassino', 'slot-machine', '#f0b9b4', 7, 6, 5, 6, [[9, 5], [12, 9]]], ['Piscina', 'ring-buoy', '#a9dcf0', 14, 6, 5, 6, [[13, 7], [16, 12]]], ['Ponte de comando', 'compass', '#d8cdf2', 21, 6, 5, 6, [[20, 9], [22, 12]]],
        ['Porão de carga', 'package', '#dcc6a6', 2, 14, 6, 4, [[4, 13]]], ['Boate', 'mirror-ball', '#c9bdf0', 8, 14, 6, 4, [[11, 13]]], ['Spa', 'lotion-bottle', '#c6ebe2', 14, 14, 6, 4, [[15, 13], [18, 13]]], ['Suíte real', 'bed', '#f4cdd2', 20, 14, 4, 4, [[22, 13]]]],
      seg: [[0, 11], [3, 8], [4, 7]], fora: function (x, y) { return (y < 4 || y > 13) ? x < 2 || x > 23 : (y < 6 || y > 11) && (x < 1 || x > 24); },
      ini: [[1, 4], [24, 13], [24, 4], [1, 13], [6, 7], [19, 10], [12, 11], [13, 6], [19, 6], [6, 11]]
    },
    hotel: {
      nome: 'Hotel na serra', titulo: 'Mistério no hotel', historia: 'A neve fechou a estrada, e o hóspede mais rico do hotel amanheceu sem vida. O culpado ainda está aqui dentro.', W: 26, H: 18,
      sus: [['Gerente Aurélio', 'p:1 c:p h:topete o:bigode,gravata r:4'], ['Baronesa Cecília', 'p:0 c:g h:coque o:oculos,colar r:7'], ['Camareira Noêmia', 'p:2 c:m h:chanel o:tiara r:8'], ['Esquiador Bruno', 'p:3 c:l h:curto o:gorro,testa r:0'], ['Escritora Matilde', 'p:0 c:r h:longo o:boina,oculos r:3'], ['Sommelier Pierre', 'p:0 c:p h:curto o:cavanhaque,gravata r:5'], ['Cantora Dalva', 'p:2 c:r h:juba o:brinco,batom r:1'], ['Porteiro Jerônimo', 'p:1 c:b h:curto o:boné,bigodao r:9'], ['Influenciadora Vivi', 'p:1 c:z h:rabo o:escuros,batom r:6'], ['Relojoeiro Anselmo', 'p:0 c:b h:careca o:monoculo,barba r:2']],
      arm: [['Guarda-chuva', 'closed-umbrella'], ['Esqui', 'skis'], ['Troféu', 'trophy'], ['Chaleira', 'teapot'], ['Ânfora', 'amphora'], ['Tesoura de jardim', 'scissors'], ['Guitarra', 'guitar'], ['Estátua', 'moai'], ['Chocolate envenenado', 'chocolate-bar'], ['Bola de boliche', 'bowling']],
      loc: [['Biblioteca', 'books', '#e3c9a8', 0, 0, 6, 5, [[4, 5], [6, 3]]], ['Sala de chá', 'teacup-without-handle', '#d5ebcf', 8, 0, 5, 4, [[10, 4]]], ['Adega', 'wine-glass', '#e6bccb', 13, 0, 5, 5, [[15, 5], [18, 3]]], ['Mirante', 'telescope', '#bfdcf3', 20, 0, 6, 5, [[22, 5]]],
        ['Sauna', 'hot-springs', '#f2cfae', 0, 7, 5, 4, [[5, 9], [2, 11]]], ['Recepção', 'bellhop-bell', '#f3dd9c', 7, 7, 6, 4, [[9, 6], [13, 8], [10, 11]]], ['Jardim de inverno', 'potted-plant', '#bfe5c0', 15, 7, 5, 4, [[14, 9], [17, 11]]], ['Lavanderia', 'basket', '#cfe0ee', 22, 7, 4, 4, [[21, 9], [23, 6]]],
        ['Salão de jogos', 'pool-8-ball', '#b9ddb5', 0, 13, 7, 5, [[3, 12], [7, 14]]], ['Suíte 13', 'old-key', '#f1c6cf', 9, 13, 4, 5, [[11, 12]]], ['Pista de gelo', 'ice-skate', '#cdeef6', 13, 13, 6, 5, [[15, 12], [19, 14]]], ['Garagem', 'automobile', '#d3d4db', 21, 13, 5, 5, [[23, 12]]]],
      seg: [[0, 11], [3, 8], [2, 9]], fora: function (x, y) { return y < 2 && (x === 6 || x === 7 || x === 18 || x === 19) || y > 15 && (x === 7 || x === 8 || x === 19 || x === 20); },
      ini: [[6, 2], [20, 15], [19, 2], [7, 15], [0, 5], [25, 12], [25, 5], [0, 12], [13, 11], [14, 6]]
    }
  };
})(typeof window === 'undefined' ? globalThis : window);
