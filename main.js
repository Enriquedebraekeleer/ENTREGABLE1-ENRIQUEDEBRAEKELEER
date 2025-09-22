// Simulador de aumento de alquiler
// Variables globales
let alquilerInicial = 0;
let porcentajeAumento = 0;
let cantidadMeses = 0;
let historialAlquileres = [];

// Función 1: obtener datos de entrada
function obtenerDatos() {
  alert("Bienvenido al simulador de aumento de alquiler");

  alquilerInicial = parseFloat(prompt("Ingrese el monto actual del alquiler:", "100000"));
  if (isNaN(alquilerInicial) || alquilerInicial <= 0) {
    alquilerInicial = 100000;
    alert("Valor inválido. Se usará un alquiler inicial de $100000");
  }

  porcentajeAumento = parseFloat(prompt("Ingrese el porcentaje de aumento mensual (%):", "10"));
  if (isNaN(porcentajeAumento) || porcentajeAumento <= 0) {
    porcentajeAumento = 10;
    alert("Valor inválido. Se usará un aumento del 10% mensual");
  }

  cantidadMeses = parseInt(prompt("Ingrese la cantidad de meses a simular:", "6"));
  if (isNaN(cantidadMeses) || cantidadMeses <= 0) {
    cantidadMeses = 6;
    alert("Valor inválido. Se simularán 6 meses");
  }

  console.log("Alquiler inicial: $" + alquilerInicial);
  console.log("Aumento mensual: " + porcentajeAumento + "%");
  console.log("Meses a simular: " + cantidadMeses);
}

// Función 2: procesar cálculos
function calcularAlquileres() {
  historialAlquileres = [];
  let monto = alquilerInicial;

  for (let i = 1; i <= cantidadMeses; i++) {
    monto = monto * (1 + porcentajeAumento / 100);
    monto = Math.round(monto * 100) / 100; // redondeo a 2 decimales
    historialAlquileres.push({ mes: i, monto: monto });
  }
  return historialAlquileres;
}

// Función 3: mostrar resultados
function mostrarResultados(historial) {
  console.log("--- Simulación completa ---");
  historial.forEach(item => {
    console.log(`Mes ${item.mes}: $${item.monto}`);
  });

  let ultimo = historial[historial.length - 1];
  let mensaje = "Resumen de simulación:\n";
  mensaje += `Alquiler inicial: $${alquilerInicial}\n`;
  mensaje += `Aumento mensual: ${porcentajeAumento}%\n`;
  mensaje += `Meses simulados: ${cantidadMeses}\n`;
  mensaje += `Alquiler en el mes ${ultimo.mes}: $${ultimo.monto}`;

  alert(mensaje);
}

// Flujo principal
function ejecutarSimulador() {
  let iniciar = confirm("¿Desea iniciar el simulador de aumento de alquiler?");
  if (!iniciar) {
    console.log("El usuario canceló la simulación.");
    return;
  }

  obtenerDatos();
  let resultado = calcularAlquileres();
  mostrarResultados(resultado);

  let repetir = confirm("¿Desea realizar otra simulación?");
  if (repetir) ejecutarSimulador();
}

// Lanzar simulador al cargar la página
window.addEventListener("load", ejecutarSimulador);
