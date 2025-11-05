
class Empleado {
  constructor(nombre, edad, salarioBase) {
    this.nombre = nombre;
    this.edad = edad;
    this.salarioBase = salarioBase;
  }

  calcularSalario() {
    return this.salarioBase;
  }
}


class Gerente extends Empleado {
  constructor(nombre, edad, salarioBase, bonificacion) {
    super(nombre, edad, salarioBase);
    this.bonificacion = bonificacion;
  }

  calcularSalario() {
    return this.salarioBase + this.bonificacion;
  }
}


class Desarrollador extends Empleado {
  constructor(nombre, edad, salarioBase, lenguaje) {
    super(nombre, edad, salarioBase);
    this.lenguaje = lenguaje;
  }


  calcularSalario() {
    return this.salarioBase;
  }
}


let empleado1 = new Empleado("Ana", 30, 2000);
let gerente1 = new Gerente("Carlos", 40, 3000, 500);
let dev1 = new Desarrollador("Fernando", 35, 2500, "JavaScript");

console.log("Empleado:", empleado1.nombre, "-", empleado1.calcularSalario());
console.log("Gerente:", gerente1.nombre, "-", gerente1.calcularSalario());
console.log("Desarrollador:", dev1.nombre, "-", dev1.calcularSalario());
