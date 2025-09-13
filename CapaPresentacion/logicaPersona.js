const formPersona = document.getElementById('formPersona');
const personaSelect = document.getElementById('personaSelect');

formPersona.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = document.getElementById('nombrePersona').value;
    const apellido = document.getElementById('apellido').value;
    const EmpresaId = empresaSelect.value;
    try {
        const persona = gestionarPersonas.registrarPersona(nombre, apellido, EmpresaId);
        alert('Persona registrada con ID: ' + persona.id);
        //Actualizar el select con la nueva persona
        const optionP = document.createElement('option');
        optionP.value = persona.id;
        optionP.textContent = `${persona.nombre} ${persona.apellido}`;
        personaSelect.appendChild(optionP);

    } catch (error) {
        alert('Error al registrar persona: ' + error.message);
    }

    formPersona.reset();
});
