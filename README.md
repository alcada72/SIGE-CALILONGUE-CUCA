# 🎓 EduGest — Sistema de Gestão Escolar

Sistema completo de gestão escolar com autenticação e controle de acesso por perfil.

## 📁 Estrutura de Arquivos

```
school-system/
├── index.html                  → Redireciona para login
├── login.html                  → Tela de login
├── dashboard-admin.html        → Painel do Administrador
├── dashboard-professor.html    → Painel do Professor
├── dashboard-estudante.html    → Painel do Estudante
├── style.css                   → Estilos globais
└── script.js                   → Lógica, dados e controle de acesso
```

## 🚀 Como Usar

### Opção 1 — Servidor local simples (Python)
```bash
cd school-system
python3 -m http.server 8080
# Acesse: http://localhost:8080
```

### Opção 2 — Live Server (VS Code)
Abra a pasta no VS Code e use a extensão "Live Server".

### Opção 3 — Abrir diretamente no navegador
Abra o arquivo `login.html` direto no navegador (funciona sem servidor para uso local).

---

## 🔐 Contas Demo

| Perfil        | E-mail                 | Senha | Acesso                          |
|---------------|------------------------|-------|----------------------------------|
| Administrador | admin@escola.com       | 1234  | Tudo — usuários, turmas, notas  |
| Professor     | ana@escola.com         | 1234  | Suas turmas + lançamento de notas |
| Professor     | roberto@escola.com     | 1234  | Suas turmas + lançamento de notas |
| Aluno         | julia@escola.com       | 1234  | Notas, horário, perfil          |
| Aluno         | pedro@escola.com       | 1234  | Notas, horário, perfil          |
| Aluno         | mariana@escola.com     | 1234  | Notas, horário, perfil          |

---

## 👨‍💼 Funcionalidades por Perfil

### Administrador
- ✅ Dashboard com estatísticas
- ✅ CRUD completo de usuários (alunos, professores, admins)
- ✅ CRUD de turmas e disciplinas
- ✅ Visualização de notas por turma
- ✅ Relatórios gerais

### Professor
- ✅ Painel com suas turmas e alunos
- ✅ Lançar e editar notas por bimestre
- ✅ Cálculo automático de média
- ✅ Registro de presença
- ❌ Sem acesso a dados administrativos

### Estudante
- ✅ Boletim com notas por disciplina e bimestre
- ✅ Média geral com barra de progresso
- ✅ Grade de horários
- ✅ Perfil pessoal
- ❌ Sem edição de dados

---

## 💾 Banco de Dados

O sistema usa **LocalStorage** do navegador para simular um banco de dados:
- Dados iniciais são criados automaticamente na primeira execução
- Persistem entre sessões no mesmo navegador
- Para resetar: `localStorage.clear()` no console do navegador

## 🔒 Segurança de Acesso

- Sessão gerenciada via `sessionStorage`
- Cada página verifica o perfil do usuário logado
- Redirecionamento automático para a página correta
- Acesso bloqueado a páginas de outros perfis
