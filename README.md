<p align="center">
  <a href="http://nestjs.com/" target="blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
  </a>
</p>

# Grão Direto Backend (study)

Projeto de estudo para simular um backend “nível vaga” usando **NestJS + Prisma (v7) + MySQL (Docker)**.  
Inclui **Swagger**, validação global, filtro global de erros e **seed** para popular o banco.

## Stack

- Node.js
- NestJS
- Prisma ORM (v7)
- MySQL (Docker Compose)
- Swagger (OpenAPI)

## Requisitos

- Node.js instalado
- Docker Desktop instalado e rodando

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`.

Exemplo (`.env.example`):

```env
PORT=3000
DATABASE_URL="mysql://root:root@localhost:3307/grao_db?allowPublicKeyRetrieval=true&ssl=false"
```

## Como rodar do zero (passo a passo)

1.Instalar dependências:

```bash
npm install
```

2.Subir o banco (Docker)

```bash
docker compose up -d
```

3.Criar .env a partir do exemplo:

```bash
copy .env.example .env
```

> se o copy não funcionar, crie o arquivo .env manualmente e cole o conteúdo do .env.example.

4. Rodar migrations (criar/atualizar tabelas)

```bash
npx prisma migrate dev --name init
```

5.Popular o banco (seed):

```bash
npm run seed
```

6.Subir a API:

```bash
npm run start:dev
```

## Swagger (Documentação)

http://localhost:3000/api
