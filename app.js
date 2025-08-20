alert('Boas vindas ao jogo do número secreto!');
//deixando o jogo mis dinamico, colocando uma variavel onde muda direto dentro de todos o sistema
let numeroMaximo = 5000;
//let numeroSecreto = 5; colocando um numero aleatorio agora
let numeroSecreto = parseInt(Math.random () * numeroMaximo + 1);
console.log(numeroSecreto);
//let chute = prompt ('Escolha o número');
// eliminamos o comando inicial e deixamos o let indicando que em algum momento será preenchido o chute
let chute;
let = tentativa = 1;//numerar as tentativas

//enquanto o chute não for igual ao numero secreto 
while  (chute != numeroSecreto){
    //!= é o simbolo que representamos o não igual na condição
    chute = prompt(`Escolhe o numero entre 1 e ${numeroMaximo}`);
    //Para a condição ter fim, precisa colocar a condição o if anterior dentro do while para que o loop tenho fim
        if (chute == numeroSecreto){
            break;
            //alert(`Número está correto ${numeroSecreto} com ${tentativa} tantas tentativas.`);//Template Strings
            //retiramos do local e colocamos fora caso o usuário acerta de primeira!
            //Assim quando vc mudar o nmr secreto automaticamente no alerta vai mudar sempre precisar ficar mudando em codigo
        }else {
            if (chute > numeroSecreto){
                    alert(`o número secreto é menor que ${chute}`);
                }else{
                    alert(`o número secreto é maior que ${chute}`);
                             }
                tentativa++; //conta a quantidade de tentativas             
                }           
}

let palavraTentativa = tentativa > 1 ? 'tentativas' : 'tentativa' //Operador ternário, para não ficar criando varios operadores eliminando o if/else abaixo
alert (`Isso, você acertou o numero Secreto ${numeroSecreto} com ${tentativa} ${palavraTentativa}.`);
//if (tentativa > 1){
//    alert(`Número está correto ${numeroSecreto} com ${tentativa} tentativas.`);//Template Strings
//}else{
//    alert(`Número está correto ${numeroSecreto} com ${tentativa} tentativa.`);//Template Strings
//}
