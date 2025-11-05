class Producto {
  constructor(nombre, precio, marca) {
    this.nombre = nombre;
    this.precio = precio;
    this.marca = marca;
  }

  descripcion() {
    return `${this.nombre} - ${this.marca} - $${this.precio}`;
  }
}


class Telefono extends Producto {
  constructor(nombre, precio, marca, almacenamiento, ram) {
    super(nombre, precio, marca); 
    this.almacenamiento = almacenamiento;
    this.ram = ram;
  }

  descripcion() {
    return `${this.nombre} - ${this.marca} - $${this.precio} - ` +
           `${this.almacenamiento}GB - ${this.ram}GB RAM`;
  }
}

class Laptop extends Producto {
  constructor(nombre, precio, marca, procesador, pulgadas) {
    super(nombre, precio, marca);
    this.procesador = procesador;
    this.pulgadas = pulgadas;
  }

  descripcion() {
    return `${this.nombre} - ${this.marca} - $${this.precio} - ` +
           `${this.procesador} - ${this.pulgadas}"`;
  }
}


let tel1 = new Telefono("Galaxy A54", 1200, "Samsung", 128, 8);
let lap1 = new Laptop("ThinkPad L14", 3500, "Lenovo", "Intel i5", 14);


console.log(tel1.descripcion());
console.log(lap1.descripcion());
