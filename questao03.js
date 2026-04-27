// encontrar o maior valor
let numeros = [1, 2, 3, 4, 12];
let maior = 0;

for (let i = 0; i < numeros.length; i++){
    if (numeros[i] > maior){
        maior = numeros[i];
    }
} console.log("maior valor:", maior)