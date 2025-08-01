class Persona {
    constructor(nombre, apellido) {
      this.nombre = nombre;
      this.apellido = apellido;
    }
    getNombreCompleto() {
      return `${this.nombre} ${this.apellido}`;
    }
  }
  
  class Cuenta {
    static contadorCuentas = 1;
  
    constructor(duenio, saldoInicial = 0) {
      this.id_Cuenta = Cuenta.contadorCuentas++;
      this.duenio = duenio; // persona
      this.saldo = saldoInicial;
    }
  
    imprimirInfo() {
      console.log(`Cuenta ID: ${this.id_Cuenta}, Dueño: ${this.duenio.getNombreCompleto()}, Saldo: $${this.saldo}`);
    }
  
    getSaldo() {
      return this.saldo;
    }
  
    acreditar(monto) {
      this.saldo += monto;
    }
  
    debitar(monto) {
      this.saldo -= monto;
    }
  }
  
  class Usuario {
    constructor(username, password) {
      this.username = username;
      this.password = password;
      this.cuentas = [];
    }
  
    getUsername() {
      return this.username;
    }
  
    getPassword() {
      return this.password;
    }
  
    agregarCuenta(cuenta) {
      this.cuentas.push(cuenta.id_Cuenta);
    }
  
    getCuentas() {
      return this.cuentas;
    }
  }
  
  // datos
  const persona1 = new Persona("Juan", "Pérez");
  const persona2 = new Persona("Ana", "García");
  
  const cuenta1 = new Cuenta(persona1, 1000);
  const cuenta2 = new Cuenta(persona1, 500);
  const cuenta3 = new Cuenta(persona2, 300);
  
  const usuario1 = new Usuario("juan", "1234");
  usuario1.agregarCuenta(cuenta1);
  usuario1.agregarCuenta(cuenta2);
  
  const usuario2 = new Usuario("ana", "5678");
  usuario2.agregarCuenta(cuenta3);
  
  const usuarios = [usuario1, usuario2];
  const cuentas = [cuenta1, cuenta2, cuenta3];
  
  // Guardar usuarios cuentas en memoria
  if (!localStorage.getItem("usuarios")) {
    localStorage.setItem("usuarios", JSON.stringify(usuarios, (key, value) => typeof value === 'function' ? undefined : value));
    localStorage.setItem("cuentas", JSON.stringify(cuentas, (key, value) => typeof value === 'function' ? undefined : value));
  }
  
  // login
  if (document.getElementById("loginForm")) {
    document.getElementById("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();
  
      if (!username || !password) {
        alert("Campos vacíos");
        return;
      }
  
      const users = JSON.parse(localStorage.getItem("usuarios"));
      const user = users.find(u => u.username === username && u.password === password);
  
      if (user) {
        localStorage.setItem("usuarioActivo", JSON.stringify(user));
        window.location.href = "transferencia.html";
      } else {
        alert("Usuario y/o contraseña incorrectos");
      }
    });
  }
  
  // transferencia
  if (document.getElementById("transferForm")) {
    document.getElementById("transferForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const origenId = parseInt(document.getElementById("cuentaOrigen").value);
      const destinoId = parseInt(document.getElementById("cuentaDestino").value);
      const importe = parseFloat(document.getElementById("importe").value);
  
      if (!origenId || !destinoId || !importe) {
        alert("Campos vacíos");
        return;
      }
  
      if (origenId === destinoId) {
        alert("No puede realizar la transferencia si la cuenta origen y destino son la misma");
        return;
      }
  
      if (importe <= 0) {
        alert("El importe debe ser mayor que 0");
        return;
      }
  
      const cuentas = JSON.parse(localStorage.getItem("cuentas"));
      const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
  
      const cuentaOrigen = cuentas.find(c => c.id_Cuenta === origenId);
      const cuentaDestino = cuentas.find(c => c.id_Cuenta === destinoId);
  
      if (!cuentaOrigen) {
        alert("Cuenta origen inexistente");
        return;
      }
  
      if (!usuario.cuentas.includes(origenId)) {
        alert("Esta cuenta no te pertenece");
        return;
      }
  
      if (!cuentaDestino) {
        alert("Cuenta destino inexistente");
        return;
      }
  
      if (cuentaOrigen.saldo < importe) {
        alert("Saldo insuficiente");
        return;
      }
  
      cuentaOrigen.saldo -= importe;
      cuentaDestino.saldo += importe;
  
      alert("Transferencia realizada con éxito");
      localStorage.setItem("cuentas", JSON.stringify(cuentas));
    });
  }