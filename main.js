const botoes = document.querySelectorAll(".botao");
const textos = document.querySelectorAll(".aba-conteudo");

/* CONTROLE DAS ABAS */
botoes.forEach((botao, i) => {
    botao.addEventListener("click", () => {
        botoes.forEach(btn => btn.classList.remove("ativo"));
        textos.forEach(txt => txt.classList.remove("ativo"));

        botao.classList.add("ativo");
        textos[i].classList.add("ativo");
    });
});


/* ========= CRONÔMETROS ========= */

/* COLOQUE AQUI SUAS DATAS OBJETIVO */
const tempos = [
    new Date("2027-02-03T00:00:00"), // Objetivo 1
    new Date("2033-11-30T00:00:00"), // Objetivo 2
    new Date("2032-10-15T00:00:00"), // Objetivo 3
    new Date("2027-09-01T00:00:00")  // Objetivo 4
];

function calculaTempo(tempoObjetivo) {
    const agora = new Date();
    const diferenca = tempoObjetivo - agora;

    if (diferenca <= 0) {
        return [0, 0, 0, 0];
    }

    let segundos = Math.floor(diferenca / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60);
    let dias = Math.floor(horas / 24);

    segundos %= 60;
    minutos %= 60;
    horas %= 24;

    return [dias, horas, minutos, segundos];
}

function formatar(numero) {
    return numero < 10 ? "0" + numero : numero;
}

function atualizaCronometro() {
    tempos.forEach((tempo, i) => {
        const [dias, horas, minutos, segundos] = calculaTempo(tempo);

        document.getElementById(`dias${i}`).textContent = formatar(dias);
        document.getElementById(`horas${i}`).textContent = formatar(horas);
        document.getElementById(`min${i}`).textContent = formatar(minutos);
        document.getElementById(`seg${i}`).textContent = formatar(segundos);
    });
}

function comecaCronometro() {
    atualizaCronometro();
    setInterval(atualizaCronometro, 1000);
}

comecaCronometro();
