var regras = document.getElementsByClassName("regras")[0];

function mostraregras() {
    regras.style.display = "flex";
}

function fecharregras() {
    regras.style.display = "none";
}

var jogo = document.getElementsByClassName("jogo")[0];

var selecao = document.getElementsByClassName("gameplay")[0];

var test = document.getElementsByClassName("test")[0];

var test1 = document.getElementsByClassName("test1")[0];

var pedra = document.getElementsByClassName("conteiner-pedra")[0];

var papel = document.getElementsByClassName("conteiner-papel")[0];

var tesoura = document.getElementsByClassName("conteiner-tesoura")[0];

var lagarto = document.getElementsByClassName("conteiner-lagarto")[0];

var spock = document.getElementsByClassName("conteiner-spock")[0];

var resultado = document.getElementsByClassName("result")[0];

var pontuacao = document.getElementsByClassName("pontuacao")[0];

var playAgain = document.getElementsByClassName("fim")[0];

var buttonRegras = document.getElementsByClassName("regras-button")[0];


var refs = [
    pedra,
    papel,
    tesoura,
    lagarto,
    spock
];

var score = 0;
function jogar(escolha) {

    jogo.style.cssText =
        "animation: opacidade 0.5s linear; animation-direction: reverse;";

    setTimeout(() => {

        jogo.style.display = "none";

    }, 500);

    setTimeout(() => {

        selecao.style.display = "flex";

    }, 500);

    selecao.style.cssText =
        "animation: opacidade 1s linear;";

    buttonRegras.style.display = "none";


    var player =
        document.getElementsByClassName(
            "conteiner-" + escolha
        )[0];

    var playerButton =
        player.querySelector("button");

    test.innerHTML =
        playerButton.outerHTML;

    test.value =
        playerButton.value;


    var random =
        Math.floor(Math.random() * refs.length);

    var house =
        refs[random];

    var houseButton =
        house.querySelector("button");

    test1.innerHTML =
        houseButton.outerHTML;

    test1.value =
        houseButton.value;


    setTimeout(() => {

        Resolucao();

    }, 500);
}

function Resolucao() {
    if (

        (test.value == "tesoura" &&
            (test1.value == "papel" ||
             test1.value == "lagarto"))

        ||

        (test.value == "papel" &&
            (test1.value == "pedra" ||
             test1.value == "spock"))

        ||

        (test.value == "pedra" &&
            (test1.value == "tesoura" ||
             test1.value == "lagarto"))

        ||

        (test.value == "lagarto" &&
            (test1.value == "papel" ||
             test1.value == "spock"))

        ||

        (test.value == "spock" &&
            (test1.value == "pedra" ||
             test1.value == "tesoura"))

    ) {

        resultado.innerHTML =
            "Você Ganhou!";

        score += 1;

        pontuacao.innerHTML =
            score;

        test.style.cssText =
            "animation: luzDeFundo 1.5s ease infinite;";
    }

    else if (
        test.value == test1.value
    ) {

        resultado.innerHTML =
            "Empate";

        test.style.cssText =
            "animation: luzDeFundo 1.5s ease infinite;";

        test1.style.cssText =
            "animation: luzDeFundo 1.5s ease infinite;";
    }

    else {

        resultado.innerHTML =
            "Você Perdeu!";

        test1.style.cssText =
            "animation: luzDeFundo 1.5s ease infinite;";
    }

    playAgain.style.display =
        "flex";
}


function reset() {

    jogo.style.display =
        "grid";

    selecao.style.display =
        "none";

    resultado.innerHTML =
        "";

    playAgain.style.display =
        "none";

    test.innerHTML =
        "";

    test1.innerHTML =
        "";

    test.style.cssText =
        "";

    test1.style.cssText =
        "";

    jogo.style.cssText =
        "";

    buttonRegras.style.display =
        "block";
}