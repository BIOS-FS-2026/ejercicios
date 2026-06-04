//1. Imprimir los números del 1 al 100 (un for).

    for (let i = 1; i <= 100; i++) {
     console.log(i);
}

//2. Tabla de multiplicar de un número dado:
//   numero x 1 hasta numero x 10, con template literal.

const numeroDeTablas = 10;
    for (let multiplo = 1; multiplo <= numeroDeTablas; multiplo++) { // bucle iterativo for
        console.log(`Tabla del ${multiplo}:`);
        for (let i = 1; i <= 10; i++) { // bucle iterativo for
            console.log(`${multiplo} x ${i} = ${multiplo * i}`);
        }
}

//3. FizzBuzz del 1 al 30:
  // múltiplo de 3 -> Fizz · de 5 -> Buzz · de ambos -> FizzBuzz
  // (recordá: chequear % 15 PRIMERO).

for (let i = 1; i <= 20; i++) {
  if (i % 15 === 0) {
    console.log('FizzBuzz');
  } else if (i % 3 === 0) {
    console.log('Fizz');
  } else if (i % 5 === 0) {
    console.log('Buzz')
  } else {
    console.log(i);
  }
}

//4. Números primos hasta N (bucle anidado + break):
// imprimir todos los primos desde 2 hasta N.

const N = 20;

for (let num = 2; num <= N; num++) {
  let esPrimo = true; // Sí, hasta que se demuestre lo contrario

  for ( let div = 2; div < num; div++) {
    if (num % div === 0) {
      esPrimo = false;
      break;
    }
  }

  if (esPrimo) console.log(num);
}