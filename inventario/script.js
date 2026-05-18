// Arreglo global para almacenar los productos
let productos = [];

function agregarProducto() {
  // 1. Capturar los valores de los inputs
  let inputNombre = document.getElementById("nombre").value;
  let inputPrecio = parseFloat(document.getElementById("precio").value);
  let inputCantidad = parseInt(document.getElementById("cantidad").value);

  // Validación básica para que no ingresen datos vacíos
  if (inputNombre === "" || isNaN(inputPrecio) || isNaN(inputCantidad)) {
    alert("Por favor, complete todos los campos con valores válidos.");
    return;
  }

  // 2. Crear el objeto producto
  let producto = {
    nombre: inputNombre,
    precio: inputPrecio,
    cantidad: inputCantidad,
  };

  // 3. Agregar el producto al arreglo
  productos.push(producto);

  // 4. Limpiar los inputs para el siguiente ingreso
  document.getElementById("nombre").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("nombre").focus();

  // 5. Actualizar la interfaz (Tabla y Resumen)
  actualizarInterfaz();
}

function actualizarInterfaz() {
  let tablaBody = document.getElementById("tabla-body");
  tablaBody.innerHTML = ""; // Limpiar la tabla antes de volver a pintarla

  let totalInventario = 0;
  let mayorValor = 0;
  let productoMayor = "";

  // Recorrer el arreglo para pintar filas y calcular estadísticas
  for (let i = 0; i < productos.length; i++) {
    let p = productos[i];
    let valor = p.precio * p.cantidad;

    // Cálculos para el resumen
    totalInventario += valor;

    if (valor > mayorValor) {
      mayorValor = valor;
      productoMayor = p.nombre;
    }

    // Averiguar si el producto tiene bajo stock (5 o menos) para ponerle un estilo visual
    let claseAlerta = "";
    if (p.cantidad <= 5) {
      claseAlerta = "fila-alerta";
    }

    // Crear la fila para la tabla con los nuevos botones de cambiar stock
    let fila = `<tr class="${claseAlerta}">
                <td>${i + 1}</td>
                <td>${p.nombre}</td>
                <td>Q ${p.precio.toFixed(2)}</td>
                <td>${p.cantidad}</td>
                <td>Q ${valor.toFixed(2)}</td>
                <td>
                    <button class="btn-stock" onclick="modificarStock(${i}, 1)">+</button>
                    <button class="btn-stock" onclick="modificarStock(${i}, -1)">-</button>
                </td>
            </tr>`;

    // Insertar la fila en el cuerpo de la tabla
    tablaBody.innerHTML += fila;
  }

  // Actualizar el panel de resumen en el HTML
  document.getElementById("total-inventario").innerText =
    "Q " + totalInventario.toFixed(2);

  if (productoMayor !== "") {
    document.getElementById("producto-mayor").innerText =
      productoMayor + " (Q " + mayorValor.toFixed(2) + ")";
  } else {
    document.getElementById("producto-mayor").innerText = "N/A";
  }
}

// NUEVA FUNCIÓN: Sumar o restar stock de uno en uno
function modificarStock(indice, cantidad) {
  let nuevoStock = productos[indice].cantidad + cantidad;

  // Evitar que el stock sea menor que cero
  if (nuevoStock < 0) {
    alert("El stock no puede ser menor a 0.");
    return;
  }

  // Guardamos el cambio y volvemos a pintar todo
  productos[indice].cantidad = nuevoStock;
  actualizarInterfaz();
}

// NUEVA FUNCIÓN: Buscar en tiempo real por nombre
function buscarProducto() {
  let textoBuscar = document.getElementById("buscar").value.toLowerCase();
  let tablaBody = document.getElementById("tabla-body");
  let filas = tablaBody.getElementsByTagName("tr");

  // Recorremos las filas que ya existen en pantalla y ocultamos las que no coinciden
  for (let i = 0; i < filas.length; i++) {
    let celdaNombre = filas[i].getElementsByTagName("td")[1].innerText.toLowerCase();
    
    if (celdaNombre.includes(textoBuscar)) {
      filas[i].style.display = ""; // Se muestra
    } else {
      filas[i].style.display = "none"; // Se oculta
    }
  }
}

// NUEVA FUNCIÓN: Filtrar sólo los que tienen bajo stock
function filtrarBajoStock() {
  let tablaBody = document.getElementById("tabla-body");
  let filas = tablaBody.getElementsByTagName("tr");

  for (let i = 0; i < filas.length; i++) {
    let celdaCantidad = parseInt(filas[i].getElementsByTagName("td")[3].innerText);

    if (celdaCantidad <= 5) {
      filas[i].style.display = ""; // Se queda visible si es 5 o menos
    } else {
      filas[i].style.display = "none"; // Se oculta si tiene suficiente stock
    }
  }
}

// NUEVA FUNCIÓN: Quitar filtros y volver a ver todo limpio
function mostrarTodos() {
  document.getElementById("buscar").value = ""; // Limpiamos el cuadro de texto
  actualizarInterfaz(); // Redibujamos todo normal
}