const totalCuentasEl = document.getElementById('totalCuentas');
const totalAhorroEl = document.getElementById('totalAhorro');
const totalCorrienteEl = document.getElementById('totalCorriente');
const totalSaldoEl = document.getElementById('totalSaldo');
const totalSaldoAhorroEl = document.getElementById('totalSaldoAhorro');
const totalSaldoCorrienteEl = document.getElementById('totalSaldoCorriente');
const promedioSaldoEl = document.getElementById('promedioSaldo');

function actualizarEstadisticas() {
    const stats = gestionarEstadisticas.obtenerEstadisticas();

    totalCuentasEl.textContent = stats.totalCuentas;
    totalAhorroEl.textContent = stats.totalAhorro;
    totalCorrienteEl.textContent = stats.totalCorriente;
    totalSaldoEl.textContent = stats.totalSaldo.toFixed(2);
    totalSaldoAhorroEl.textContent = stats.totalSaldoAhorro.toFixed(2);
    totalSaldoCorrienteEl.textContent = stats.totalSaldoCorriente.toFixed(2);
    promedioSaldoEl.textContent = stats.promedioSaldo.toFixed(2);
}