/*
Fazer o botão de contar funcionar, ou seja, quando
o usuário clicar no botão, o programa deve ler os valores
dos campos de entrada e exibir a contagem na tela. A contagem deve
começar no valor do campo "Inicio", terminar no valor do campo "Fim" e
incrementar pelo valor do campo "Passo". Se o valor do campo "Passo" for negativo,
a contagem deve ser decrescente.
*/

function Calcular() {
var inicio = Number(document.getElementById("Ini").value);
var fim = Number(document.getElementById("Fim").value);
var passo = Number(document.getElementById("Passo").value);
var cont = document.getElementById("cont");
var res = "";
cont.innerHTML = "Contando: <br>";

if (inicio == "" || fim == "" || passo == "") {
    cont.innerHTML = "Por favor, preencha todos os campos corretamente!";
    return;
} else if (inicio >= fim) {
    for (var i = inicio; i >= fim; i -= passo) {
        res += i + " \u{1F986} "; // Adiciona o emoji de mão apontando para a direita
    }
} else if (fim  < passo) {
    cont.innerHTML = "Passo invalido! Passo não poder ser maior que valor do fim";
    return;
}else if (passo <= 0){
    cont.innerHTML = "Passo invalido! Passo não poder ser igual e nem menor que 0";
    return;
} else if(passo > 0){
   for (var i = inicio; i <= fim; i += passo) {
    res += i + " \u{1F986} "; // Adiciona o emoji de mão apontando para a direita
   }
}
    cont.innerHTML += res;
}
    


/*
Aprender a colocar emojis no JavaScript, para isso, você pode usar o código
do emoji desejado e colocar dentro de uma string. Por exemplo, para colocar
o emoji de foguete, você pode usar o código "\u{1F680}" dentro de uma string.
*/
