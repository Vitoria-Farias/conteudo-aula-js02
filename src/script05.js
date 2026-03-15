// L01E- Prestação

let valor = prompt("Digite o valor da prestação:");
let taxa = prompt("Digite a taxa de atraso (%)");
let tempo = prompt("Digite o tempo de atraso:");

let prestacao = valor + (valor * taxa / 100) * tempo;

alert("Valor da prestação em atraso: " + prestacao);
