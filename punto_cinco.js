
class Animal {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  emitirSonido() {
    return "Sonido genérico de animal";
  }
}

class Perro extends Animal {
  constructor(nombre, edad) {
    super(nombre, edad);
  }

  emitirSonido() {
    return "Guau guau";
  }
}


class Gato extends Animal {
  constructor(nombre, edad) {
    super(nombre, edad);
  }

  emitirSonido() {
    return "Miau miau";
  }
}


let perro1 = new Perro("toby", 3);
let gato1 = new Gato("iker", 2);


console.log(perro1.nombre + " dice:", perro1.emitirSonido());
console.log(gato1.nombre + " dice:", gato1.emitirSonido());
