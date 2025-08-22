//Es como hacer tu mini addEventListener.
//Guardamos todas las funciones que quieren escuchar un evento.
//Cuando "disparamos" el evento (dispatchEvent), llamamos a todas esas funciones pasando la data que nos dieron.

const events = {}; // aquí guardamos todos los eventos

function myAddEventListener(eventName, callback) {
  if (!events[eventName]) events[eventName] = []; // si no existe, creamos array
  events[eventName].push(callback); // guardamos la función
}

function myDispatchEvent(eventName, payload) {
  if (events[eventName]) {
    events[eventName].forEach(cb => cb(payload)); // llamamos a todas las funciones
  }
}

// prueba
myAddEventListener('my-event', ({data}) => {
  console.log('Hola mi nombre es ' + data.name + ' ' + data.last);
});

myDispatchEvent('my-event', {data: {name: 'Juan', last: 'Gonzalez'}});
// Hola mi nombre es Juan Gonzalez
