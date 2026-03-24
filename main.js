const form = document.getElementById("formulario");
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;

    const tabela = document.getElementById("tabela-contatos");

    const linha = document.createElement("tr");

    linha.innerHTML = `
    <td>${nome}</td>
    <td>${telefone}</td>
    `;

    tabela.appendChild(linha);

    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
});