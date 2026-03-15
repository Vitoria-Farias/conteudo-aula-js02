// L01D- Combustível viagem

let tempo = prompt("Digite o tempo gasto na viagem (em horas):");
let velocidade = prompt("Digite a velocidade média da viagem (km/h):");

let distancia = tempo * velocidade;
let litros_usados = distancia /12;

alert("Velocidade média: " + velocidade + " km/h");
alert("Tempo gasto: " + tempo + " horas");
alert("Distância percorrida: " + distancia + " km");
alert("Litros de combustível usados: " + litros_usados + " litros");
