// contar vogais
let texto = "javascript";
let contador = 0;

for (let i = 0; i < texto.length; i++) {
    let letra = texto[i];

    if(
        letra === "a" ||
        letra === "e" ||
        letra === "i" ||
        letra === "o" ||
        letra === "u"){
            contador++;
        }
} console.log("vogais:", contador)