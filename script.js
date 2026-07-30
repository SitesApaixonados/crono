let dataSalva = localStorage.getItem('dataReset');
let dataReferencia;

if (dataSalva) {
    dataReferencia = new Date(dataSalva);
} else {
    dataReferencia = new Date(2026, 6, 29, 2, 0, 0);
}

function tempoPassado(data) {
    const agora = new Date();
    const diferenca = agora - data;

    const segundos = Math.floor(diferenca / 1000) % 60;
    const minutos = Math.floor(diferenca / (1000 * 60)) % 60;
    const horas = Math.floor(diferenca / (1000 * 60 * 60)) % 24;
    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    return `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos`;
}

function atualizarTempo() {
    document.getElementById("tempo").textContent = tempoPassado(dataReferencia);
}

atualizarTempo();
setInterval(atualizarTempo, 1000);

function novaData() {
    dataReferencia = new Date();

    localStorage.setItem('dataReset', dataReferencia.toISOString());
    
    atualizarTempo();
}