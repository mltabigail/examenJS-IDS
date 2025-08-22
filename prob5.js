//Creamos dos "promesas":
//Una que simula el servicio (responde o falla).
//Otra que es un timeout de 12 seg.
//Promise.race arroja la que termine primero. Si el servicio responde antes de 12 seg está bien.
//Si no el timeout gana y da error.

function myMethod(success) {
    // simulamos el servicio
    const service = new Promise((resolve, reject) => {
      setTimeout(() => {
        success 
          ? resolve("Esta es la respuesta del servicio")
          : reject("Error el servicio no está disponible");
      }, Math.random() * 10000); // tiempo aleatorio menor a 10 segundos
    });
  
    // simulamos un timeout de 12 segundos
    const timeout = new Promise((_, reject) => {
      setTimeout(() => reject("Error: el servicio no funciona"), 12000);
    });
  
    // Promise.race se queda con la primera promesa que termine
    return Promise.race([service, timeout]);
  }
  
  // Pruebas
  myMethod(true).then(console.log).catch(console.error);
  myMethod(false).then(console.log).catch(console.error);
  