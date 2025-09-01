const leia = require('readline-sync')

//Escreva um programa para criar uma Collection Array do tipo number
//com 10 valores inteiros
//deverá solicitar ao usuário, que ele digite via teclado 1 número inteiro e caso ele seja encontrado no Array
//exiba na tela a posição deste número na Collection
// Caso o número não seja encontrado
//o programa deverá exibir na tela a mensagem: O número NN não foi encontrado!

let numeros = new Array(10)

for (let i=0; i<10; i++){
    let num =parseInt(leia.question("Digite um número: "));
    numeros[i] = num;
}
console.log("Números adicionados: " + numeros);
let n = parseInt(leia.question("Digite um número para buscar: "));
let pos = numeros.indexOf(n);
if (pos == -1){
    console.log("O número " + n + " não foi encontrado!");
}
else {
    console.log("O número " + n + " foi encontrado na posição " + pos); 
}
