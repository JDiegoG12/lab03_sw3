class GestionarEstadisticas {
    constructor(gestionarCuentas) {
        this.gestionarCuentas = gestionarCuentas;
    }

    obtenerEstadisticas() {
        const cuentas = this.gestionarCuentas.listarCuentas();

        const totalCuentas = cuentas.length;
        const ahorro = cuentas.filter(c => c.tipo === "Ahorros");
        const corriente = cuentas.filter(c => c.tipo === "Corriente");

        const totalSaldo = cuentas.reduce((acc, c) => acc + parseFloat(c.saldo), 0);
        const totalSaldoAhorro = ahorro.reduce((acc, c) => acc + parseFloat(c.saldo), 0);
        const totalSaldoCorriente = corriente.reduce((acc, c) => acc + parseFloat(c.saldo), 0);

        const promedioSaldo = totalCuentas > 0 ? totalSaldo / totalCuentas : 0;

        return {
            totalCuentas,
            totalAhorro: ahorro.length,
            totalCorriente: corriente.length,
            totalSaldo,
            totalSaldoAhorro,
            totalSaldoCorriente,
            promedioSaldo
        };
    }
}

const gestionarEstadisticas = new GestionarEstadisticas(gestionarCuentas);