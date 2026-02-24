//Projeto: Calculadora(JavaScript)
//Arquivo:main.js
//Objetivo:praticar funções e execução com Node.js (sem loops complexos)

//1) Crie as funções basicas:
function somar(a,b) {
return a + b;  
}

function subtrair(a,b) {
return a - b;
}

function multiplica(a,b){
return a * b;
}

function dividir(a, b) {
 //Obeservação: evite b = 0 para não dividir por zero
 return a/b;
}




//2)defina dois valores para testar
let x= 7.5;
let y = 8.3;

//3)mostre os resultados no conselo:
console.log("==CALCULADORA BASICA===");
console.log("Valores:", x,"e", y);

console.log("Soma:", somar(x,y));
console.log("Subtração:", subtrair(x,y));
console.log("Multiolicação", multiplica(x,y));
console.log("divisão:", dividir(x,y));
