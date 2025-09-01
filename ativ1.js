//Escreva um programa para criar uma Collection Array de Objetos do tipo string
//O programa deverá solir ao usuário, que ele digite via teclado 5 cores
//deverá adicioná-las individualmente no Array. Em seguida, faça o que se pede:
//Mostre na tela todas as cores adicionadas. 
//Mostre na tela todas as cores adicionadas, ordenadas em ordem crescente.

const leia = require ('readline-sync')

let cores = new Array()

for (let i=0; i<5; i++){
    let cor = leia.question("Digite uma cor: ");
cores.push(cor);
}
console.log("Cores adicionadas: " + cores);
cores.sort();
console.log("Cores em ordem crescente: " + cores);
