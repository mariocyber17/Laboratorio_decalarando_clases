// objeto contiene propiedades (datos) y funciones llamadas métodos
//objeto person ---- propiedeades: nombre, edad -------métodos: comer(),dormir(),hablar()
// Esto en javascript se ve así:

let persona ={
    nombre: "Fernando",
    edad: 30,
    hablar: function(){
        console.log("hola");
    }
}


class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre;  // propiedad
    this.raza = raza;      // propiedad
    this.edad = edad;      // propiedad
  }

  ladrar() {               // método
    console.log("¡Guau! Soy " + this.nombre);
  }
}
