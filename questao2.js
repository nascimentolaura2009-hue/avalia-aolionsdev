// contagem de numeros pares
let numeros = [9, 5, 2, 6, 7]
let soma = 0;

for (let i = 0; i <= numeros.length; i++) {
    if (i % 2 === 0) {
      soma++;
    }
     
} console.log("soma total", soma);