# 🔧 Ponto de Falha

Helpdesk em Kanban para suporte técnico N2: acompanha o chamado da abertura até a causa raiz e guarda a solução em uma base de conhecimento.

![Tela Inicial do Ponto de Falha](./src/assets/preview.png?v=2)

🔗 => [Acesse o site](https://ichristinacarvalho.github.io/ponto-de-falha) *(login com conta Google)*

---

## 💡 Por que criei

Trabalhei com suporte técnico N2, onde resolver o chamado é só metade do trabalho: a outra metade é descobrir a causa e documentar, para o próximo atendimento não começar do zero. O **Ponto de Falha** traz esse fluxo para uma aplicação web.

---

## ✅ Funcionalidades

### Chamados
* Kanban com quatro etapas: `Aberto` → `Em análise` → `Causa raiz` → `Resolvido`
* Abertura de chamado com problema, descrição e prioridade (baixa, média, alta ou crítica)
* Filtro por prioridade e contador de chamados por coluna
* Registro da causa raiz e da solução em cada chamado

### Base de conhecimento
* Artigos com sintoma, causa raiz e solução
* Filtro por categoria: infraestrutura, autenticação, integrações, banco de dados e front-end

### Geral
* Login com Google
* Atualização em tempo real: as mudanças aparecem sem recarregar a página
* Layout responsivo

---

## 🛠️ Tecnologias

| Tecnologia | Uso no projeto |
| :--- | :--- |
| **React + Vite** | Interface e build |
| **React Router** | Navegação entre Chamados e Base de Conhecimento |
| **Styled Components** | Estilos por componente e tema global |
| **Context API** | Estado de autenticação (`useAuth`) |
| **Firebase Auth** | Login com Google |
| **Cloud Firestore** | Chamados e artigos em tempo real |
| **Lucide React** | Ícones |

---

## 📂 Estrutura

```text
src/
├── components/ # Header, cards e modais
├── contexts/   # AuthContext (login, logout e usuário atual)
├── pages/      # Login, Kanban e BaseConhecimento
├── services/   # Configuração do Firebase
└── styles/     # Tema e estilos globais
```

---

## 👩‍💻 Autora

Desenvolvido por **Isabella Carvalho**.
