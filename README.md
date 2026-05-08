# Clean Architecture & Hexagonal Architecture Study (Framework Agnostic) 🥊

Este repositório é um laboratório prático focado na aplicação estrita dos conceitos de **Domain-Driven Design (DDD)**, **Arquitetura Limpa (Clean Architecture)** e **Arquitetura Hexagonal (Ports & Adapters)** utilizando TypeScript moderno.

## 🎯 Objetivo do Estudo

O intuito principal deste projeto é demonstrar como construir uma aplicação **100% isolada e framework-agnostic**. Isso significa que as regras de negócio da aplicação não fazem ideia se estão rodando em um servidor Express, Fastify, AWS Lambda ou um terminal local. 

O sistema foi modelado usando o domínio de Lutas de Boxe, dividido em dois módulos/microserviços principais:
- **Boxers Service (Porta 3001)**: Gerencia os lutadores, seus pesos, classes e cartéis.
- **Fights Service (Porta 3002)**: Gerencia as lutas e interage de forma assíncrona com os Boxers via Gateways HTTP.

## 🏗️ Decisões Arquiteturais

### 1. Entidades Ricas (Rich Domain Model)
Em oposição ao modelo anêmico, nossas Entidades (`Boxer`, `Fight`) encapsulam suas próprias regras de negócio e validações lógicas (ex: restrições de peso, definição do Vencedor/Empate). Elas não dependem de nada externo.

### 2. Controladores Agnósticos (Agnostic Controllers)
Na Camada de Infraestrutura (`infra/http/controllers`), os controladores não importam objetos de Request/Response de frameworks (como Express). Eles implementam uma interface genérica de `Controller` e esperam uma `HttpRequest` pura. 
A ponte com o Express é feita através de um padrão de **Adaptador de Rota** (`expressRouteAdapter`), garantindo que o framework web seja apenas um "detalhe".

### 3. Comunicação Inter-Serviços via Ports & Adapters
O domínio de Lutas não conhece o domínio de Boxers. Para o módulo de Fights acessar os dados do Boxer, ele utiliza um **Port (Porta)** chamado `BoxerGateway`. Na infraestrutura, implementamos o **Adapter (Adaptador)** `BoxerGatewayFetch`, que faz a ponte real via protocolo HTTP (Fetch API) para a porta 3001.

### 4. Persistência em Memória
Para focar puramente no design de código e não em infraestrutura complexa de banco de dados, os repositórios reais (Prisma/Drizzle) foram substituídos por Padrões InMemory (`InMemoryBoxerRepository`, `InMemoryFightRepository`). Eles implementam os contratos (interfaces) de persistência e simulam perfeitamente o ciclo de vida do DB na memória RAM.

## 📁 Estrutura de Diretórios
O projeto segue uma hierarquia baseada em camadas rígidas:

```text
src/
├── shared/                       # Código base compartilhado
│   ├── entities/                 # Classe Base abstrata de Entity e ID
│   └── infra/http/               # Interfaces agnósticas (HttpRequest/Response) e Adaptadores Web
│
└── modules/                      # Sub-domínios do sistema
    ├── boxers/
    │   ├── domain/               # O Núcleo: Entidades, Value Objects e Contratos de Repositórios
    │   ├── application/          # A Orquestração: Casos de Uso e DTOs
    │   └── infra/                # Os Detalhes: Banco (In Memory), Controllers e o Express Server
    │
    └── fights/
        ├── domain/
        ├── application/          # Contém o 'Port' de Gateway para acessar os Boxers
        └── infra/                # Contém o 'Adapter' de Fetch para integrar com o microserviço 1
```

## 🚀 Como Rodar e Testar

O projeto expõe dois servidores HTTP independentes.
Abra dois terminais na raiz do projeto e execute:

**Terminal 1 (Microserviço de Lutadores):**
```bash
npx tsx src/modules/boxers/infra/boxer-server.ts
```

**Terminal 2 (Microserviço de Lutas):**
```bash
npx tsx src/modules/fights/infra/fight-server.ts
```

### Exemplos de Requisições:

**1. Criar Lutadores (POST :3001/boxers)**
```json
{
  "name": "Mike Tyson", "weight": 100, "victories": 50, "losses": 6, "draws": 0
}
```

**2. Criar uma Luta (POST :3002/fights)**
*(Usando os IDs retornados na criação dos lutadores)*
```json
{
  "redCornerBoxerId": "ID1",
  "blueCornerBoxerId": "ID2",
  "date": "2026-06-20T22:00:00.000Z"
}
```

**3. Registrar Resultado da Luta e Orquestrar Cartel (PATCH :3002/fights/:id/result)**
*(Isso atualizará a luta e disparará uma requisição PATCH automática no server 3001 para atualizar o Cartel do vencedor/perdedor)*
```json
{
  "isDraw": false,
  "rounds": 5,
  "winnerId": "ID1"
}
```
