//Aquí me confundí un poco pero sería lo mismo que el reduce normal:
//vas agarrando un acumulador y le vas metiendo cada elemento del array con la función que tú le pases.

Array.prototype.myOwnReduce = function(callback, initialValue) { // Aquí estamos creando nuestro propio método "reduce" para arrays
    let accumulator = initialValue !== undefined ? initialValue : this[0]; // "accumulator" es donde vamos guardando el resultado mientras recorremos el array
    let start = initialValue !== undefined ? 0 : 1; //se empieza el recorrido
  
    for (let i = start; i < this.length; i++) {
      accumulator = callback(this[i], accumulator); // aquí se suma o hace lo que el callback diga
    }
    return accumulator;
  };
  
  const array = [1,2,3,4,5];
  const callback = (current, acumulator) => acumulator += current;
  console.log(array.myOwnReduce(callback, 0)) // en el PDF dice 12 pero sale 15
  