// CONFIGURACIÓN DE TU CUENTA
const MI_WHATSAPP = "56956154862"; // Reemplaza por tu número sin el +
const PAYPAL_LINK = "https://paypal.me/MiCartera0nline"; // Reemplaza por tu link de PayPal

const modal = document.getElementById('modalCompra');
const formVenta = document.getElementById('formVenta');
const packNombreTxt = document.getElementById('packNombre');
const packPrecioTxt = document.getElementById('packPrecio');

let packSeleccionado = "";
let precioSeleccionado = "";

// Función para abrir el modal con los datos del pack
function abrirModal(nombre, precio) {
    packSeleccionado = nombre;
    precioSeleccionado = precio;
    
    packNombreTxt.innerText = nombre;
    packPrecioTxt.innerText = `$${precio.toLocaleString('es-CL')} CLP`;
    
    modal.classList.add('modal-active');
}

function cerrarModal() {
    modal.classList.remove('modal-active');
}

// Escuchar cambios en el método de pago para mostrar/ocultar info
document.querySelectorAll('input[name="pago"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const infoBanco = document.getElementById('infoBanco');
        if (e.target.value === 'PayPal') {
            infoBanco.innerHTML = `<p class="font-bold text-blue-800">Serás redirigido a PayPal para completar el pago de forma segura.</p>`;
        } else {
            infoBanco.innerHTML = `
                <p class="font-bold text-slate-800 mb-1 text-xs">Datos de Transferencia (Cuenta RUT):</p>
                <p>Nombre: Juan Carlos Duran Marin</p>
                <p>RUT: 20.728.236-7</p>
                <p>Banco: BancoEstado (Cuenta RUT)</p>
                <p>Correo: juanduranmarin25@gmail.com</p>
            `;
        }
    });
});

// Manejar el envío del formulario
formVenta.addEventListener('submit', (e) => {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const whatsapp = document.getElementById('whatsapp').value;
    const email = document.getElementById('email').value;
    const metodo = document.querySelector('input[name="pago"]:checked').value;

    // Crear el mensaje para WhatsApp
    const mensaje = `*NUEVO PEDIDO ROBUXCHI* 🇨🇱%0A%0A` +
                    `*Pack:* ${packSeleccionado}%0A` +
                    `*Precio:* $${precioSeleccionado.toLocaleString('es-CL')}%0A` +
                    `*Usuario Roblox:* ${usuario}%0A` +
                    `*WhatsApp Cliente:* ${whatsapp}%0A` +
                    `*Email:* ${email}%0A` +
                    `*Método de Pago:* ${metodo}%0A%0A` +
                    `_Por favor, adjunte el comprobante de transferencia a continuación._`;

    // Si es PayPal, podrías abrir primero PayPal y luego avisar por WhatsApp, 
    // pero lo más profesional es enviar el mensaje de orden primero.
    
    if (metodo === 'PayPal') {
        window.open(PAYPAL_LINK, '_blank');
    }

    // Redirigir al WhatsApp del dueño de la tienda con los datos
    window.open(`https://wa.me/${MI_WHATSAPP}?text=${mensaje}`, '_blank');
    
    cerrarModal();
});

// Cerrar modal si se hace clic fuera del contenido
window.onclick = function(event) {
    if (event.target == modal) {
        cerrarModal();
    }
}