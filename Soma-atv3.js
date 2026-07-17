function mostrarSoma(){

    let numero = document.getElementById("numeroSoma").value;
    let soma = 0;

    for(let i = 1; i <= numero; i++){

        soma = soma + i;

    }

    document.getElementById("respostaSoma").innerHTML =
    "Resultado da soma: " + soma;

}