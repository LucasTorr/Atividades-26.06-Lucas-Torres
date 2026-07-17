function mostrarTabuada() // Ao clicar no botão
{

    let numero = document.getElementById("numeroTabuada").value; // get encontrar elemento por id
    let texto = "";
    for(let i = 1; i <= 10; i++){
        texto = texto + numero + " x " + i + " = " + (numero * i) + "<br>";
    }
    document.getElementById("respostaTabuada").innerHTML = texto; // inner trazer o conteúdo
}

let botao = document.getElementById("botaoTabuada");

botao.addEventListener("click", mostrarTabuada);