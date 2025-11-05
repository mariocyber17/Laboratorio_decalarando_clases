
class Figura {
  constructor(color) {
    this.color = color;
  }

  area() {
    return 0;
  }
}

class Rectangulo extends Figura {
  constructor(color, base, altura) {
    super(color); 
    this.base = base;
    this.altura = altura;
  }

  area() {
    return this.base * this.altura;
  }
}


class Circulo extends Figura {
  constructor(color, radio) {
    super(color);
    this.radio = radio;
  }

  area() {
    return 3.1416 * (this.radio * this.radio);
  }
}

let r1 = new Rectangulo("rojo", 5, 3);
let c1 = new Circulo("azul", 4);

console.log("Área del rectángulo:", r1.area());
console.log("Área del círculo:", c1.area());
