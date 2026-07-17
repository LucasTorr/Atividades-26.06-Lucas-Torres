function mostrarPrimo(){

    let numero = document.getElementById("numeroPrimo").value;
    let primo = true;

    for(let i = 2; i < numero; i++){

        if(numero % i == 0){
            primo = false;
        }

    }

    if(primo == true && numero > 1){

        document.getElementById("respostaPrimo").innerHTML =
        "O número é primo.";

    }else{

        document.getElementById("respostaPrimo").innerHTML =
        "O número não é primo.";

    }

}