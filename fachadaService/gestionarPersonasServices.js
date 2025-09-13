class GestionarPersonas{
    constructor(repo, gestionarEmpresas){
        this.repo = repo;
        this.gestionarEmpresas = gestionarEmpresas;
    }

    registrarPersona(nombre, apellido, empresaId){
        const id = this.repo.siguienteId();
        const empresa = gestionarEmpresas.buscarEmpresa(empresaId);
        if(!empresa) throw new Error("No existe la empresa");
        const persona = new Persona(id, nombre, apellido, empresa);
        this.repo.agregar(persona);
        return persona;
    }

    listarPersonas(){
        return this.repo.obtenerTodas();
    }

    buscarPersona(id){
        return this.repo.buscarPorId(id);
    }
}

const gestionarPersonas = new GestionarPersonas(personaRepo, gestionarEmpresas);