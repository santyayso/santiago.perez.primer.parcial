function obtenerCarrito() {
    return;
}

function cargarProductosCarrito(carrito, precioTotal) {
    let precioFinalHTML = document.getElementById("valor-final");
    let string = "";
    let tabla = document.getElementById("tabla-carrito");

    for (let i = 0; i < carrito.length; i++) {
        string += `
        <tr class="fila-header-carrito">
    <td class="celda-header-tabla-carrito">${carrito[i].nombre}</td>
    <td class="celda-header-tabla-carrito">${carrito[i].cantidad}</td>
    <td class="celda-header-tabla-carrito">${carrito[i].precio}</td>
    </tr>
    `;
    }

    tabla.innerHTML = `${string}`;
    precioFinalHTML.textContent = `El valor final a pagar es de: $${precioTotal}`


}

function limpiarCarrito() {

}
