console.log("Esse foi cabuloso, vamos verificar se o seu número é primo ou não.");
let numero = 17;
let primo = true;

for (let i = 2; i < numero; i++) {

    if (numero % i == 0) {
        primo = false;
    }

}

if (primo == true && numero > 1) {
    console.log("É primo");
} else {
    console.log("Não é primo");
}