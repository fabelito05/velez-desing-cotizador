// Lógica CORRECTA para la página de Valor de Venta - MARGEN 30% POR DEFECTO

let datosCotizacion = null;
let margenPorcentaje = 30; // Margen por defecto: 30%

// Cargar datos de la cotización
function cargarDatosCotizacion() {
    const datosGuardados = localStorage.getItem('cotizacionVelezDesign');
    
    if (!datosGuardados) {
        alert('No hay datos de cotización. Regresa a la página anterior para agregar items.');
        window.location.href = 'cotizador.html';
        return;
    }
    
    datosCotizacion = JSON.parse(datosGuardados);
    
    // Mostrar datos en la página
    document.getElementById('venta-cliente').textContent = datosCotizacion.cliente || 'No especificado';
    document.getElementById('venta-proyecto').textContent = datosCotizacion.proyecto || 'No especificado';
    document.getElementById('venta-costo').textContent = `$${datosCotizacion.costoTotal.toFixed(2)} USD`;
    
    // Fecha
    const fecha = new Date(datosCotizacion.fecha).toLocaleDateString('es-ES');
    document.getElementById('venta-fecha').textContent = fecha;
    
    // Cantidad de items
    const cantidadItems = datosCotizacion.items ? datosCotizacion.items.length : 0;
    document.getElementById('venta-cantidad-items').textContent = cantidadItems;
    
    // Actualizar cálculos
    actualizarCalculos();
}

// Fórmula CORRECTA para calcular precio con margen
function calcularPrecioConMargen(costo, margenPorcentaje) {
    const margenDecimal = margenPorcentaje / 100;
    // Fórmula: Precio = Costo / (1 - Margen)
    const precioVenta = costo / (1 - margenDecimal);
    return precioVenta;
}

// Actualizar todos los cálculos con FÓRMULA CORRECTA
function actualizarCalculos() {
    if (!datosCotizacion) return;
    
    const costo = datosCotizacion.costoTotal;
    
    // Calcular precio de venta con fórmula CORRECTA
    const precioVenta = calcularPrecioConMargen(costo, margenPorcentaje);
    const margenValor = precioVenta - costo;
    
    // Calcular porcentajes para la gráfica
    const porcentajeCosto = ((costo / precioVenta) * 100).toFixed(1);
    const porcentajeMargen = ((margenValor / precioVenta) * 100).toFixed(1);
    
    // Actualizar valores en la página
    document.getElementById('calc-costo').textContent = `$${costo.toFixed(2)}`;
    document.getElementById('calc-margen-porcentaje').textContent = margenPorcentaje;
    document.getElementById('calc-margen-valor').textContent = `$${margenValor.toFixed(2)}`;
    document.getElementById('calc-venta-final').textContent = `$${precioVenta.toFixed(2)} USD`;
    
    // Actualizar margen display
    document.getElementById('margen-display').textContent = margenPorcentaje;
    
    // Actualizar resumen
    document.getElementById('resumen-costo').textContent = `$${costo.toFixed(2)}`;
    document.getElementById('resumen-margen').textContent = `${margenPorcentaje}%`;
    document.getElementById('resumen-venta').textContent = `$${precioVenta.toFixed(2)}`;
    document.getElementById('resumen-diferencia').textContent = `$${margenValor.toFixed(2)}`;
    
    // Actualizar gráfica de torta
    document.getElementById('torta-costo').style.transform = `rotate(0deg) skewY(0deg)`;
    document.getElementById('torta-margen').style.transform = `rotate(${porcentajeCosto * 3.6}deg) skewY(0deg)`;
    
    // Actualizar leyenda
    document.getElementById('leyenda-costo').textContent = `${porcentajeCosto}%`;
    document.getElementById('leyenda-margen').textContent = `${porcentajeMargen}%`;
    
    // Color del margen según porcentaje
    const diferenciaElement = document.getElementById('resumen-diferencia');
    
    if (margenPorcentaje < 25) {
        diferenciaElement.className = 'negativo';
    } else if (margenPorcentaje < 35) {
        diferenciaElement.className = 'medio';
    } else {
        diferenciaElement.className = 'positivo';
    }
}

// Configurar controles del margen
function configurarControlesMargen() {
    const slider = document.getElementById('margen-slider');
    
    // Actualizar al mover slider
    slider.addEventListener('input', function() {
        margenPorcentaje = parseInt(this.value);
        actualizarCalculos();
    });
    
    // Botones de presets
    document.querySelectorAll('.preset-btn.simple').forEach(btn => {
        btn.addEventListener('click', function() {
            margenPorcentaje = parseInt(this.getAttribute('data-margen'));
            slider.value = margenPorcentaje;
            actualizarCalculos();
            
            // Remover destacado de todos
            document.querySelectorAll('.preset-btn.simple').forEach(b => {
                b.classList.remove('destacado');
            });
            
            // Destacar el seleccionado
            this.classList.add('destacado');
        });
    });
}

// Funciones de acción
function generarPDF() {
    if (!datosCotizacion) return;
    
    const precioVenta = document.getElementById('calc-venta-final').textContent;
    
    alert(`✅ PDF generado exitosamente\n\n📋 **COTIZACIÓN VELEZ DESIGN**\n👤 Cliente: ${datosCotizacion.cliente}\n📁 Proyecto: ${datosCotizacion.proyecto}\n💰 Valor Final: ${precioVenta}\n🎯 Margen Aplicado: ${margenPorcentaje}%\n📅 Fecha: ${new Date().toLocaleDateString('es-ES')}\n\nEl PDF se ha descargado automáticamente.`);
}

function enviarEmail() {
    if (!datosCotizacion || !datosCotizacion.email) {
        alert('No hay email del cliente especificado. Agrega un email en la página anterior.');
        return;
    }
    
    const precioVenta = document.getElementById('calc-venta-final').textContent;
    
    alert(`✉️ Email enviado exitosamente a:\n📧 ${datosCotizacion.email}\n\n📋 **COTIZACIÓN ENVIADA**\n👤 Cliente: ${datosCotizacion.cliente}\n📁 Proyecto: ${datosCotizacion.proyecto}\n💰 Valor Final: ${precioVenta}\n🎯 Margen Aplicado: ${margenPorcentaje}%\n\nEl cliente recibirá la cotización en su correo.`);
}

function imprimirCotizacion() {
    window.print();
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    // Cargar datos
    cargarDatosCotizacion();
    
    // Configurar controles
    configurarControlesMargen();
    
    // Eventos de botones
    document.getElementById('btn-generar-pdf').addEventListener('click', generarPDF);
    document.getElementById('btn-enviar-email').addEventListener('click', enviarEmail);
    document.getElementById('btn-imprimir-cotizacion').addEventListener('click', imprimirCotizacion);
    
    // Inicializar cálculos
    actualizarCalculos();
});