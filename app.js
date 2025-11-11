function registrarUsuario() {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();

    if (nombre === '' || apellido === '') {
        alert('Por favor, complete ambos campos.');
        return;
    }

    const nuevaFila = document.createElement('tr');
    const celdaNombre = document.createElement('td');
    celdaNombre.textContent = nombre;
    const celdaApellido = document.createElement('td');
    celdaApellido.textContent = apellido;

    nuevaFila.appendChild(celdaNombre);
    nuevaFila.appendChild(celdaApellido);

    document.getElementById('lista-usuarios').appendChild(nuevaFila);
    document.getElementById('formulario').reset();
}
