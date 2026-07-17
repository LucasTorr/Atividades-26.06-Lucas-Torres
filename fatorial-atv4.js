function mostrarFatorial(){

    let numero = document.getElementById("numeroFatorial").value;
    let fatorial = 1;

    for(let i = 1; i <= numero; i++){

        fatorial = fatorial * i;

    }

    document.getElementById("respostaFatorial").innerHTML =
    "Fatorial = " + fatorial;

}