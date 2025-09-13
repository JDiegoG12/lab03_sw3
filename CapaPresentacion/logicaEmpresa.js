const formEmpresa = document.getElementById('formEmpresa');
const empresaSelect = document.getElementById('empresaSelect');

formEmpresa.addEventListener('submit', e => {
    e.preventDefault();

    const nit = document.getElementById('nit').value;
    const nombre = document.getElementById('nombreEmpresa').value;
    const direccion = document.getElementById('direccion').value;
    
    const empresa = gestionarEmpresas.registrarEmpresa(nit, nombre, direccion);
    alert('Empresa registrada con NIT: ' + empresa.nit);
    
    //Actualizar el select con la nueva empresa
    const option = document.createElement('option');
    option.value = empresa.nit;
    option.textContent = `${empresa.nombre} ${empresa.direccion}`;
    empresaSelect.appendChild(option);

    formEmpresa.reset();
});