let contactos = JSON.parse(localStorage.getItem("contactos")) || [];

function guardarDatos() {
    localStorage.setItem("contactos", JSON.stringify(contactos));
}

function mostrarContactos() {

    let tabla = document.getElementById("listaContactos");
    tabla.innerHTML = "";

    contactos.forEach((contacto, index) => {

        tabla.innerHTML += `
<tr>
<td>${contacto.nombre}</td>
<td>${contacto.telefono}</td>
<td>
<button class="btn btn-danger btn-sm"
onclick="eliminarContacto(${index})">
Eliminar
</button>
</td>
</tr>
`;

    });

}

function agregarContacto() {

    let nombre = document.getElementById("nombre").value;
    let telefono = document.getElementById("telefono").value;

    if (nombre === "" || telefono === "") {
        alert("Debe completar los campos");
        return;
    }

    let nuevo = {
        nombre: nombre,
        telefono: telefono
    };

    contactos.push(nuevo);

    guardarDatos();

    mostrarContactos();

    document.getElementById("nombre").value = "";
    document.getElementById("telefono").value = "";

}

function eliminarContacto(index) {

    contactos.splice(index, 1);

    guardarDatos();

    mostrarContactos();

}

mostrarContactos();