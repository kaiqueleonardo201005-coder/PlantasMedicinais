const campoPesquisa = document.getElementById("campoPesquisa");
const plantas = document.querySelectorAll(".planta");
const semResultados = document.getElementById("semResultados");

// Aplica Fonte 1 na turma e Fonte 6 em 20% (exceto Kaique e Mateus)
function aplicarFontesTurma() {
    const elegiveis = Array.from(plantas).filter(function (planta) {
        const aluno = planta.dataset.aluno;
        return aluno !== "Kaique" && aluno !== "Mateus";
    });

    // Embaralha a lista de alunos elegíveis
    for (let i = elegiveis.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [elegiveis[i], elegiveis[j]] = [elegiveis[j], elegiveis[i]];
    }

    // Calcula exatos 20% da turma elegível
    const quantidadeFonte6 = Math.round(elegiveis.length * 0.20);

    elegiveis.forEach(function (planta, index) {
        const spanAluno = planta.querySelector(".cabecalho-planta span");
        if (!spanAluno) return;

        // Remove as classes anteriores antes de aplicar as novas
        spanAluno.classList.remove("fonte-1", "fonte-6");

        if (index < quantidadeFonte6) {
            spanAluno.classList.add("fonte-6");
        } else {
            spanAluno.classList.add("fonte-1");
        }
    });
}

// Executa ao abrir a página
aplicarFontesTurma();

// Resortea a cada 5 minutos (5 * 60 segundos * 1000 milissegundos = 300.000 ms)
setInterval(aplicarFontesTurma, 5 * 60 * 1000);

campoPesquisa.addEventListener("input", function () {
    const pesquisa = campoPesquisa.value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    let encontrou = false;

    plantas.forEach(function (planta) {
        const nome = planta.dataset.planta
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        const aluno = planta.dataset.aluno
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        if (nome.includes(pesquisa) || aluno.includes(pesquisa)) {
            planta.style.display = "block";
            encontrou = true;
        } else {
            planta.style.display = "none";
            planta.classList.remove("aberta");
        }
    });

    semResultados.style.display = encontrou ? "none" : "block";
});

plantas.forEach(function (planta) {
    planta.addEventListener("click", function () {
        planta.classList.toggle("aberta");
    });
});