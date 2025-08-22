//Básicamente vamos letra por letra comparando. Si hay diferencia, sumamos uno.
//Además, si un string es más largo que el otro esa diferencia también cuenta.

function distancia(str1, str2) {
    let diff = 0; // aquí vamos a contar cuántas letras son distintas
    const maxLen = Math.max(str1.length, str2.length); // por si son de distinto largo
  
    // recorremos todos los índices
    for (let i = 0; i < maxLen; i++) {
      // si la letra en esa posición no coincide o uno ya no tiene letra
      if (str1[i] !== str2[i]) diff++; 
    }
    return diff; // al final devolvemos cuántas diferencias hay
  }
  
  // Probamos los ejemplos
  console.log(distancia("hola", "hola")) // 0 → iguales
  console.log(distancia("sol", "tol"))   // 1 → la "s" y la "t" son distintas
  console.log(distancia("carro", "correr")) // 3 → hay varias diferencias y el largo también
  