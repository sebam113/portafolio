// ===== Cambio de vista: cliente <-> reclutador =====
const btn = document.getElementById('btn-cambiar-vista');
const vistaCliente = document.getElementById('vista-cliente');
const vistaReclutador = document.getElementById('vista-reclutador');

// false = vista cliente (inicial), true = vista reclutador
let enVistaReclutador = false;

function actualizarVista() {
  if (enVistaReclutador) {
    vistaCliente.hidden = true;
    vistaReclutador.hidden = false;
    btn.textContent = 'Quiero hacer mi web';
  } else {
    vistaCliente.hidden = false;
    vistaReclutador.hidden = true;
    btn.textContent = 'Soy reclutador';
  }
}

btn.addEventListener('click', () => {
  enVistaReclutador = !enVistaReclutador;
  actualizarVista();
});

// Estado inicial
actualizarVista();