let cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];

// ELEMENTOS
const pages = document.querySelectorAll(".page");
const menuItems = document.querySelectorAll(".menu-item");
const listaCadastros = document.getElementById("listaCadastros");
const totalCadastros = document.getElementById("totalCadastros");
const ativos = document.getElementById("ativos");
const inativos = document.getElementById("inativos");
const ultimoCadastro = document.getElementById("ultimoCadastro");

// ================= NAVEGAÇÃO =================

function navegar(pagina, botao) {
    pages.forEach(p => p.classList.remove("active"));
    menuItems.forEach(b => b.classList.remove("active"));

    const page = document.getElementById(pagina);
    if (page) page.classList.add("active");
    if (botao) botao.classList.add("active");

    if (pagina === "dashboard") atualizarDashboard();
    if (pagina === "lista") listarCadastros();
}

// ================= CADASTRO =================

function salvarCadastro() {
    const nome = document.getElementById("nome").value.trim();
    const ddd = document.getElementById("ddd").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const nascimento = document.getElementById("nascimento").value;
    const status = document.getElementById("status").value;
    const indiceEdicao = document.getElementById("indiceEdicao").value;

    if (!nome) {
        alert("Digite o nome!");
        return;
    }

    if (!ddd || ddd.length !== 2) {
        alert("Digite um DDD válido!");
        return;
    }

    if (!telefone) {
        alert("Digite o telefone!");
        return;
    }

    const telefoneCompleto = `(${ddd}) ${telefone}`;

    const cadastro = {
        nome,
        telefone: telefoneCompleto,
        nascimento,
        status
    };

    if (indiceEdicao !== "") {
        cadastros[Number(indiceEdicao)] = cadastro;
        document.getElementById("indiceEdicao").value = "";
    } else {
        cadastros.push(cadastro);
    }

    localStorage.setItem("cadastros", JSON.stringify(cadastros));
    listarCadastros();
    atualizarDashboard();
    limparForm();
    alert("Cadastro salvo com sucesso!");
}

// ================= LISTAGEM =================

function listarCadastros() {
    listaCadastros.innerHTML = "";

    cadastros.forEach((c, i) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${c.nome}</td>
            <td>${c.telefone}</td>
            <td>${formatarData(c.nascimento)}</td>
            <td>${c.status}</td>
            <td>
                <button class="edit" onclick="editarCadastro(${i})">Editar</button>
                <button class="delete" onclick="excluirCadastro(${i})">Excluir</button>
            </td>
        `;
        listaCadastros.appendChild(row);
    });
}

// ================= EDIÇÃO / EXCLUSÃO =================

function editarCadastro(i) {
    const c = cadastros[i];

    document.getElementById("nome").value = c.nome;

    // Separar DDD e telefone ao editar
    const match = c.telefone.match(/\((\d{2})\)\s*(.*)/);
    if (match) {
        document.getElementById("ddd").value = match[1];
        document.getElementById("telefone").value = match[2];
    } else {
        document.getElementById("ddd").value = "";
        document.getElementById("telefone").value = c.telefone;
    }

    document.getElementById("nascimento").value = c.nascimento;
    document.getElementById("status").value = c.status;
    document.getElementById("indiceEdicao").value = i;

    navegar("cadastro");
}

function excluirCadastro(i) {
    if (!confirm("Deseja excluir este cadastro?")) return;

    cadastros.splice(i, 1);
    localStorage.setItem("cadastros", JSON.stringify(cadastros));
    listarCadastros();
    atualizarDashboard();
}

// ================= DASHBOARD =================

function atualizarDashboard() {
    const total = cadastros.length;

    totalCadastros.textContent = total;
    ativos.textContent = cadastros.filter(c => c.status === "Ativo").length;
    inativos.textContent = cadastros.filter(c => c.status === "Inativo").length;
    ultimoCadastro.textContent = total ? cadastros[total - 1].nome : "—";

    const base = total || 1;
    document.getElementById("barraAtivos").style.width =
        (ativos.textContent / base) * 100 + "%";
    document.getElementById("barraInativos").style.width =
        (inativos.textContent / base) * 100 + "%";
}

// ================= UTILITÁRIOS =================

function formatarData(data) {
    if (!data) return "";
    const d = new Date(data);
    return `${String(d.getDate()).padStart(2, "0")}/${String(
        d.getMonth() + 1
    ).padStart(2, "0")}/${d.getFullYear()}`;
}

function limparForm() {
    document.getElementById("nome").value = "";
    document.getElementById("ddd").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("nascimento").value = "";
    document.getElementById("status").value = "Ativo";
}

// ================= TEMA =================

function alternarTema() {
    document.body.classList.toggle("dark");
}

// ================= MENU =================

function toggleSubmenu(id) {
    const submenu = document.getElementById(id);
    const arrow = submenu.previousElementSibling.querySelector(".submenu-arrow");
    submenu.classList.toggle("show");
    arrow.classList.toggle("rotated");
}

// ================= INICIALIZAÇÃO =================

listarCadastros();
atualizarDashboard();
navegar("cadastro");





