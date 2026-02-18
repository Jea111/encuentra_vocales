// //tenemos un array de numeros, separa los pares e impares en un nuevo array

const arr = [2, 5, 7, 8, 1, 3, 5, 12, 56, 87, 9, 10];

const result = { par: [], impar: [] };

for (n of arr) {
  n % 2 == 0 ? result.par.push(n) : result.impar.push(n);
}

console.log(result);

// Dado dos números, muestra cuál es el mayor o si son iguales
const numbers = [8, 8];

if (numbers[0] > numbers[1]) {
  console.log("El número mayor es " + numbers[0]);
} else if (numbers[1] > numbers[0]) {
  console.log("El número mayor es " + numbers[1]);
} else {
  console.log("Los números son iguales");
}

// Pide un número y muestra su tabla de multiplicar del 1 al 10.

const numero = 5;

for (let i = 1; i <= 10; i++) {
  console.log(numero + " x " + i + " = " + numero * i + "\n");
}

const num = 3;

for (let i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + num * i + "\n");
}

// Recibe una palabra y cuenta cuántas vocales tiene.

const vocales = "aeiou";
const texto = "ingresa una frase";
const vocalesEncontradas = [];

for (let l of texto.toLowerCase().trim()) {
  if (vocales.includes(l)) {
    vocalesEncontradas.push(l);
  }
}
console.log("las vocales encontradas son: " + vocalesEncontradas);
