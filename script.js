const alunos = [];
const saida = document.getElementById("saida");

// Gera os 5 pares de campos (nome + nota) para o cadastro
const camposAlunos = document.getElementById("camposAlunos");
for (let i = 0; i < 5; i++) {
  camposAlunos.innerHTML += `
    <p>
      Aluno ${i + 1}:
      <input type="text" class="nome" placeholder="Nome">
      <input type="number" class="nota" placeholder="Nota" min="0" max="10">
    </p>
  `;
}

document.getElementById("btnCadastrar").addEventListener("click", cadastrarAlunos);
document.getElementById("btnListar").addEventListener("click", listarTodos);
document.getElementById("btnAprovados").addEventListener("click", mostrarAprovados);
document.getElementById("btnReprovados").addEventListener("click", mostrarReprovados);
document.getElementById("btnProcurar").addEventListener("click", procurarAluno);
document.getElementById("btnEncerrar").addEventListener("click", encerrar);
document.getElementById("btnReiniciar").addEventListener("click", reiniciar);

function cadastrarAlunos() {
  const nomes = document.querySelectorAll("#camposAlunos .nome");
  const notas = document.querySelectorAll("#camposAlunos .nota");

  for (let i = 0; i < nomes.length; i++) {
    alunos.push({
      nome: nomes[i].value,
      nota: parseFloat(notas[i].value)
    });
  }

  document.getElementById("cadastro").hidden = true;
  document.getElementById("menu").hidden = false;
  saida.textContent = "Alunos cadastrados! Escolha uma opção no menu.";
}

function listarTodos() {
  let texto = "--- Todos os alunos ---\n";
  for (let i = 0; i < alunos.length; i++) {
    texto += `${alunos[i].nome} - ${alunos[i].nota}\n`;
  }
  saida.textContent = texto;
}

function mostrarAprovados() {
  let texto = "--- Alunos aprovados ---\n";
  for (let i = 0; i < alunos.length; i++) {
    if (alunos[i].nota >= 7) {
      texto += `${alunos[i].nome} - ${alunos[i].nota}\n`;
    }
  }
  saida.textContent = texto;
}

function mostrarReprovados() {
  let texto = "--- Alunos reprovados ---\n";
  for (let i = 0; i < alunos.length; i++) {
    if (alunos[i].nota < 7) {
      texto += `${alunos[i].nome} - ${alunos[i].nota}\n`;
    } else {
      continue;
    }
  }
  saida.textContent = texto;
}

function procurarAluno() {
  const nomeBusca = document.getElementById("inputBusca").value;
  let encontrado = null;

  for (let i = 0; i < alunos.length; i++) {
    if (alunos[i].nome.toLowerCase() === nomeBusca.toLowerCase()) {
      encontrado = alunos[i];
      break;
    }
  }

  if (encontrado) {
    let situacao;
    switch (true) {
      case encontrado.nota >= 7:
        situacao = "Aprovado";
        break;
      default:
        situacao = "Reprovado";
    }

    saida.textContent =
      "Aluno encontrado!\n\n" +
      `Nome: ${encontrado.nome}\n` +
      `Nota: ${encontrado.nota}\n` +
      `Situação: ${situacao}`;
  } else {
    saida.textContent = "Aluno não encontrado.";
  }
}

function encerrar() {
  document.getElementById("menu").hidden = true;
  document.getElementById("btnReiniciar").hidden = false;
  saida.textContent = "Sistema encerrado.";
}

function reiniciar() {
  alunos.length = 0;

  const nomes = document.querySelectorAll("#camposAlunos .nome");
  const notas = document.querySelectorAll("#camposAlunos .nota");
  for (let i = 0; i < nomes.length; i++) {
    nomes[i].value = "";
    notas[i].value = "";
  }
  document.getElementById("inputBusca").value = "";

  document.getElementById("btnReiniciar").hidden = true;
  document.getElementById("cadastro").hidden = false;
  saida.textContent = "";
}
