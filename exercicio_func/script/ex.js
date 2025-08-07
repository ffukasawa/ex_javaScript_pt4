function sinal(){
    let num = parseInt(prompt('Insira um numero: '));
    if (num < 0){
        alert('Numero negativo!');
    }
    else{
        alert('Numero positivo!');
    }
}

function parOuImpar(){
    let num = parseInt(prompt('Insira um numero: '));
    if ((num % 2) != 0){
        alert('Numero impar!');
    }
    else{
        alert('Numero par!');
    }

}

function soma(){
    let soma=0;
    let num = parseInt(prompt('Insira um numero inteiro positivo: '));
    for(let i= 1; i< num; i++){
        soma += i;
    }
    alert('A soma dos número de 1 a '+num+ ' é igual a: '+ soma);
}