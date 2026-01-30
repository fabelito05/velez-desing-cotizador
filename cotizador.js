// SOLUCIÓN SIMPLIFICADA Y FUNCIONAL 100%

let items = [];
let itemId = 1;

// Guardar datos para la página 3
function guardarDatosParaVenta() {
    const datos = {
        cliente: document.getElementById('nombre').value,
        proyecto: document.getElementById('proyecto').value,
        email: document.getElementById('email').value,
        costoTotal: calcularTotalCosto(),
        items: [...items], // copia de los items
        fecha: new Date().toISOString()
    };
    
    // Guardar en localStorage para que la página 3 pueda leerlo
    localStorage.setItem('cotizacionVelezDesign', JSON.stringify(datos));
    return datos.costoTotal;
}

// Funciones básicas
function agregarItem() {
    const nombre = document.getElementById('item-nombre').value;
    const costo = document.getElementById('item-costo').value;
    const cantidad = document.getElementById('item-cantidad').value;
    
    if (!nombre || !costo || !cantidad) {
        alert('Completa todos los campos');
        return;
    }
    
    const item = {
        id: itemId++,
        nombre: nombre,
        costo: parseFloat(costo),
        cantidad: parseInt(cantidad),
        subtotal: parseFloat(costo) * parseInt(cantidad)
    };
    
    items.push(item);
    mostrarItems();
    calcularTotal();
    limpiarFormulario();
}

function mostrarItems() {
    const tbody = document.getElementById('lista-items');
    tbody.innerHTML = '';
    
    if (items.length === 0) {
        tbody.innerHTML = '<tr class="fila-vacia"><td colspan="6">No hay items agregados</td></tr>';
        return;
    }
    
    items.forEach((item, index) => {
        const fila = `<tr>
            <td>${item.id}</td>
            <td>${item.nombre}</td>
            <td>$${item.costo.toFixed(2)}</td>
            <td>${item.cantidad}</td>
            <td>$${item.subtotal.toFixed(2)}</td>
            <td>
                <button onclick="eliminarItem(${index})" class="btn-eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>`;
        tbody.innerHTML += fila;
    });
}

function eliminarItem(index) {
    if (confirm('¿Eliminar este item?')) {
        items.splice(index, 1);
        mostrarItems();
        calcularTotal();
    }
}

function calcularTotalCosto() {
    let total = 0;
    items.forEach(item => total += item.subtotal);
    return total;
}

function calcularTotal() {
    const total = calcularTotalCosto();
    
    document.getElementById('total').textContent = `$${total.toFixed(2)} USD`;
    document.getElementById('costo-total').textContent = `$${total.toFixed(2)} USD`;
    document.getElementById('res-cantidad-items').textContent = `${items.length} items`;
    
    // Info cliente
    const nombre = document.getElementById('nombre').value || '-';
    const proyecto = document.getElementById('proyecto').value || '-';
    document.getElementById('res-cliente').textContent = nombre;
    document.getElementById('res-proyecto').textContent = proyecto;
}

function limpiarFormulario() {
    document.getElementById('item-nombre').value = '';
    document.getElementById('item-costo').value = '';
    document.getElementById('item-cantidad').value = '1';
    document.getElementById('item-nombre').focus();
}

function limpiarTodo() {
    if (confirm('¿Limpiar toda la cotización?')) {
        items = [];
        itemId = 1;
        mostrarItems();
        calcularTotal();
        document.getElementById('nombre').value = '';
        document.getElementById('email').value = '';
        document.getElementById('proyecto').value = '';
    }
}

function irAPaginaVenta() {
    if (items.length === 0) {
        alert('Agrega al menos un item antes de continuar');
        return;
    }
    
    const nombreCliente = document.getElementById('nombre').value;
    if (!nombreCliente) {
        alert('Ingresa el nombre del cliente antes de continuar');
        document.getElementById('nombre').focus();
        return;
    }
    
    // Guardar datos y redirigir
    guardarDatosParaVenta();
    window.location.href = 'venta.html';
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    // Fecha
    const fecha = new Date().toLocaleDateString('es-ES');
    document.getElementById('res-fecha').textContent = fecha;
    
    // Eventos
    document.getElementById('btn-agregar-item').onclick = agregarItem;
    document.getElementById('btn-limpiar').onclick = limpiarTodo;
    document.getElementById('btn-continuar').onclick = irAPaginaVenta;
    
    // Enter para agregar
    ['item-nombre', 'item-costo', 'item-cantidad'].forEach(id => {
        document.getElementById(id).addEventListener('keypress', function(e) {
            if (e.key === 'Enter') agregarItem();
        });
    });
    
    // Actualizar info cliente
    document.getElementById('nombre').addEventListener('input', calcularTotal);
    document.getElementById('proyecto').addEventListener('input', calcularTotal);
    
    // Mostrar tabla vacía
    mostrarItems();
});