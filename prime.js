//Tipos de dados
let string = "Olá, mundo!"
console.log(string);

let nome = "Adryan"
console.log("Ola," + nome + "!");

let idade = 20; //Number/inteiro
console.log("Sua idade é: " + idade);

//Null e undefined 

let quantidade = null
console.log(quantidade * 3)
//Null é vazio, sem valor.

let endereço;
console.log(endereço + " Endereço")
//undefined é indefinido. Não sabemos o valor, o que é diferente de não ter valor.

console.log(endereço * 2)//NaN = Not a Number.
 
let numero;

if (numero) {
    console.log(numero * 2)
} else {
    console.log("Indefinido.")
}

//Usando condicional para testar se é indefinido ou não.
//Null e Undefined são tratados como false(em contexto booleano), quando o numero é colocado na variavel ela passa a ser true.

let valor = "23"
console.log(valor * 3)
//Mesmo sendo String se for apenas numeros o js converte o tipo e realiza a operação. Se fosse uma String com letras retornaria NaN.
//Numeros e Strings são tratados como True.
//0 e string vazia são tratados como false.

console.log("5" + 1)//Nesse caso apenas há a concatenação
console.log("5" * 3)
console.log("5" / 2)
console.log("5" - 1)//Nesse e nos anteriores há uma transformação de tipos pelo js

let number = 6

let numberString = String(number)//Conversão(Coerção) para Strings.
let notString = Number(numberString)//Para numero.

let segundoNumero = (10).toString()//Outra maneira de coerção para String.

console.log(typeof notString)//Mostra o tipo

//Declarar Variaveis.
//Let, const e var.
let muda = 12 //Para valores que podem ser atualizados.
const cpf = 12345 //Valor fixo, uma constante.
var global = "Adryan"//Tem escopo global.

//Outros operadores

let count = 0;
count++;//Incrementação. Soma.
console.log(count)

let dec = 3;
dec--;//Decrementação. Subtração.
console.log(dec)
//Também há os de comparação: >= maior ou igual <= menor ou igual(Assim como > maior e < menor que).

//Operador ternario
console.log("1" == 1)//Compara valor
console.log("1" === 1)//Compara valor e tipo

console.log("É igual? ", "1" === 1 ? "Igual":"Diferente")//Funciona como uma condicional

//Switch

switch (idade){
    case 12:
        console.log("Você tem " + idade + " anos");
        break;
    case 34:
        console.log("Você tem " + idade + " anos");
        break;
    case 20:
        console.log("Você tem " + idade + " anos");
        break;
    default:
        console.log("Idade não especificada!");
        break;
}//Condições sucessivas com switch case

//Estruturas de repetição.

for(i = 0;i <= 5;i++ ){
    console.log(i)
}

i = 0;
while(i < 3){
    console.log("Adryan")
    i++
}

//Funções
let idades = [12,15,28,45,18]//Array
//Testa se é maior ou menor de idade.
function Maioridade(idade1){
    return idade1 >= 18
}

for(i=0;i < idades.length;i++){
    let idade = idades[i]
    if(Maioridade(idade)){
        console.log(idade + " é maior!")
    }else{
        console.log(idade + " é menor!")
    }
}