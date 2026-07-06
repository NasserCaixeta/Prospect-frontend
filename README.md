# Prospect Frontend

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react\&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript\&logoColor=fff)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite\&logoColor=fff)
![React Query](https://img.shields.io/badge/TanStack%20Query-data%20fetching-FF4154)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)

Frontend do **Prospect**, uma aplicação web para prospecção, busca e gerenciamento de leads. A interface foi construída com React, TypeScript e Vite, consumindo a API do Prospect Backend.

## Demonstração

Projeto publicado em:

```txt
https://prospect-umber.vercel.app
```

## Visão geral

A aplicação organiza o fluxo de prospecção em telas protegidas por autenticação, permitindo visualizar dashboard, leads, detalhes de leads, buscas, jobs de busca, configurações e administração de usuários.

## Funcionalidades

* Login e autenticação.
* Rotas protegidas para usuários autenticados.
* Rotas administrativas para usuários com permissão.
* Dashboard com visão geral da prospecção.
* Listagem e detalhamento de leads.
* Página de busca/prospecção.
* Listagem e detalhamento de jobs de busca.
* Configurações do sistema.
* Gestão de usuários.
* Comunicação com API usando camada `lib` e TanStack Query.
* Testes com Vitest e Testing Library.

## Tecnologias

* **React 18**
* **TypeScript**
* **Vite**
* **React Router DOM**
* **TanStack React Query**
* **Lucide React**
* **Vitest**
* **Testing Library**

## Estrutura do projeto

```txt
src/
├── components/     # Componentes reutilizáveis e layout
├── features/auth/  # Controle de autenticação e autorização
├── lib/            # Cliente de API e utilitários
├── pages/          # Páginas da aplicação
├── styles/         # Estilos globais
├── test/           # Configuração e utilitários de teste
├── App.tsx         # Definição de rotas
└── main.tsx        # Ponto de entrada
```

## Rotas principais

* `/login`: autenticação.
* `/dashboard`: visão geral.
* `/leads`: listagem de leads.
* `/leads/:id`: detalhe de um lead.
* `/search`: busca/prospecção.
* `/jobs`: jobs de busca.
* `/jobs/:id`: detalhe de um job.
* `/settings`: configurações.
* `/users`: gestão de usuários/admin.

## Como executar localmente

### Pré-requisitos

* Node.js 20+
* npm
* Prospect Backend em execução

### Passo a passo

```bash
git clone https://github.com/NasserCaixeta/Prospect-frontend.git
cd Prospect-frontend
cp .env.example .env
npm install
npm run dev
```

## Variáveis de ambiente

Configure a URL da API conforme o padrão do projeto:

```env
VITE_API_URL=http://localhost:8000
```

> Ajuste o nome da variável de acordo com `.env.example` e com o cliente HTTP em `src/lib`.

## Scripts disponíveis

```bash
npm run dev          # Inicia o ambiente de desenvolvimento
npm run build        # Gera a build de produção
npm run test         # Executa os testes
npm run test:watch   # Executa os testes em modo watch
npm run lint         # Executa verificação TypeScript sem emitir build
```

## Backend relacionado

* [Prospect-backend](https://github.com/NasserCaixeta/Prospect-backend)

## Próximas melhorias sugeridas

* Adicionar prints do dashboard e das telas de leads.
* Documentar permissões de usuário/admin.
* Criar fluxo de onboarding no README.
* Adicionar exemplos de variáveis de ambiente definitivas.

## Autor

Desenvolvido por [Nasser Caixeta](https://github.com/NasserCaixeta).
