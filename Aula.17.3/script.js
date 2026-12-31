function Gerar () {
    var Num  = document.getElementById('Num');
    var Tab = document.getElementById('tabuada');

    if(Num.value >= 1000000000 || Num.value <= -1000000000){
        alert('Digite um numero maior que 1 Brilhão negativo ou menor que 1 Bilhão');
    }else if(Num.value == ''){
        alert('Digite um número para gerar a tabuada');
    }else {
        var n = Number(Num.value)
        Tab.innerHTML = '';

        for (var i = 1; i <= 10; i++) {
        var item = document.createElement('option');
        item.text = `${n} X ${i} = ${n*i}`;
        Tab.appendChild(item); 
        }
    }
}