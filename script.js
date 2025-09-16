document.getElementById("reservaForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;

  document.getElementById("mensaje").textContent =
    `¡Gracias ${nombre}! Hemos recibido tu reserva al correo ${email}.`;

  document.getElementById("reservaForm").reset();
});
