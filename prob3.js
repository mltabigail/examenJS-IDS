//Vamos por cada letra. Si es igual a la siguiente, seguimos contando.
//Si cambia, ponemos la letra + el número de veces que apareció, y listo.

function myMethod(str) {
    let result = ''; // aquí vamos a armar la cadena
    let count = 1;   // contamos cuántas veces se repite un caracter seguido
  
    for (let i = 0; i < str.length; i++) {
      if (str[i] === str[i+1]) { 
        count++; // mismo carácter, seguimos contando
      } else {
        result += str[i] + count; // nuevo carácter o fin de repeticiones
        count = 1; // reiniciamos contador
      }
    }
    return result;
  }
  
  // Prueba
  console.log(myMethod('aabcccccaaa')) // a2b1c5a3
  