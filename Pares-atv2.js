function mostrarPares(){
    let numero = document.getElementById("numeroPares").value;
    let texto = "";

    for(let i = 1; i <= numero; i++){

        if(i % 2 == 0){
            texto = texto + i + "<br>";
        }
    }
    document.getElementById("respostaPares").innerHTML = texto;

}