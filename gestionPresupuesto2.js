let presupuesto = 0;
let gastos = [];
let idGasto = 0;

function actualizarPresupuesto(valor) {
  if (typeof valor === "number" && valor >= 0) {
    presupuesto = valor;
    return presupuesto;
  } else {
    console.error("Error: el valor debe ser un número no negativo");
    return -1;
  }
}

function mostrarPresupuesto() {
  return `Tu presupuesto actual es de ${presupuesto} €`;
}

function CrearGasto(descripcion, valor, fecha, ...etiquetas) {
  if (typeof valor !== "number" || valor < 0) valor = 0;

  let fechaValida = Date.parse(fecha);
  if (isNaN(fechaValida)) fechaValida = Date.now();

  this.descripcion = descripcion;
  this.valor = valor;
  this.fecha = fechaValida;
  this.etiquetas = [];

  // --- Métodos ---
  this.anyadirEtiquetas = function (...nuevasEtiquetas) {
    for (let et of nuevasEtiquetas) {
      if (!this.etiquetas.includes(et)) this.etiquetas.push(et);
    }
  };

  this.borrarEtiquetas = function (...aBorrar) {
    this.etiquetas = this.etiquetas.filter(et => !aBorrar.includes(et));
  };

  this.mostrarGasto = function () {
    return `Gasto correspondiente a ${this.descripcion} con valor ${this.valor} €`;
  };

  this.mostrarGastoCompleto = function () {
    let fechaStr = new Date(this.fecha).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    let texto = `Gasto correspondiente a ${this.descripcion} con valor ${this.valor} €.\n`;
    texto += `Fecha: ${fechaStr}\nEtiquetas:\n`;
    texto += this.etiquetas.map(et => `- ${et}`).join('\n');
    return texto;
  };

  this.actualizarDescripcion = function (nuevaDescripcion) {
    this.descripcion = nuevaDescripcion;
  };

  this.actualizarValor = function (nuevoValor) {
    if (typeof nuevoValor === "number" && nuevoValor >= 0) this.valor = nuevoValor;
  };

  this.actualizarFecha = function (nuevaFecha) {
    let nueva = Date.parse(nuevaFecha);
    if (!isNaN(nueva)) this.fecha = nueva;
  };

  // --- Añadir etiquetas al final ---
  this.anyadirEtiquetas(...etiquetas);
}

// --- Gestión de gastos ---
function listarGastos() {
  return gastos;
}

function anyadirGasto(gasto) {
  gasto.id = idGasto++;
  gastos.push(gasto);
}

function borrarGasto(id) {
  gastos = gastos.filter(g => g.id !== id);
}

function calcularTotalGastos() {
  return gastos.reduce((total, g) => total + g.valor, 0);
}

function calcularBalance() {
  return presupuesto - calcularTotalGastos();
}

// --- Exportaciones ---
export {
  presupuesto,
  actualizarPresupuesto,
  mostrarPresupuesto,
  CrearGasto,
  listarGastos,
  anyadirGasto,
  borrarGasto,
  calcularTotalGastos,
  calcularBalance,
};
