// let titulo = document.querySelector("h1");
// titulo.innerHTML ='Jogo do número secreto';

// let paragrafo = document.querySelector("p");
// paragrafo.innerHTML = 'escolha um numero entre 1 e 10';
let listaNumero = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumero();
let tentativas= 1;
function exibirTextoNaTela(tag,texto){

let campo = document.querySelector(tag);
campo.innerHTML = texto;
responsiveVoice.speak(texto,'Brazilian Portuguese Female',{rate:1.2});
}
exibirTextoNaTela('h1','Jogo do Numero Secreto');
exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10');

function verificarChute() {
    let chute= document.querySelector('input').value;
   if (chute == numeroSecreto){
     exibirTextoNaTela('h1','Acertou!');
      let palavraTentativa = tentativas >1 ? 'tentativa' : 'tentativa';
     let mensagemTentativas = `voce descobriu o numero secreto em ${tentativas} ${palavraTentativa}`;
     exibirTextoNaTela('p', mensagemTentativas);
     document.getElementById('reiniciar').removeAttribute('disabled');
   } else {
    if( chute > numeroSecreto){
       exibirTextoNaTela('p','numero menor que chute');
    }else {
        exibirTextoNaTela('p','numero maior que o chute');
      }
       tentativas++;
       limparCampo();
      }
   }

function gerarNumero(){
  let numeroEscolhido = parseInt(Math.random()* numeroLimite);
  let qtdNumero = listaNumero.length;
  if (qtdNumero == numeroLimite){

     listaNumero=[];

  }
  if(listaNumero.includes(numeroEscolhido)){
     return gerarNumero();
  }
  else{
    listaNumero.push(numeroEscolhido);
    return numeroEscolhido;
  }
}
function limparCampo(){
  chute =document.querySelector('input');
  chute.value='';
}

function reiniciarJogo(){
   numeroSecreto = gerarNumero();
   limparCampo();
   tentativas = 1;

exibirTextoNaTela('h1','Jogo do Numero Secreto');
exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10');
document.getElementById('reiniciar').setAttribute('disabled', true);
}