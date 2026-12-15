// acessou elemento HTML por ID
let formNivel = document.getElementById("formNivel");
let cardDica = document.getElementById("cardDica");
let formPalpite = document.getElementById("formPalpite");
let resultadoPalavra = document.getElementById("resultadoPalavra");
let selectNivel = document.getElementById("selectNivel");

// Manipula elemento pela variável de acesso, com função de estilizar
cardDica.style.display = "none";
formPalpite.style.display = "none";
resultadoPalavra.style.display = "none";

let nivel;
function verificarNivel() {
    // condicional de acordo com o valor da op selecionada
    if (selectNivel.value === "1") {
        gameNivel1();
        nivel = 1;
    }
    // idem
    else if (selectNivel.value === "2") {
        alert("Nivel 2 selecionado");
        nivel = 2;
    }
    // idem
    else if (selectNivel.value === "3") {
        alert("Nivel 3 selecionado");
        nivel = 3;
    }
    // se não for nenhuma
    else {
        alert("Selecione um dos niveis");
    }
}

function gameNivel1() {
    // função acionada = deixa formNivel invisivel e mostra outros componentes
    formNivel.style.display = "none";
    cardDica.style.display = "block";
    formPalpite.style.display = "block";
    resultadoPalavra.style.display = "block";

    let dica = "Fruta amarela bastante consumida";
    //abaixo: inseriu elemneto html no elemento selecionado; concatenou com valor de uma variavel
    cardDica.innerHTML = '<div class="card-body"><h5 class="card-title">' + dica + '</h5></div>';
}

formPalpite.addEventListener("submit", function (event) {
    event.preventDefault(); // impede que a pag recarregue quando requisição for enviada
});

function verificarResposta() {
    if (nivel === 1) {
        let inputPalavra = document.getElementById("inputPalavra");
        // Condição de acordo com o valor digitado
        if (inputPalavra.value.toUpperCase() === "BANANA") {
            resultadoPalavra.innerHTML += '<div class="alert alert-success" role="alert">' + inputPalavra.value + '</div>';
        }
        else {
            resultadoPalavra.innerHTML += '<div class="alert alert-danger" role="alert">' + inputPalavra.value + '</div>'
        }
    }
    else if (nivel === 2) {
    }
    else if (nivel === 3) {

    }
}