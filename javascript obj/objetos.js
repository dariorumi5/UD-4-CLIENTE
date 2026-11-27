//Ejercicio 1: Propiedades de objetos
function ejercicio1() {
    console.log("--- EJERCICIO 1 ---");
    const persona = {
        nombre: "Ana",
        edad: "28",
        trabajo: "Ingeniera"
    }

    console.log(`nombre: ${persona.nombre}, edad: ${persona.edad}`);

    persona.pais = "Espana";
    delete persona.trabajo;
    console.log(persona);

    console.log(` edad: ${persona["edad"]}`);

    return persona;
}

//Ejercicio 2: Iteración sobre propiedades
function ejercicio2() {
    console.log("--- EJERCICIO 2 ---");
    const claves = Object.keys(persona)

    function propiedadExiste(clave) {
        let existe = false;
        claves.forEach(key => {
            if (key === clave) {
                existe = true;
            }
        });
        return existe;
    }
    console.log(`¿Existe "nombre"? ${propiedadExiste("nombre")}`);
    console.log(`¿Existe "apellido"? ${propiedadExiste("apellido")}`);

    console.log("--> Propiedades y valores");
    Object.entries(persona).forEach(([key, value]) => {
        console.log(`clave: ${key}, valor: ${value}`);
    });
}

//Ejercicio 3: Copias de objetos
function ejercicio3() {
    console.log("--- EJERCICIO 3 ---");

    const usuario1 = {
        nombre: "Sergio",
        edad: 32,
        email: "sergiom@gmail.com"
    }

    const usuario2 = usuario1;
    usuario2.nombre = "Irene";
    console.log("Al modificar usuario2.nombre:");
    console.log("  usuario1:", usuario1);
    console.log("  usuario2:", usuario2);
    console.log(`  ¿Mismo objeto? ${usuario1 === usuario2}`);

    const clon = Object.assign({}, usuario1);
    clon.nombre = "Dario";
    console.log("Al modificar clon.nombre:");
    console.log("  usuario1:", usuario1);
    console.log("  clon:", clon);
    console.log(`  ¿Mismo objeto? ${usuario1 === clon}`);
}

//Ejercicio 4: Constructores
function ejercicio4() {
    console.log("--- EJERCICIO 4 ---");
    function car(name, model, year) {
        this.name = name;
        this.model = model;
        this.year = year;
    }

    const coche1 = new car("Ford", "Focus", 2020)
    const coche2 = new car("Peugeot", "206", 2011)

    console.log("Coche 1: ", coche1);
    console.log("Coche 2: ", coche2);
}

//Ejercicio 5: Simbolos en propiedades
function ejercicio5() {
    console.log("--- EJERCICIO 5 ---");
    const id = Symbol("id");

    const empleado = {
        nombre: "Migue",
        puesto: "Desarrollador"
    };
    empleado[id] = 1234;

    for (const key in empleado) {
        console.log(`clave: ${key}, valor: ${empleado[key]}`);
    }
    console.log("Simbolos: ", Object.getOwnPropertySymbols(empleado));
}

//Ejercicio 6:
function ejercicio6() {
    console.log("--- EJERCICIO 6 ---");
    const cuentaBancaria = {
        saldo: 1000,
        toString() {
            return `Saldo: ${this.saldo} EUR`;
        }
    }
    console.log(`${cuentaBancaria}`);
    console.log("Mi cuenta: " + cuentaBancaria);
}

//Ejercicio 7: Herencia
function ejercicio7() {
    console.log("--- EJERCICIO 7 ---");
    class Vehicle {
        constructor(name) {
            this.name = name;
        }
        move() {
            console.log(`${this.name} se está moviendo`);
        }
    }

    class Car extends Vehicle {
        constructor(name, model) {
            super(name);
            this.model = model;
        }
        move() {
            console.log(`${this.name} is Rolling out!`);
        }
        info() {
            console.log(`Nombre: ${this.name}, Modelo: ${this.model}`);
        }
    }

    const myCar = new Car("Toyota", "BZ4X");
    myCar.move();
    myCar.info();
}

//Ejercicio 8: Propiedades privadas
function ejercicio8() {
    console.log("--- EJERCICIO 8 ---");

    class CajaFuerte {
        #codigo; // Propiedad privada

        constructor(propietario, codigoInicial) {
            this.propietario = propietario;
            this.#codigo = codigoInicial;
        }

        verCodigo() {
            return this.#codigo;
        }

        cambiarCodigo(nuevoCodigo) {
            const texto = String(nuevoCodigo);
            const tieneCuatroDigitos = texto.length === 4 && !isNaN(Number(texto));

            if (!tieneCuatroDigitos) {
                console.error("El código debe tener 4 dígitos");
                return false;
            }
            this.#codigo = nuevoCodigo;
            return true;
        }
    }

    const miCaja = new CajaFuerte("Ana", 1234);
    console.log(`Código inicial: ${miCaja.verCodigo()}`);

    // Cambio válido
    miCaja.cambiarCodigo(5678);
    console.log(`Código tras el cambio: ${miCaja.verCodigo()}`);

    // Cambio inválido (3 dígitos): se rechaza y el código sigue siendo 5678
    console.log("Intentando cambiar el código con un valor inválido (3 dígitos):");
    miCaja.cambiarCodigo(123);
    console.log(`Código actual: ${miCaja.verCodigo()}`);
}

const persona = ejercicio1();
ejercicio2(persona);
ejercicio3(persona);
ejercicio4();
ejercicio5();
ejercicio6();
ejercicio7();
ejercicio8();
