# 🎮 PokéSite

Site desenvolvido para capacitação de membros da EJCOMP nas tecnologias utilizadas em projetos reais. O projeto consome a [PokeAPI](https://pokeapi.co/) e é dividido em um back-end com **NestJS** e um front-end com **ReactJS + Vite**.

---

## 📋 Índice

- [Tecnologias](#-tecnologias)
- [Funcionalidades](#-funcionalidades)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Pré-requisitos](#-pré-requisitos)
- [Como Rodar Localmente](#-como-rodar-localmente)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Deploy](#-deploy)
- [Rotas da API](#-rotas-da-api)

---

## 🛠 Tecnologias

**Back-end**
- [NestJS](https://nestjs.com/) — framework Node.js para construção de APIs
- [TypeScript](https://www.typescriptlang.org/)
- Fetch API nativa (Node 18+)

**Front-end**
- [ReactJS](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Router DOM](https://reactrouter.com/)

---

## ✨ Funcionalidades

- **Home** — apresentação do site com logo da PokeAPI, carrossel de notícias dinâmico e menu lateral de navegação
- **Pokédex** — listagem dos 151 pokémons originais com imagem, número e nome. Clique em um card para ver os detalhes
- **Busca** — pesquisa de pokémon por nome ou ID, exibindo imagem e atributos (HP, Attack, Defense, Special Attack, Special Defense, Speed)

---

## 📁 Estrutura do Projeto

```
pokemon-project/
│
├── backend/                        # API em NestJS
│   ├── src/
│   │   ├── pokemon/
│   │   │   ├── pokemon.module.ts   # Módulo do domínio Pokémon
│   │   │   ├── pokemon.service.ts  # Lógica de negócio e chamadas à PokeAPI
│   │   │   └── pokemon.controller.ts # Definição das rotas HTTP
│   │   ├── app.module.ts           # Módulo raiz da aplicação
│   │   └── main.ts                 # Entrada da aplicação (CORS, porta)
│   ├── tsconfig.json
│   └── package.json
│
├── frontend/                       # Interface em ReactJS
│   ├── public/
│   │   └── news/                   # Imagens das notícias do carrossel
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header/             # Barra superior com links e botão de menu
│   │   │   ├── Footer/             # Rodapé com contato e direitos reservados
│   │   │   ├── SideMenu/           # Menu lateral deslizante
│   │   │   ├── NewsCarousel/       # Carrossel automático de notícias
│   │   │   └── Layout/             # Wrapper com Header, Footer e SideMenu
│   │   ├── pages/
│   │   │   ├── Home/               # Página inicial
│   │   │   ├── Pokedex/            # Listagem de pokémons em grid
│   │   │   └── Search/             # Busca e detalhes de um pokémon
│   │   ├── services/
│   │   │   └── api.ts              # Centraliza as chamadas ao back-end
│   │   ├── App.tsx                 # Configuração de rotas
│   │   ├── main.tsx                # Entrada do React
│   │   └── index.css               # Estilos globais e variáveis CSS
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ✅ Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) versão **18 ou superior**
- [Git](https://git-scm.com/)
- [NestJS CLI](https://docs.nestjs.com/) — `npm i -g @nestjs/cli`

---

## 🚀 Como Rodar Localmente

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/pokemon-project.git
cd pokemon-project
```

### 2. Suba o back-end

```bash
cd backend
npm install
npm run start:dev
```

A API estará disponível em `http://localhost:3000`.

### 3. Suba o front-end

Em um **novo terminal**:

```bash
cd frontend
npm install
npm run dev
```

O site estará disponível em `http://localhost:5173`.

> ⚠️ Suba sempre o **back-end primeiro**, pois o front-end depende dele para buscar os dados.

---

## 🔑 Variáveis de Ambiente

### Frontend

Crie um arquivo `.env` dentro da pasta `frontend/`:

```env
VITE_API_URL=http://localhost:3000
```

Em produção, substitua pelo endereço do back-end hospedado:

```env
VITE_API_URL=https://seu-backend.onrender.com
```

---

## 🌐 Deploy

| Serviço | Plataforma | URL de exemplo |
|---------|-----------|----------------|
| Front-end | [Vercel](https://vercel.com) | `https://pokemon-project.vercel.app` |
| Back-end | [Render](https://render.com) | `https://pokemon-backend.onrender.com` |

### Configuração no Render (back-end)

| Campo | Valor |
|-------|-------|
| Root Directory | `backend` |
| Build Command | `npm install && npm run build` |
| Start Command | `npm run start:prod` |

### Configuração na Vercel (front-end)

| Campo | Valor |
|-------|-------|
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Environment Variable | `VITE_API_URL=https://seu-backend.onrender.com` |

---

## 📡 Rotas da API

Base URL: `http://localhost:3000`

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/pokemon` | Lista os primeiros 151 pokémons |
| `GET` | `/pokemon?limit=20&offset=0` | Lista com paginação |
| `GET` | `/pokemon/:nameOrId` | Retorna detalhes de um pokémon pelo nome ou ID |

### Exemplo de resposta — `GET /pokemon/pikachu`

```json
{
  "id": 25,
  "name": "pikachu",
  "sprite": "https://raw.githubusercontent.com/.../25.png",
  "stats": [
    { "name": "hp", "value": 35 },
    { "name": "attack", "value": 55 },
    { "name": "defense", "value": 40 },
    { "name": "special-attack", "value": 50 },
    { "name": "special-defense", "value": 50 },
    { "name": "speed", "value": 90 }
  ]
}
```

---

## 👥 Desenvolvido na EJCOMP
