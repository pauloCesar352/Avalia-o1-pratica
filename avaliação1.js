//1. Cálculo de desconto progressivo
/*let valorCompra =2000
if (valorCompra>=1000){
let porcentegem=valorCompra *0.2
let desconto = valorCompra - porcentegem
console.log (`Valor final: R$ ${desconto}`);

 }else if (valorCompra >=500 && valorCompra<1000){
    let porcentegem = valorCompra *0.1
    let desconto = valorCompra- porcentegem
    console.log (`Valor final: R$ ${desconto}`)
 } else if (valorCompra <500){
    let desconto = valorCompra
    console.log (`Valor final: R$ ${desconto}`)
 }*/

//2. Sistema de Pontos de Fidelidade

/*let categoria = "Ouro"
switch (categoria) {
    case "Ouro":
        console.log ("Ouro ganha 20 pontos");
        break;
    case "Prata":
        console.log ("Prata ganha 15 pontos");
        break;
    case "Bronze":
        console.log ("Bronze ganha 10 pontos");
        break;
    default: 
    console.log ("Categoria invalida")            
} */

// 3. Sequência de Fibonacci
/*let limete = 10
let anterior = 0
let atual =1
for (let i=2; i<limete; i++ ){
    let sequencia = anterior+atual
    console.log (sequencia)
    anterior = atual
    atual = sequencia
}*/

//4. Simulador de Bateria
/*let nivelBateria = 100
while (nivelBateria>=0){
console.log (`Nivel atual de bateria ${nivelBateria}`)
nivelBateria -=10
}
console.log ("Bateria esgotada.")*/

//5. Função para Calcular Dias de Vida
/*function calcularDiasDeVida (idadeEmAnos){
    return idadeEmAnos * 365
}
console.log (`Uma pessoa de 25 anos viveu aproximadamente ${calcularDiasDeVida(25)} dias`)
*/

//6. Verificador de Aprovação Escolar
/*let nota1 = 10
let nota2 = 5.5
let nota3 = 7.2
let nota4 = 6.9
let média = (nota1+nota2+nota3+nota4)/4
let frequencia = 85
if (média >=6 && frequencia>=75){
    console.log ("Aprovado")
     }else {
        console.log ("Reprovado")
     }*/

//7. Menor Número da Lista 
const listaDeNumero = [10,5,25,72,49,84,2]
let menor= listaDeNumero[0]
for (let lista of listaDeNumero) {
if (lista < menor){
menor = lista;
}
}
console.log (menor)
