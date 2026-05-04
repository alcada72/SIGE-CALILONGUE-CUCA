/**
 * SISTEMA DE GESTÃO ESCOLAR
 * script.js — Lógica central, dados e controle de acesso
 */

"use strict";

// ============================================================
// BANCO DE DADOS SIMULADO (LocalStorage)
// ============================================================

const DB = {
  /** Retorna todos os dados ou valor default */
  get(key, defaultVal = []) {
    try {
      const v = localStorage.getItem("sge_" + key);
      return v ? JSON.parse(v) : defaultVal;
    } catch {
      return defaultVal;
    }
  },
  /** Salva dados */
  set(key, value) {
    localStorage.setItem("sge_" + key, JSON.stringify(value));
  },
  /** Inicializa dados demo se necessário */
  init() {
    if (this.get("initialized", false)) return;

    // ── Usuários ──
    this.set("users", [
      {
        id: "u1",
        nome: "Carlos Mendes",
        email: "admin@escola.com",
        senha: "1234",
        tipo: "admin",
        avatar: "CM",
        ativo: true,
      },
      {
        id: "u2",
        nome: "Profª Ana Paula",
        email: "ana@escola.com",
        senha: "1234",
        tipo: "professor",
        avatar: "AP",
        ativo: true,
        disciplinas: ["d1", "d2"],
        turmas: ["t1", "t2"],
      },
      {
        id: "u3",
        nome: "Prof. Roberto Lima",
        email: "roberto@escola.com",
        senha: "1234",
        tipo: "professor",
        avatar: "RL",
        ativo: true,
        disciplinas: ["d3", "d4"],
        turmas: ["t1", "t3"],
      },
      {
        id: "u4",
        nome: "Julia Ferreira",
        email: "julia@escola.com",
        senha: "1234",
        tipo: "aluno",
        avatar: "JF",
        ativo: true,
        turma: "t1",
        matricula: "2024001",
      },
      {
        id: "u5",
        nome: "Pedro Alves",
        email: "pedro@escola.com",
        senha: "1234",
        tipo: "aluno",
        avatar: "PA",
        ativo: true,
        turma: "t1",
        matricula: "2024002",
      },
      {
        id: "u6",
        nome: "Mariana Costa",
        email: "mariana@escola.com",
        senha: "1234",
        tipo: "aluno",
        avatar: "MC",
        ativo: true,
        turma: "t2",
        matricula: "2024003",
      },
      {
        id: "u7",
        nome: "Lucas Souza",
        email: "lucas@escola.com",
        senha: "1234",
        tipo: "aluno",
        avatar: "LS",
        ativo: true,
        turma: "t2",
        matricula: "2024004",
      },
      {
        id: "u8",
        nome: "Fernanda Nunes",
        email: "fernanda@escola.com",
        senha: "1234",
        tipo: "aluno",
        avatar: "FN",
        ativo: true,
        turma: "t3",
        matricula: "2024005",
      },
    ]);

    // ── Turmas ──
    this.set("turmas", [
      {
        id: "t1",
        nome: "1º Ano A",
        serie: "1º Ano",
        turno: "Manhã",
        sala: "101",
        ano: 2024,
      },
      {
        id: "t2",
        nome: "2º Ano B",
        serie: "2º Ano",
        turno: "Tarde",
        sala: "205",
        ano: 2024,
      },
      {
        id: "t3",
        nome: "3º Ano A",
        serie: "3º Ano",
        turno: "Manhã",
        sala: "302",
        ano: 2024,
      },
    ]);

    // ── Disciplinas ──
    this.set("disciplinas", [
      {
        id: "d1",
        nome: "Matemática",
        codigo: "MAT",
        cargaHoraria: 120,
        professorId: "u2",
      },
      {
        id: "d2",
        nome: "Português",
        codigo: "PORT",
        cargaHoraria: 120,
        professorId: "u2",
      },
      {
        id: "d3",
        nome: "História",
        codigo: "HIS",
        cargaHoraria: 80,
        professorId: "u3",
      },
      {
        id: "d4",
        nome: "Geografia",
        codigo: "GEO",
        cargaHoraria: 80,
        professorId: "u3",
      },
      {
        id: "d5",
        nome: "Biologia",
        codigo: "BIO",
        cargaHoraria: 80,
        professorId: "u3",
      },
    ]);

    // ── Notas ──
    this.set("notas", [
      // Julia - t1
      {
        id: "n1",
        alunoId: "u4",
        disciplinaId: "d1",
        turmaId: "t1",
        bim1: 8.5,
        bim2: 7.0,
        bim3: 9.0,
        bim4: 8.0,
      },
      {
        id: "n2",
        alunoId: "u4",
        disciplinaId: "d2",
        turmaId: "t1",
        bim1: 9.0,
        bim2: 8.5,
        bim3: 8.0,
        bim4: 9.5,
      },
      {
        id: "n3",
        alunoId: "u4",
        disciplinaId: "d3",
        turmaId: "t1",
        bim1: 7.5,
        bim2: 8.0,
        bim3: 7.0,
        bim4: 8.5,
      },
      // Pedro - t1
      {
        id: "n4",
        alunoId: "u5",
        disciplinaId: "d1",
        turmaId: "t1",
        bim1: 6.0,
        bim2: 7.5,
        bim3: 6.5,
        bim4: 7.0,
      },
      {
        id: "n5",
        alunoId: "u5",
        disciplinaId: "d2",
        turmaId: "t1",
        bim1: 7.0,
        bim2: 6.5,
        bim3: 7.5,
        bim4: 8.0,
      },
      // Mariana - t2
      {
        id: "n6",
        alunoId: "u6",
        disciplinaId: "d1",
        turmaId: "t2",
        bim1: 9.5,
        bim2: 9.0,
        bim3: 9.5,
        bim4: 10.0,
      },
      {
        id: "n7",
        alunoId: "u6",
        disciplinaId: "d4",
        turmaId: "t2",
        bim1: 8.0,
        bim2: 8.5,
        bim3: 8.0,
        bim4: 8.5,
      },
      // Lucas - t2
      {
        id: "n8",
        alunoId: "u7",
        disciplinaId: "d1",
        turmaId: "t2",
        bim1: 5.0,
        bim2: 6.0,
        bim3: 5.5,
        bim4: 6.5,
      },
    ]);

    // ── Horários ──
    this.set("horarios", [
      { turmaId: "t1", dia: "Segunda", aula: "07:30", disciplinaId: "d1" },
      { turmaId: "t1", dia: "Segunda", aula: "08:20", disciplinaId: "d2" },
      { turmaId: "t1", dia: "Terça", aula: "07:30", disciplinaId: "d3" },
      { turmaId: "t1", dia: "Quarta", aula: "07:30", disciplinaId: "d1" },
      { turmaId: "t1", dia: "Quinta", aula: "07:30", disciplinaId: "d2" },
      { turmaId: "t1", dia: "Sexta", aula: "07:30", disciplinaId: "d4" },
      { turmaId: "t2", dia: "Segunda", aula: "13:00", disciplinaId: "d1" },
      { turmaId: "t2", dia: "Terça", aula: "13:00", disciplinaId: "d4" },
      { turmaId: "t2", dia: "Quarta", aula: "13:00", disciplinaId: "d2" },
      { turmaId: "t2", dia: "Quinta", aula: "13:00", disciplinaId: "d3" },
      { turmaId: "t3", dia: "Segunda", aula: "07:30", disciplinaId: "d5" },
      { turmaId: "t3", dia: "Quarta", aula: "07:30", disciplinaId: "d3" },
    ]);

    // ── Presença ──
    this.set("presenca", []);
    this.set("notificacoes", [
      {
        id: "nt1",
        mensagem: "Planificações de Matemática disponíveis para consulta.",
        data: "2024-09-01T10:00:00Z",
        para: "professores",
      },
      {
        id: "nt1",
        mensagem: "Inicio das aulas do 2º semestre no dia 5 de setembro.",
        data: "2024-09-01T10:00:00Z",
        para: "todos",
      },
      {
        id: "nt1",
        mensagem: "Reunião de pais na próxima quinta-feira às 18h.",
        data: "2024-09-01T10:00:00Z",
        para: "alunos",
      },
    ]);

    this.set("pagamentos", [
      {
        id: "pg1",
        alunoId: "u4",
        trimestre: "1º trimestre",
        turmaId: "t1",
        data: new Date().toISOString(),
      },
      {
        id: "pg2",
        alunoId: "u8",
        trimestre: "1º trimestre",
        turmaId: "t1",
        data: new Date().toISOString(),
      },
      {
        id: "pg3",
        alunoId: "u2",
        turmaId: "t1",
        trimestre: "1º trimestre",
        data: new Date().toISOString(),
      },
    ]);

    this.set("initialized", true);
    console.log("[SGE] Dados inicializados.");
  },
};

// ============================================================
// AUTENTICAÇÃO & SESSÃO
// ============================================================

const Auth = {
  /** Login — retorna { ok, user, error } */
  login(email, senha) {
    const users = DB.get("users");
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha,
    );
    if (!user) return { ok: false, error: "E-mail ou senha incorretos." };
    if (!user.ativo) return { ok: false, error: "Usuário desativado." };
    sessionStorage.setItem(
      "sge_session",
      JSON.stringify({ id: user.id, tipo: user.tipo }),
    );
    return { ok: true, user };
  },

  logout() {
    sessionStorage.removeItem("sge_session");
    window.location.href = "login.html";
  },

  /** Retorna o usuário logado ou null */
  current() {
    try {
      const s = sessionStorage.getItem("sge_session");
      if (!s) return null;
      const { id } = JSON.parse(s);
      const users = DB.get("users");
      return users.find((u) => u.id === id) || null;
    } catch {
      return null;
    }
  },

  /** Verifica permissão — redireciona se não autorizado */
  require(tipo) {
    const user = this.current();
    if (!user) {
      window.location.href = "login.html";
      return null;
    }
    if (Array.isArray(tipo) ? !tipo.includes(user.tipo) : user.tipo !== tipo) {
      window.location.href = dashboardFor(user.tipo);
      return null;
    }
    return user;
  },
};

function dashboardFor(tipo) {
  if (tipo === "admin") return "dashboard-admin.html";
  if (tipo === "professor") return "dashboard-professor.html";
  return "dashboard-estudante.html";
}

// ============================================================
// HELPERS / UTILS
// ============================================================

const genId = () => Math.random().toString(36).slice(2, 9);

function media(notas) {
  if (!notas) return null;
  const vals = [notas.bim1, notas.bim2, notas.bim3, notas.bim4].filter(
    (v) => v !== null && v !== undefined && v !== "",
  );
  if (!vals.length) return null;
  return vals.reduce((a, b) => a + Number(b), 0) / vals.length;
}

function gradeClass(m) {
  if (m === null || m === undefined) return "grade-none";
  if (m >= 8) return "grade-a";
  if (m >= 6) return "grade-b";
  if (m >= 5) return "grade-c";
  return "grade-d";
}

function fmtNota(n) {
  if (n === null || n === undefined || n === "") return "—";
  return Number(n).toFixed(1);
}

function fmtMedia(m) {
  if (m === null || m === undefined) return "—";
  return Number(m).toFixed(2);
}

function toast(msg, type = "success", dur = 3000) {
  const c =
    document.getElementById("toastContainer") ||
    (() => {
      const el = document.createElement("div");
      el.id = "toastContainer";
      el.className = "toast-container";
      document.body.appendChild(el);
      return el;
    })();
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  const icons = { success: "✅", danger: "❌", info: "ℹ️", warning: "⚠️" };
  t.innerHTML = `<span>${icons[type] || "🔔"}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => t.remove(), dur);
}

function openModal(id) {
  document.getElementById(id)?.classList.add("open");
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove("open");
}

/** Filtra lista por texto nos campos */
function filterList(list, text, fields) {
  if (!text) return list;
  const q = text.toLowerCase();
  return list.filter((item) =>
    fields.some((f) =>
      String(item[f] || "")
        .toLowerCase()
        .includes(q),
    ),
  );
}

// Fecha modal clicando no overlay
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    e.target.classList.remove("open");
  }
});

// ============================================================
// INICIALIZAÇÃO GLOBAL
// ============================================================
DB.init();

// ============================================================
// ██████  LOGIN PAGE
// ============================================================

if (document.body.dataset.page === "login") {
  // Se já logado, redireciona
  const logged = Auth.current();
  if (logged) window.location.href = dashboardFor(logged.tipo);

  const form = document.getElementById("loginForm");
  const errEl = document.getElementById("loginError");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const senha = document.getElementById("loginSenha").value;
    const result = Auth.login(email, senha);
    if (result.ok) {
      window.location.href = dashboardFor(result.user.tipo);
    } else {
      errEl.textContent = result.error;
      errEl.classList.add("show");
    }
  });

  // Clique nas contas demo
  document.querySelectorAll(".demo-item").forEach((el) => {
    el.addEventListener("click", () => {
      document.getElementById("loginEmail").value = el.dataset.email;
      document.getElementById("loginSenha").value = el.dataset.senha;
      errEl.classList.remove("show");
    });
  });
}

// ============================================================
// ██████  DASHBOARD ADMIN
// ============================================================

if (document.body.dataset.page === "admin") {
  const user = Auth.require("admin");
  if (user) initAdmin(user);
}

function initAdmin(user) {
  // Topbar / sidebar user info
  document.getElementById("userNameDisplay").textContent = user.nome;
  document.getElementById("userAvatarDisplay").textContent = user.avatar;
  document
    .querySelectorAll(".user-name")
    .forEach((el) => (el.textContent = user.nome));
  document
    .querySelectorAll(".user-role")
    .forEach((el) => (el.textContent = "Administrador"));
  document
    .querySelectorAll(".user-avatar")
    .forEach((el) => (el.textContent = user.avatar));

  // Navegação lateral
  setupNav("admin");

  // Carrega painel inicial
  showPanel("dashboard");

  document
    .getElementById("btnLogout")
    .addEventListener("click", () => Auth.logout());
}

// ── Navegação ──
function setupNav(role) {
  document.querySelectorAll(".nav-item[data-panel]").forEach((item) => {
    item.addEventListener("click", () => {
      const panel = item.dataset.panel;
      showPanel(panel);
      document
        .querySelectorAll(".nav-item")
        .forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
    });
  });
}

function showPanel(id) {
  document
    .querySelectorAll(".panel")
    .forEach((p) => p.classList.remove("active"));
  const el = document.getElementById("panel-" + id);
  if (el) {
    el.classList.add("active");
    renderPanel(id);
  }
  document.getElementById("topbarTitle").textContent = panelTitle(id);
}

function panelTitle(id) {
  const titles = {
    dashboard: "Dashboard",
    usuarios: "Usuários",
    turmas: "Turmas",
    disciplinas: "Disciplinas",
    notas: "Notas por Turma",
    relatorios: "Relatórios",
    meupainel: "Meu Painel",
    minhasturmas: "Minhas Turmas",
    lancarnotas: "Lançar Notas",
    minhasnotas: "Minhas Notas",
    horario: "Horário",
    perfil: "Meu Perfil",
    presenca: "Presença",
    atividades: "Gerenciar Actividades",
    propinas: "Gestor dos pagamentos das comparticipações",
  };
  return titles[id] || id;
}

function renderPanel(id) {
  const fns = {
    dashboard: renderDashboardAdmin,
    usuarios: renderUsuarios,
    turmas: renderTurmas,
    disciplinas: renderDisciplinas,
    notas: renderNotasAdmin,
    relatorios: renderRelatorios,
  };
  fns[id]?.();
}

// ── Dashboard Admin ──
function renderDashboardAdmin() {
  const users = DB.get("users");
  const turmas = DB.get("turmas");
  const disciplinas = DB.get("disciplinas");
  const notas = DB.get("notas");

  setInner("stat-alunos", users.filter((u) => u.tipo === "aluno").length);
  setInner(
    "stat-professores",
    users.filter((u) => u.tipo === "professor").length,
  );
  setInner("stat-turmas", turmas.length);
  setInner("stat-disciplinas", disciplinas.length);

  // Tabela recente de usuários
  const tbody = document.getElementById("tbl-recentes");
  if (tbody) {
    tbody.innerHTML = users
      .slice(0, 6)
      .map(
        (u) => `
      <tr>
        <td><strong>${u.nome}</strong></td>
        <td>${u.email}</td>
        <td><span class="tag tag-${u.tipo === "admin" ? "admin" : u.tipo === "professor" ? "prof" : "aluno"}">${u.tipo}</span></td>
        <td><span class="tag ${u.ativo ? "tag-success" : "tag-danger"}">${u.ativo ? "Ativo" : "Inativo"}</span></td>
      </tr>`,
      )
      .join("");
  }
}

function setInner(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// ── Usuários ──
let userSearch = "";
function renderUsuarios() {
  const users = DB.get("users");
  const turmas = DB.get("turmas");
  const disciplinas = DB.get("disciplinas");
  const filtered = filterList(users, userSearch, ["nome", "email", "tipo"]);

  const tbody = document.getElementById("tbl-usuarios");
  if (!tbody) return;

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="padding:32px;color:var(--text-light)">Nenhum usuário encontrado.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((u) => {
      const extra =
        u.tipo === "aluno"
          ? turmas.find((t) => t.id === u.turma)?.nome || "—"
          : u.tipo === "professor"
            ? (u.disciplinas || [])
                .map((d) => disciplinas.find((x) => x.id === d)?.codigo || d)
                .join(", ") || "—"
            : "Todos";

      return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="user-avatar" style="width:32px;height:32px;font-size:.8rem;flex-shrink:0">${u.avatar}</div>
          <div><strong>${u.nome}</strong></div>
        </div>
      </td>
      <td class="text-mono" style="font-size:.82rem">${u.email}</td>
      <td><span class="tag tag-${u.tipo === "admin" ? "admin" : u.tipo === "professor" ? "prof" : "aluno"}">${u.tipo}</span></td>
      <td style="font-size:.82rem">${extra}</td>
      <td><span class="tag ${u.ativo ? "tag-success" : "tag-danger"}">${u.ativo ? "Ativo" : "Inativo"}</span></td>
      <td>
        <div class="actions">
          <button class="btn btn-outline btn-sm btn-icon" onclick="editarUsuario('${u.id}')" title="Editar">✏️</button>
          <button class="btn btn-sm btn-icon" style="background:rgba(231,76,60,.1);color:var(--danger);border:1px solid rgba(231,76,60,.2)" onclick="excluirUsuario('${u.id}')" title="Excluir">🗑️</button>
        </div>
      </td>
    </tr>`;
    })
    .join("");
}

document.addEventListener("input", (e) => {
  if (e.target.id === "searchUsuarios") {
    userSearch = e.target.value;
    renderUsuarios();
  }
  if (e.target.id === "searchTurmas") renderTurmas();
});

function abrirModalUsuario(id = null) {
  const modal = document.getElementById("modalUsuario");
  if (!modal) return;
  const turmas = DB.get("turmas");
  const disciplinas = DB.get("disciplinas");

  // Preenche selects
  const selTurma = modal.querySelector("#campo-turma");
  const selDisc = modal.querySelector("#campo-disciplinas");
  if (selTurma)
    selTurma.innerHTML = turmas
      .map((t) => `<option value="${t.id}">${t.nome}</option>`)
      .join("");
  if (selDisc)
    selDisc.innerHTML = disciplinas
      .map((d) => `<option value="${d.id}">${d.nome}</option>`)
      .join("");

  if (id) {
    const user = DB.get("users").find((u) => u.id === id);
    if (!user) return;
    modal.querySelector("#modal-usuario-title").textContent = "Editar Usuário";
    modal.querySelector("#campo-id").value = user.id;
    modal.querySelector("#campo-nome").value = user.nome;
    modal.querySelector("#campo-bi").value = user.bi;
    modal.querySelector("#campo-email").value = user.email;
    modal.querySelector("#campo-senha").value = user.senha;
    modal.querySelector("#campo-tipo").value = user.tipo;
    if (selTurma && user.turma) selTurma.value = user.turma;
    tipoChange();
  } else {
    modal.querySelector("#modal-usuario-title").textContent = "Novo Usuário";
    modal.querySelector("#campo-id").value = "";
    modal.querySelector("#campo-nome").value = "";
    modal.querySelector("#campo-bi").value = "";
    modal.querySelector("#campo-email").value = "";
    modal.querySelector("#campo-senha").value = "";
    modal.querySelector("#campo-tipo").value = "aluno";
    tipoChange();
  }
  openModal("modalUsuario");
}

function editarUsuario(id) {
  abrirModalUsuario(id);
}

function excluirUsuario(id) {
  if (!confirm("Excluir este usuário? Esta ação não pode ser desfeita."))
    return;
  const users = DB.get("users").filter((u) => u.id !== id);
  DB.set("users", users);
  toast("Usuário excluído.", "danger");
  renderUsuarios();
  renderDashboardAdmin();
}

function tipoChange() {
  const tipo = document.getElementById("campo-tipo")?.value;
  const rowTurma = document.getElementById("row-turma");
  const rowDisc = document.getElementById("row-disciplinas");
  const email = document.getElementById("campo-email");
  const senha = document.getElementById("campo-senha");
  if (rowTurma) rowTurma.style.display = tipo === "aluno" ? "" : "none";
  if (rowDisc) rowDisc.style.display = tipo === "professor" ? "" : "none";
  if (email) email.style.display = tipo !== "aluno" ? "" : "none";
  if (senha) senha.style.display = tipo !== "aluno" ? "" : "none";
}

function salvarUsuario() {
  const id = document.getElementById("campo-id").value;
  const nome = document.getElementById("campo-nome").value.trim();
  const bi = document.getElementById("campo-bi").value.trim();
  const email = document.getElementById("campo-email").value.trim();
  const senha = document.getElementById("campo-senha").value;
  const tipo = document.getElementById("campo-tipo").value;

  if (!nome || !bi) {
    toast("Preencha todos os campos obrigatórios.", "danger");
    return;
  }

  const users = DB.get("users");
  const avatar = nome
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  if (id) {
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return;
    users[idx] = { ...users[idx], nome, email, senha, tipo, avatar, bi };
    if (tipo === "aluno")
      users[idx].turma = document.getElementById("campo-turma")?.value;
    if (tipo === "professor")
      users[idx].disciplinas = Array.from(
        document.getElementById("campo-disciplinas")?.selectedOptions || [],
      ).map((o) => o.value);
  } else {
    const novo = {
      id: "u" + genId(),
      nome,
      email: email || bi.toLowerCase() + "@escola.com",
      senha: senha || "123456",
      tipo,
      bi,
      avatar,
      ativo: true,
    };
    if (tipo === "aluno") {
      novo.turma = document.getElementById("campo-turma")?.value;
      novo.matricula =
        new Date().getUTCFullYear().toString() +
        String(users.length + 1).padStart(3, "0");
    }
    if (tipo === "professor")
      novo.disciplinas = Array.from(
        document.getElementById("campo-disciplinas")?.selectedOptions || [],
      ).map((o) => o.value);
    users.push(novo);
  }

  DB.set("users", users);
  closeModal("modalUsuario");
  toast(id ? "Usuário atualizado!" : "Usuário cadastrado!");
  renderUsuarios();
  renderDashboardAdmin();
}

// ── Turmas ──
function renderTurmas() {
  const turmas = DB.get("turmas");
  const users = DB.get("users");
  const tbody = document.getElementById("tbl-turmas");
  if (!tbody) return;

  tbody.innerHTML = turmas
    .map((t) => {
      const alunos = users.filter(
        (u) => u.tipo === "aluno" && u.turma === t.id,
      ).length;
      return `<tr>
      <td><strong>${t.nome}</strong></td>
      <td>${t.serie}</td>
      <td>${t.turno}</td>
      <td>${t.sala}</td>
      <td><span class="tag tag-neutral">${alunos} aluno${alunos !== 1 ? "s" : ""}</span></td>
      <td>
        <div class="actions">
          <button class="btn btn-outline btn-sm btn-icon" onclick="editarTurma('${t.id}')" title="Editar">✏️</button>
          <button class="btn btn-sm btn-icon" style="background:rgba(231,76,60,.1);color:var(--danger);border:1px solid rgba(231,76,60,.2)" onclick="excluirTurma('${t.id}')" title="Excluir">🗑️</button>
        </div>
      </td>
    </tr>`;
    })
    .join("");
}

function abrirModalTurma(id = null) {
  const modal = document.getElementById("modalTurma");
  if (!modal) return;
  if (id) {
    const t = DB.get("turmas").find((x) => x.id === id);
    if (!t) return;
    modal.querySelector("#turma-id").value = t.id;
    modal.querySelector("#turma-nome").value = t.nome;
    modal.querySelector("#turma-serie").value = t.serie;
    modal.querySelector("#turma-turno").value = t.turno;
    modal.querySelector("#turma-sala").value = t.sala;
    modal.querySelector("#modalTurmaTitle").textContent = "Editar Turma";
  } else {
    modal.querySelector("#turma-id").value = "";
    modal.querySelector("#turma-nome").value = "";
    modal.querySelector("#turma-serie").value = "1º Ano";
    modal.querySelector("#turma-turno").value = "Manhã";
    modal.querySelector("#turma-sala").value = "";
    modal.querySelector("#modalTurmaTitle").textContent = "Nova Turma";
  }
  openModal("modalTurma");
}

function editarTurma(id) {
  abrirModalTurma(id);
}

function excluirTurma(id) {
  if (!confirm("Excluir esta turma?")) return;
  DB.set(
    "turmas",
    DB.get("turmas").filter((t) => t.id !== id),
  );
  toast("Turma excluída.", "danger");
  renderTurmas();
  renderDashboardAdmin();
}

function salvarTurma() {
  const id = document.getElementById("turma-id").value;
  const nome = document.getElementById("turma-nome").value.trim();
  const serie = document.getElementById("turma-serie").value;
  const turno = document.getElementById("turma-turno").value;
  const sala = document.getElementById("turma-sala").value.trim();
  if (!nome || !sala) {
    toast("Preencha todos os campos.", "danger");
    return;
  }

  const turmas = DB.get("turmas");
  if (id) {
    const idx = turmas.findIndex((t) => t.id === id);
    if (idx > -1) turmas[idx] = { ...turmas[idx], nome, serie, turno, sala };
  } else {
    turmas.push({ id: "t" + genId(), nome, serie, turno, sala, ano: 2024 });
  }
  DB.set("turmas", turmas);
  closeModal("modalTurma");
  toast(id ? "Turma atualizada!" : "Turma criada!");
  renderTurmas();
  renderDashboardAdmin();
}

// ── Disciplinas ──
function renderDisciplinas() {
  const disciplinas = DB.get("disciplinas");
  const users = DB.get("users");
  const tbody = document.getElementById("tbl-disciplinas");
  if (!tbody) return;

  tbody.innerHTML = disciplinas
    .map((d) => {
      const prof = users.find((u) => u.id === d.professorId);
      return `<tr>
      <td><strong>${d.nome}</strong></td>
      <td class="text-mono" style="font-size:.82rem">${d.codigo}</td>
      <td>${d.cargaHoraria}h</td>
      <td>${prof ? prof.nome : "—"}</td>
      <td>
        <div class="actions">
          <button class="btn btn-outline btn-sm btn-icon" onclick="editarDisc('${d.id}')" title="Editar">✏️</button>
          <button class="btn btn-sm btn-icon" style="background:rgba(231,76,60,.1);color:var(--danger);border:1px solid rgba(231,76,60,.2)" onclick="excluirDisc('${d.id}')" title="Excluir">🗑️</button>
        </div>
      </td>
    </tr>`;
    })
    .join("");
}

function abrirModalDisc(id = null) {
  const modal = document.getElementById("modalDisc");
  if (!modal) return;
  const profs = DB.get("users").filter((u) => u.tipo === "professor");
  modal.querySelector("#disc-professor").innerHTML =
    `<option value="">Sem professor</option>` +
    profs.map((p) => `<option value="${p.id}">${p.nome}</option>`).join("");

  if (id) {
    const d = DB.get("disciplinas").find((x) => x.id === id);
    if (!d) return;
    modal.querySelector("#disc-id").value = d.id;
    modal.querySelector("#disc-nome").value = d.nome;
    modal.querySelector("#disc-codigo").value = d.codigo;
    modal.querySelector("#disc-carga").value = d.cargaHoraria;
    modal.querySelector("#disc-professor").value = d.professorId || "";
    modal.querySelector("#modalDiscTitle").textContent = "Editar Disciplina";
  } else {
    modal.querySelector("#disc-id").value = "";
    modal.querySelector("#disc-nome").value = "";
    modal.querySelector("#disc-codigo").value = "";
    modal.querySelector("#disc-carga").value = 80;
    modal.querySelector("#disc-professor").value = "";
    modal.querySelector("#modalDiscTitle").textContent = "Nova Disciplina";
  }
  openModal("modalDisc");
}

function editarDisc(id) {
  abrirModalDisc(id);
}
function excluirDisc(id) {
  if (!confirm("Excluir esta disciplina?")) return;
  DB.set(
    "disciplinas",
    DB.get("disciplinas").filter((d) => d.id !== id),
  );
  toast("Disciplina excluída.", "danger");
  renderDisciplinas();
}

function salvarDisc() {
  const id = document.getElementById("disc-id").value;
  const nome = document.getElementById("disc-nome").value.trim();
  const codigo = document
    .getElementById("disc-codigo")
    .value.trim()
    .toUpperCase();
  const cargaHoraria = Number(document.getElementById("disc-carga").value);
  const professorId = document.getElementById("disc-professor").value;
  if (!nome || !codigo) {
    toast("Preencha todos os campos.", "danger");
    return;
  }

  const list = DB.get("disciplinas");
  if (id) {
    const idx = list.findIndex((d) => d.id === id);
    if (idx > -1)
      list[idx] = { ...list[idx], nome, codigo, cargaHoraria, professorId };
  } else {
    list.push({ id: "d" + genId(), nome, codigo, cargaHoraria, professorId });
  }
  DB.set("disciplinas", list);
  closeModal("modalDisc");
  toast(id ? "Disciplina atualizada!" : "Disciplina criada!");
  renderDisciplinas();
}

// ── Notas (Admin view) ──
function renderNotasAdmin() {
  const turmas = DB.get("turmas");
  const sel = document.getElementById("filtro-turma-notas");
  if (sel && !sel.innerHTML.includes("option")) {
    sel.innerHTML =
      `<option value="">Selecione uma turma</option>` +
      turmas.map((t) => `<option value="${t.id}">${t.nome}</option>`).join("");
  }
}

function carregarNotasTurma() {
  const turmaId = document.getElementById("filtro-turma-notas")?.value;
  if (!turmaId) return;
  renderTabelaNotas(turmaId, "tbl-notas-admin");
}

function renderTabelaNotas(turmaId, tbodyId) {
  const users = DB.get("users");
  const disciplinas = DB.get("disciplinas");
  const notas = DB.get("notas");
  const alunos = users.filter((u) => u.tipo === "aluno" && u.turma === turmaId);
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;

  if (!alunos.length) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center" style="padding:32px;color:var(--text-light)">Nenhum aluno nesta turma.</td></tr>`;
    return;
  }

  tbody.innerHTML = alunos
    .map((aluno) => {
      const notasAluno = notas.filter(
        (n) => n.alunoId === aluno.id && n.turmaId === turmaId,
      );
      const mediaGeral = notasAluno.length
        ? notasAluno
            .map((n) => media(n))
            .filter((v) => v !== null)
            .reduce((a, b, _, arr) => a + b / arr.length, 0)
        : null;

      return `<tr>
      <td><strong>${aluno.nome}</strong><br><span class="text-small text-mono">${aluno.matricula || ""}</span></td>
      <td>${notasAluno.map((n) => `<small>${disciplinas.find((d) => d.id === n.disciplinaId)?.codigo || n.disciplinaId}: ${fmtMedia(media(n))}</small>`).join("<br>") || "—"}</td>
      <td>
        <span class="grade-badge ${gradeClass(mediaGeral)}">${fmtMedia(mediaGeral)}</span>
      </td>
      <td><span class="tag ${mediaGeral === null ? "tag-neutral" : mediaGeral >= 6 ? "tag-success" : "tag-danger"}">${mediaGeral === null ? "Sem notas" : mediaGeral >= 6 ? "Aprovado" : "Reprovado"}</span></td>
    </tr>`;
    })
    .join("");
}

// ── Relatórios ──
function renderRelatorios() {
  const users = DB.get("users");
  const turmas = DB.get("turmas");
  const notas = DB.get("notas");

  // Stats
  const alunos = users.filter((u) => u.tipo === "aluno");
  const profs = users.filter((u) => u.tipo === "professor");

  // Tabela alunos por turma
  const tbody = document.getElementById("tbl-relatorio-turmas");
  if (tbody) {
    tbody.innerHTML = turmas
      .map((t) => {
        const alunosTurma = alunos.filter((a) => a.turma === t.id);
        const notasTurma = notas.filter((n) => n.turmaId === t.id);
        const medias = notasTurma
          .map((n) => media(n))
          .filter((v) => v !== null);
        const mediaGeral = medias.length
          ? medias.reduce((a, b) => a + b, 0) / medias.length
          : null;
        const aprovados = notasTurma.filter((n) => {
          const m = media(n);
          return m !== null && m >= 6;
        }).length;

        return `<tr>
        <td><strong>${t.nome}</strong></td>
        <td>${t.turno}</td>
        <td>${alunosTurma.length}</td>
        <td><span class="grade-badge ${gradeClass(mediaGeral)}">${fmtMedia(mediaGeral)}</span></td>
        <td>${notasTurma.length ? `${aprovados}/${notasTurma.length} notas aprovadas` : "Sem notas"}</td>
      </tr>`;
      })
      .join("");
  }

  // Tabela professores
  const tbodyP = document.getElementById("tbl-relatorio-profs");
  if (tbodyP) {
    tbodyP.innerHTML = profs
      .map((p) => {
        const discs = DB.get("disciplinas").filter(
          (d) => d.professorId === p.id,
        );
        return `<tr>
        <td><strong>${p.nome}</strong></td>
        <td class="text-mono" style="font-size:.82rem">${p.email}</td>
        <td>${discs.map((d) => d.nome).join(", ") || "—"}</td>
        <td>${discs.length}</td>
      </tr>`;
      })
      .join("");
  }
}

function imprimirTabela(tabelaId, titulo = "Relatório") {
  // Atualiza os dados antes de imprimir
  renderRelatorios();

  const tabela = document.getElementById(tabelaId);

  if (!tabela) {
    alert("Tabela não encontrada.");
    return;
  }

  const win = window.open("", "", "width=1600,height=900");

  win.document.write(`
    <html>
      <head>
        <title>${titulo}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          h2 { margin-bottom: 20px;  }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
          th { background: #f4f4f4; }
          .grade-badge { padding: 4px 8px; border-radius: 4px; }
        </style>
      </head>
      <body>
      <h2>República de Angola — Ministério da Educação</h2>
      <h3 style="color:var(--gold-light);margin-top:4px">Escola Calilongue da Cuca</h3>
        <h2>${titulo}</h2>
        ${tabela.outerHTML}
      </body>
    </html>
  `);

  win.document.close();
  win.focus();

  setTimeout(() => {
    win.print();
    win.close();
  }, 400);
}
// ============================================================
// ██████  DASHBOARD PROFESSOR
// ============================================================

if (document.body.dataset.page === "professor") {
  const user = Auth.require("professor");
  if (user) initProfessor(user);
}

function initProfessor(user) {
  document
    .querySelectorAll(".user-name")
    .forEach((el) => (el.textContent = user.nome));
  document
    .querySelectorAll(".user-role")
    .forEach((el) => (el.textContent = "Professor(a)"));
  document
    .querySelectorAll(".user-avatar")
    .forEach((el) => (el.textContent = user.avatar));
  document.getElementById("topbarTitle").textContent = "Painel do Professor";

  setupNav("professor");
  showPanelProf("meupainel");
  document
    .getElementById("btnLogout")
    .addEventListener("click", () => Auth.logout());

  window._profUser = user;
}

function showPanelProf(id) {
  document
    .querySelectorAll(".panel")
    .forEach((p) => p.classList.remove("active"));
  const el = document.getElementById("panel-" + id);
  if (el) {
    el.classList.add("active");
    renderPanelProf(id);
  }
  document.getElementById("topbarTitle").textContent = panelTitle(id);
  document.querySelectorAll(".nav-item[data-panel]").forEach((i) => {
    i.classList.toggle("active", i.dataset.panel === id);
  });
}

function renderPanelProf(id) {
  const user = window._profUser;
  if (!user) return;
  const fns = {
    meupainel: () => renderMeuPainelProf(user),
    minhasturmas: () => renderMinhasTurmas(user),
    lancarnotas: () => renderLancarNotas(user),
    presenca: () => renderPresenca(user),
  };
  fns[id]?.();
}

function renderMeuPainelProf(user) {
  const turmas = DB.get("turmas");
  const users = DB.get("users");
  const disciplinas = DB.get("disciplinas");
  const minhasDiscs = disciplinas.filter((d) => d.professorId === user.id);
  const minhasTurmasIds = user.turmas || [];
  const minhasTurmas = turmas.filter((t) => minhasTurmasIds.includes(t.id));
  const totalAlunos = new Set(
    users
      .filter((u) => u.tipo === "aluno" && minhasTurmasIds.includes(u.turma))
      .map((u) => u.id),
  ).size;

  setInner("pstat-turmas", minhasTurmas.length);
  setInner("pstat-disciplinas", minhasDiscs.length);
  setInner("pstat-alunos", totalAlunos);

  const listaTurmas = document.getElementById("lista-turmas-prof");
  if (listaTurmas) {
    listaTurmas.innerHTML =
      minhasTurmas
        .map((t) => {
          const alunos = users.filter(
            (u) => u.tipo === "aluno" && u.turma === t.id,
          ).length;
          return `<div class="stat-card" style="cursor:pointer" onclick="showPanelProf('minhasturmas')">
        <div class="stat-icon-box si-blue">🏫</div>
        <div class="stat-info">
          <div class="label">${t.turno}</div>
          <div class="value" style="font-size:1.2rem">${t.nome}</div>
          <div class="sub">${alunos} alunos · Sala ${t.sala}</div>
        </div>
      </div>`;
        })
        .join("") || '<p class="text-small">Nenhuma turma atribuída.</p>';
  }
}

function renderMinhasTurmas(user) {
  const turmas = DB.get("turmas");
  const users = DB.get("users");
  const notas = DB.get("notas");
  const minhasTurmasIds = user.turmas || [];
  const sel = document.getElementById("sel-turma-prof");

  if (sel && !sel.innerHTML.includes("option")) {
    sel.innerHTML = minhasTurmasIds
      .map((id) => {
        const t = turmas.find((x) => x.id === id);
        return t ? `<option value="${t.id}">${t.nome}</option>` : "";
      })
      .join("");
    sel.addEventListener("change", () => mostrarAlunosTurma(user, sel.value));
    if (minhasTurmasIds.length) mostrarAlunosTurma(user, minhasTurmasIds[0]);
  } else if (sel) {
    mostrarAlunosTurma(user, sel.value);
  }
}

function mostrarAlunosTurma(user, turmaId) {
  const users = DB.get("users");
  const notas = DB.get("notas");
  const alunos = users.filter((u) => u.tipo === "aluno" && u.turma === turmaId);
  const tbody = document.getElementById("tbl-alunos-turma");
  if (!tbody) return;

  tbody.innerHTML = alunos
    .map((a) => {
      const notasAluno = notas.filter(
        (n) => n.alunoId === a.id && n.turmaId === turmaId,
      );
      const medias = notasAluno.map((n) => media(n)).filter((v) => v !== null);
      const mediaGeral = medias.length
        ? medias.reduce((x, y) => x + y, 0) / medias.length
        : null;
      return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="user-avatar" style="width:32px;height:32px;font-size:.8rem">${a.avatar}</div>
          <div><strong>${a.nome}</strong><br><span class="text-small text-mono">${a.matricula || ""}</span></div>
        </div>
      </td>
      <td>${notasAluno.length} lançamento(s)</td>
      <td><span class="grade-badge ${gradeClass(mediaGeral)}">${fmtMedia(mediaGeral)}</span></td>
      <td><span class="tag ${mediaGeral === null ? "tag-neutral" : mediaGeral >= 6 ? "tag-success" : "tag-danger"}">${mediaGeral === null ? "Sem notas" : mediaGeral >= 6 ? "Aprovado" : "Reprovado"}</span></td>
    </tr>`;
    })
    .join("");
}

function renderLancarNotas(user) {
  const turmas = DB.get("turmas");
  const disciplinas = DB.get("disciplinas");
  const minhasTurmasIds = user.turmas || [];
  const minhasDiscs = disciplinas.filter((d) => d.professorId === user.id);

  const selT = document.getElementById("notas-sel-turma");
  const selD = document.getElementById("notas-sel-disciplina");

  if (selT && !selT.innerHTML.includes("option")) {
    selT.innerHTML =
      `<option value="">— Selecione a turma —</option>` +
      minhasTurmasIds
        .map((id) => {
          const t = turmas.find((x) => x.id === id);
          return t ? `<option value="${t.id}">${t.nome}</option>` : "";
        })
        .join("");
  }
  if (selD && !selD.innerHTML.includes("option")) {
    selD.innerHTML =
      `<option value="">— Selecione a disciplina —</option>` +
      minhasDiscs
        .map((d) => `<option value="${d.id}">${d.nome}</option>`)
        .join("");
  }
}

function carregarFormNotas() {
  const turmaId = document.getElementById("notas-sel-turma")?.value;
  const discId = document.getElementById("notas-sel-disciplina")?.value;
  if (!turmaId || !discId) return;

  const users = DB.get("users");
  const notas = DB.get("notas");
  const alunos = users.filter((u) => u.tipo === "aluno" && u.turma === turmaId);
  const tbody = document.getElementById("tbl-lancar-notas");
  if (!tbody) return;

  tbody.innerHTML = alunos
    .map((a) => {
      const nota =
        notas.find(
          (n) =>
            n.alunoId === a.id &&
            n.turmaId === turmaId &&
            n.disciplinaId === discId,
        ) || {};
      return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="user-avatar" style="width:28px;height:28px;font-size:.75rem">${a.avatar}</div>
          <strong>${a.nome}</strong>
        </div>
      </td>
      <td><input class="nota-input" type="number" min="0" max="10" step="0.1" data-aluno="${a.id}" data-bim="1" value="${nota.bim1 ?? ""}"></td>
      <td><input class="nota-input" type="number" min="0" max="10" step="0.1" data-aluno="${a.id}" data-bim="2" value="${nota.bim2 ?? ""}"></td>
      <td><input class="nota-input" type="number" min="0" max="10" step="0.1" data-aluno="${a.id}" data-bim="3" value="${nota.bim3 ?? ""}"></td>
      <td><input class="nota-input" type="number" min="0" max="10" step="0.1" data-aluno="${a.id}" data-bim="4" value="${nota.bim4 ?? ""}"></td>
      <td id="media-${a.id}">
        <span class="grade-badge ${gradeClass(media(nota))}">${fmtMedia(media(nota))}</span>
      </td>
    </tr>`;
    })
    .join("");

  // Atualiza média em tempo real
  tbody.addEventListener("input", (e) => {
    if (e.target.classList.contains("nota-input")) {
      const alunoId = e.target.dataset.aluno;
      const row = tbody.querySelectorAll(`[data-aluno="${alunoId}"]`);
      const vals = Array.from(row)
        .map((i) => i.value)
        .filter((v) => v !== "")
        .map(Number);
      const m = vals.length
        ? vals.reduce((a, b) => a + b, 0) / vals.length
        : null;
      const cell = document.getElementById(`media-${alunoId}`);
      if (cell)
        cell.innerHTML = `<span class="grade-badge ${gradeClass(m)}">${fmtMedia(m)}</span>`;
    }
  });
}

function salvarNotasProf() {
  const turmaId = document.getElementById("notas-sel-turma")?.value;
  const discId = document.getElementById("notas-sel-disciplina")?.value;
  if (!turmaId || !discId) {
    toast("Selecione turma e disciplina.", "danger");
    return;
  }

  let notas = DB.get("notas");

  document.querySelectorAll("#tbl-lancar-notas tr").forEach((tr) => {
    const inputs = tr.querySelectorAll(".nota-input");
    if (!inputs.length) return;
    const alunoId = inputs[0].dataset.aluno;
    const bim1 = inputs[0].value !== "" ? Number(inputs[0].value) : null;
    const bim2 = inputs[1].value !== "" ? Number(inputs[1].value) : null;
    const bim3 = inputs[2].value !== "" ? Number(inputs[2].value) : null;
    const bim4 = inputs[3].value !== "" ? Number(inputs[3].value) : null;

    const existing = notas.findIndex(
      (n) =>
        n.alunoId === alunoId &&
        n.turmaId === turmaId &&
        n.disciplinaId === discId,
    );
    if (existing > -1) {
      notas[existing] = { ...notas[existing], bim1, bim2, bim3, bim4 };
    } else {
      notas.push({
        id: "n" + genId(),
        alunoId,
        disciplinaId: discId,
        turmaId,
        bim1,
        bim2,
        bim3,
        bim4,
      });
    }
  });

  DB.set("notas", notas);
  toast("Notas salvas com sucesso! ✅");
}

function renderPresenca(user) {
  const turmas = DB.get("turmas");
  const minhasTurmasIds = user.turmas || [];
  const sel = document.getElementById("presenca-turma");
  if (sel && !sel.innerHTML.includes("option")) {
    sel.innerHTML =
      `<option value="">— Selecione a turma —</option>` +
      minhasTurmasIds
        .map((id) => {
          const t = turmas.find((x) => x.id === id);
          return t ? `<option value="${t.id}">${t.nome}</option>` : "";
        })
        .join("");
  }
}

function carregarPresenca() {
  const turmaId = document.getElementById("presenca-turma")?.value;
  if (!turmaId) return;
  const users = DB.get("users");
  const presenca = DB.get("presenca");
  const today = new Date().toISOString().split("T")[0];
  const alunos = users.filter((u) => u.tipo === "aluno" && u.turma === turmaId);
  const tbody = document.getElementById("tbl-presenca");
  if (!tbody) return;

  tbody.innerHTML = alunos
    .map((a) => {
      const reg = presenca.find((p) => p.alunoId === a.id && p.data === today);
      return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="user-avatar" style="width:28px;height:28px;font-size:.75rem">${a.avatar}</div>
          <strong>${a.nome}</strong>
        </div>
      </td>
      <td>${today}</td>
      <td>
        <label style="display:flex;align-items:center;gap:6px;cursor:pointer">
          <input type="checkbox" data-aluno="${a.id}" ${reg?.presente ? "checked" : ""}> Presente
        </label>
      </td>
    </tr>`;
    })
    .join("");
}

function salvarPresenca() {
  const turmaId = document.getElementById("presenca-turma")?.value;
  if (!turmaId) {
    toast("Selecione uma turma.", "danger");
    return;
  }
  let presenca = DB.get("presenca");
  const today = new Date().toISOString().split("T")[0];

  document
    .querySelectorAll("#tbl-presenca input[type=checkbox]")
    .forEach((cb) => {
      const alunoId = cb.dataset.aluno;
      presenca = presenca.filter(
        (p) => !(p.alunoId === alunoId && p.data === today),
      );
      presenca.push({ alunoId, turmaId, data: today, presente: cb.checked });
    });

  DB.set("presenca", presenca);
  toast("Presença registrada!");
}

// ============================================================
// ██████  DASHBOARD ESTUDANTE
// ============================================================

if (document.body.dataset.page === "estudante") {
  const user = Auth.require("aluno");
  if (user) initEstudante(user);
}

function initEstudante(user) {
  document
    .querySelectorAll(".user-name")
    .forEach((el) => (el.textContent = user.nome));
  document
    .querySelectorAll(".user-role")
    .forEach((el) => (el.textContent = "Estudante"));
  document
    .querySelectorAll(".user-avatar")
    .forEach((el) => (el.textContent = user.avatar));

  setupNav("aluno");
  showPanelAluno("minhasnotas");
  document
    .getElementById("btnLogout")
    .addEventListener("click", () => Auth.logout());
  window._alunoUser = user;
}

function showPanelAluno(id) {
  document
    .querySelectorAll(".panel")
    .forEach((p) => p.classList.remove("active"));
  const el = document.getElementById("panel-" + id);
  if (el) {
    el.classList.add("active");
    renderPanelAluno(id);
  }
  document.getElementById("topbarTitle").textContent = panelTitle(id);
  document.querySelectorAll(".nav-item[data-panel]").forEach((i) => {
    i.classList.toggle("active", i.dataset.panel === id);
  });
}

function renderPanelAluno(id) {
  const user = window._alunoUser;
  if (!user) return;
  const fns = {
    minhasnotas: () => renderMinhasNotas(user),
    horario: () => renderHorarioAluno(user),
    perfil: () => renderPerfilAluno(user),
  };
  fns[id]?.();
}

function renderMinhasNotas(user) {
  const notas = DB.get("notas").filter((n) => n.alunoId === user.id);
  const disciplinas = DB.get("disciplinas");
  const tbody = document.getElementById("tbl-minhas-notas");
  if (!tbody) return;

  if (!notas.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center" style="padding:32px;color:var(--text-light)">Nenhuma nota lançada ainda.</td></tr>`;
    setInner("avg-geral-aluno", "—");
    return;
  }

  tbody.innerHTML = notas
    .map((n) => {
      const disc = disciplinas.find((d) => d.id === n.disciplinaId);
      const m = media(n);
      return `<tr>
      <td><strong>${disc?.nome || n.disciplinaId}</strong></td>
      <td><span class="grade-badge ${gradeClass(n.bim1)}">${fmtNota(n.bim1)}</span></td>
      <td><span class="grade-badge ${gradeClass(n.bim2)}">${fmtNota(n.bim2)}</span></td>
      <td><span class="grade-badge ${gradeClass(n.bim3)}">${fmtNota(n.bim3)}</span></td>
      <td><span class="grade-badge ${gradeClass(n.bim4)}">${fmtNota(n.bim4)}</span></td>
      <td><span class="grade-badge ${gradeClass(m)}" style="width:60px">${fmtMedia(m)}</span></td>
      <td><span class="tag ${m === null ? "tag-neutral" : m >= 6 ? "tag-success" : "tag-danger"}">${m === null ? "Pendente" : m >= 6 ? "Aprovado" : "Reprovado"}</span></td>
    </tr>`;
    })
    .join("");

  const medias = notas.map((n) => media(n)).filter((v) => v !== null);
  const mg = medias.length
    ? medias.reduce((a, b) => a + b, 0) / medias.length
    : null;
  const el = document.getElementById("avg-geral-aluno");
  if (el) {
    el.textContent = fmtMedia(mg);
    el.className = `avg-display ${mg === null ? "" : mg >= 7 ? "grade-a" : mg >= 6 ? "grade-b" : "grade-d"}`;
    el.style.color =
      mg === null
        ? "var(--text-light)"
        : mg >= 7
          ? "var(--success)"
          : mg >= 6
            ? "var(--info)"
            : "var(--danger)";
  }
}

function renderHorarioAluno(user) {
  const horarios = DB.get("horarios").filter((h) => h.turmaId === user.turma);
  const disciplinas = DB.get("disciplinas");
  const dias = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
  const horariosCols = [
    "07:30",
    "08:20",
    "09:10",
    "10:10",
    "11:00",
    "13:00",
    "13:50",
    "14:40",
    "15:30",
  ];

  const turma = DB.get("turmas").find((t) => t.id === user.turma);
  const filteredHorarios =
    turma?.turno === "Tarde"
      ? horariosCols.filter((h) => h >= "12:00")
      : horariosCols.filter((h) => h < "12:00");

  const grid = document.getElementById("grade-horario");
  if (!grid) return;

  const discColors = {
    d1: "sched-mat",
    d2: "sched-port",
    d3: "sched-his",
    d4: "sched-geo",
    d5: "sched-bio",
  };

  let html =
    `<div class="sched-head">Horário</div>` +
    dias.map((d) => `<div class="sched-head">${d}</div>`).join("");

  filteredHorarios.forEach((hora) => {
    html += `<div class="sched-time">${hora}</div>`;
    dias.forEach((dia) => {
      const aula = horarios.find((h) => h.dia === dia && h.aula === hora);
      if (aula) {
        const disc = disciplinas.find((d) => d.id === aula.disciplinaId);
        const cls = discColors[aula.disciplinaId] || "sched-mat";
        html += `<div class="sched-cell ${cls}">${disc?.nome || aula.disciplinaId}</div>`;
      } else {
        html += `<div class="sched-cell empty"></div>`;
      }
    });
  });

  grid.innerHTML = html;
}

function renderPerfilAluno(user) {
  const turma = DB.get("turmas").find((t) => t.id === user.turma);
  const notas = DB.get("notas").filter((n) => n.alunoId === user.id);
  const medias = notas.map((n) => media(n)).filter((v) => v !== null);
  const mg = medias.length
    ? medias.reduce((a, b) => a + b, 0) / medias.length
    : null;

  setInner("perfil-nome", user.nome);
  setInner("perfil-email", user.email);
  setInner("perfil-bi", user?.bi);
  setInner("perfil-turma", turma?.nome || "—");
  setInner("perfil-matricula", user.matricula || "—");
  setInner("perfil-media", fmtMedia(mg));

  setInner(
    "perfil-status",
    mg === null ? "Sem notas" : mg >= 6 ? "Aprovado" : "Reprovado",
  );
  setInner("perfil-avatar", user.avatar);
  document.getElementById("perfil-avatar-large")?.setAttribute && (() => {})();
  const av = document.getElementById("perfil-avatar-large");
  if (av) av.textContent = user.avatar;
}

/* 
===============================================================
Atividades (criar, editar, excluir-notificar que isso não é o mesmo que notas, são atividades avulsas que o professor pode lançar para os alunos, como trabalhos, provas, etc. E os alunos podem ver suas atividades e notas correspondentes no painel deles)
=================================================================
*/
const form = document.getElementById("form-notificacao");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const para = document.getElementById("notificacao-for")?.value;
    const titulo = document.getElementById("notificacao-titulo").value.trim();
    const descricao = document
      .getElementById("notificacao-descricao")
      .value.trim();

    if (!para || !titulo || !descricao) {
      toast("Preencha todos os campos.", "danger");
      return;
    }

    const notificacoes = DB.get("notificacoes");
    notificacoes.push({
      id: "nt" + genId(),
      para,
      titulo,
      descricao,
      data: new Date().toISOString(),
    });

    DB.set("notificacoes", notificacoes);
    toast("Notificação criada com sucesso! ✅");
    form.reset();
    renderNotificacoesAdmin();
  });
}

function renderNotificacoesAdmin() {
  RenderTurmasOnselect();
  const notificacoes = DB.get("notificacoes").reverse();
  const tbody = document.getElementById("tbl-notificacoes-admin");
  if (!tbody) return;

  tbody.innerHTML = notificacoes
    .map((n) => {
      return `<tr>
        <td>${new Date(n.data).toLocaleString()}</td>
        <td>${n.para}</td>
         <td><strong>${n.titulo}</strong><br><small>${n.descricao}</small></td>
        <td>
          <button class="btn btn-sm btn-icon" style="background:rgba(231,76,60,.1);color:var(--danger);border:1px solid rgba(231,76,60,.2)" onclick="excluirNotificacao('${n.id}')" title="Excluir">🗑️</button>
        </td>
      </tr>`;
    })
    .join("");
}

function renderNotificacoesAlunos() {
  const all = DB.get("notificacoes");
  const notificacoes = (all || []).filter((b) => b.para !== "professores");

  const tbody = document.getElementById("tbl-notificacoes-alunos");
  if (notificacoes.length === 0) {
    tbody.innerHTML = `
    <p>Sem Notificações</p>
    `;
  }
  if (!tbody) return;

  tbody.innerHTML = notificacoes
    .map((n) => {
      return `<tr> 
        <td>${new Date(n.data).toLocaleString()}</td>
        <td>${n.para}</td>
         <td><strong>${n.titulo}</strong><br><small>${n.descricao}</small></td>
      </tr>`;
    })
    .join("");
}
function renderNotificacoesProfessores() {
  const all = DB.get("notificacoes");
  const notificacoes = (all || []).filter((b) => b.para !== "alunos");

  const tbody = document.getElementById("tbl-notificacoes-professores");
  if (notificacoes.length === 0) {
    tbody.innerHTML = `
    <p>Sem Notificações</p>
    `;
  }
  if (!tbody) return;

  tbody.innerHTML = notificacoes
    .map((n) => {
      return `<tr> 
        <td>${new Date(n.data).toLocaleString()}</td>
        <td>${n.para}</td>
         <td><strong>${n.titulo}</strong><br><small>${n.descricao}</small></td>
      </tr>`;
    })
    .join("");
}

function excluirNotificacao(id) {
  if (!confirm("Excluir esta notificação?")) return;
  DB.set(
    "notificacoes",
    DB.get("notificacoes").filter((n) => n.id !== id),
  );
  toast("Notificação excluída.", "danger");
  renderNotificacoesAdmin();
}

/* 
===============================================
Logicas para o pagamento das propinas
==============================================
*/

const formpgmrnt = document.getElementById("form-propina");

if (formpgmrnt) {
  formpgmrnt.addEventListener("submit", (e) => {
    e.preventDefault();
    const selectTurmas = document.getElementById("select-turma").value;
    const selectAlunos = document.getElementById("select-aluno").value;
    const trimestre = document.getElementById("trimestralidade").value;
    const valorpropina = document.getElementById("valor-propina").value;

    if (!selectTurmas || !selectAlunos || !trimestre || !valorpropina) {
      toast("Preencha todos os campos.", "danger");
      return;
    }

    const pagamentos = DB.get("pagamentos");

    const existing = pagamentos.find(
      (p) =>
        p.turmaId === selectTurmas &&
        p.alunoId === selectAlunos &&
        p.trimestre === trimestre,
    );

    if (existing) return alert("Essa propina já foi paga");

    pagamentos.push({
      id: "pg" + genId(),
      turmaId: selectTurmas,
      alunoId: selectAlunos,
      trimestre,
      valor: valorpropina,
      data: new Date().toISOString(),
    });

    DB.set("pagamentos", pagamentos);
    toast("Propina paga com sucesso! ✅");
    renderPropinasLisT();
    formpgmrnt.reset();
  });
}

function RenderTurmasOnselect() {
  const turmas = DB.get("turmas");
  const selectTurmas = document.getElementById("select-turma");
  if (selectTurmas) {
    selectTurmas.innerHTML = `<option value="">Selecione uma turma</option>`;
  }

  turmas.forEach((turma) => {
    const option = document.createElement("option");
    option.value = turma.id;
    option.textContent = turma.nome;
    selectTurmas.appendChild(option);
  });
}

function renderPropinasLisT() {
  const propinas = DB.get("pagamentos").reverse();
  const tbody = document.getElementById("tbl-propinas");
  if (!tbody) return;
  const AllUsers = DB.get("users");
  tbody.innerHTML = propinas
    .map((n) => {
      const aluno = AllUsers.filter((a) => a.id === n.alunoId);
      console.log(aluno);

      return `<tr>
       
        <td>${aluno[0].nome}</td>
         <td><strong>${n.trimestre}</strong></td>
        <td>
         ${n.valor}
        </td>
         <td>${new Date(n.data).toLocaleString()}</td>
      </tr>`;
    })
    .join("");
}

document.getElementById("select-turma").addEventListener("change", () => {
  const selectTurmas = document.getElementById("select-turma");
  const turmaId = selectTurmas.value;
  console.log(turmaId);

  if (!turmaId) return;

  const AllUsers = DB.get("users");
  const alunos = AllUsers.filter(
    (a) => a.tipo === "aluno" && a.turma === turmaId,
  );

  const selectAlunos = document.getElementById("select-aluno");
  if (selectAlunos) {
    selectAlunos.innerHTML = `<option value="">Selecione o estudante </option>`;
  }

  alunos.forEach((alunos) => {
    const option = document.createElement("option");
    option.value = alunos.id;
    option.textContent = alunos.nome;
    selectAlunos.appendChild(option);
  });
});

function editarNotificacao(id) {
  // Similar a abrirModalDisc, mas para notificações
  // Carrega dados da notificação no modal, permite editar e salvar
}

window.addEventListener(
  "load",
  renderNotificacoesAdmin(),
  renderNotificacoesAlunos(),
  renderNotificacoesProfessores(),
  renderPropinasLisT(),
  RenderTurmasOnselect(),
);
