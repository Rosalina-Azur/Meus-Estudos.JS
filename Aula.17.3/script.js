function Gerar () {
    var Num  = document.getElementById('Num').value;
    var Tab = document.getElementById('tabuada');
    Tab.innerHTML = ''; // Limpa o conteúdo anterior

    for (var i =1 ; i <= 10; i++){
        var Resultado = Num * i;
        var option = document.createElement('option');
        option.text = Num + ' x ' + i + ' = ' + Resultado;
        Tab.add(option);
    }
}               