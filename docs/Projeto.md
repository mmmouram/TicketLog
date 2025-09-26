# Projeto de Modernização: FuelDesbloq (CFML → Java 21 + Spring Boot 3 + React 18)

## Sumário

- [Visão Geral](#visão-geral)
- [AS-IS (Legado)](#as-is-legado)
- [TO-BE (Modernizado)](#to-be-modernizado)
- [Decisões de Arquitetura](#decisões-de-arquitetura)
- [Estrutura de Diretórios](#estrutura-de-diretórios)
- [Fluxo Principal Modernizado](#fluxo-principal-modernizado)
- [Segurança](#segurança)
- [Dados e Migração](#dados-e-migração)
- [Testes](#testes)
- [Deploy e Contêineres](#deploy-e-contêineres)
- [Documentação e Mapeamento](#documentação-e-mapeamento)

---

## Visão Geral

Modernização do sistema de desbloqueio de lote de cartões, originalmente em ColdFusion (CFML/CFScript), para uma stack moderna:

- **Backend:** Java 21 + Spring Boot 3 (REST, JPA/Hibernate)
- **Frontend:** React 18 + TypeScript (Vite)
- **Banco de Dados:** PostgreSQL (adaptável para MySQL/SQLServer/Oracle)
- **Deploy:** Docker (docker-compose), pronto para cloud/on-prem
- **Documentação:** OpenAPI 3.0, Swagger UI

---

## AS-IS (Legado)

- **Tecnologia:** ColdFusion (CFML/CFScript)
- **Arquivos principais:** `FuelDesbloqLoteForm.cfm`, `FuelDesbloqLoteLista.cfm`, `FuelDesbloqLoteOk.cfm`
- **Banco:** Consultas SQL diretas, procedures, tabelas como `lote_embosse`, `cartao_usuario_cartao`, etc.
- **Integrações:** HTTP, email, jobs, arquivos (detectar conforme código)
- **Autenticação:** Sessão CFML (Session.*)
- **Tratamento de erros:** Mensagens em tela, sem padronização JSON

---

## TO-BE (Modernizado)

- **Backend:**  
  - Java 21, Spring Boot 3, JPA/Hibernate
  - REST Controllers (`/api/fuel-desbloq-lotes`)
  - OpenAPI 3.0 (`/docs/openapi.yaml`)
  - Services, Repositories, Entities
  - Configuração por `application.yml` (dev/test/prod)
  - Tratamento de erros global com JSON padronizado (`@ControllerAdvice`)
  - JWT para autenticação (pode ser desabilitado se não houver no legado)
  - Jobs: `@Scheduled` (para rotinas)
  - Integrações: WebClient (HTTP), Spring Mail (email)
  - Migrations: Flyway (`/backend/src/main/resources/db/migration`)
- **Frontend:**  
  - React 18 + TypeScript (Vite)
  - React Router
  - Axios para chamadas REST
  - Formulários com React Hook Form
  - Testes com Jest + React Testing Library
- **Deploy:**  
  - Dockerfiles para backend e frontend
  - `docker-compose.yml` para orquestração local
- **Documentação:**  
  - OpenAPI 3.0 (`/docs/openapi.yaml`)
  - Mapeamento CF → Java/React (`/docs/Mapeamento_CF-para-Java-React.csv`)
  - Este documento (`/docs/Projeto.md`)

---

## Decisões de Arquitetura

- **Banco de Dados:**  
  - Padrão: PostgreSQL (pode ser adaptado para outros via JPA)
  - Migrations com Flyway
- **Segurança:**  
  - JWT ativado por padrão. Se o legado não exigir autenticação, pode ser desabilitado (ver `application.yml` e SecurityConfig).
- **Tratamento de Erros:**  
  - Todas as respostas de erro são JSON padronizado para fácil consumo pelo frontend.
- **Integrações Externas:**  
  - HTTP: Spring WebClient
  - Email: Spring Mail
  - Jobs: `@Scheduled`
  - Arquivos: Spring Resource/IO
- **Testes:**  
  - Backend: JUnit 5, Mockito, Testcontainers
  - Frontend: Jest, React Testing Library
- **Deploy:**  
  - Docker para backend, frontend e banco
  - Variáveis de ambiente para segredos (ex: JWT, DB)

---

## Estrutura de Diretórios

```
/backend   # Java 21, Spring Boot 3, JPA, REST, Flyway
/frontend  # React 18 + TypeScript (Vite)
/docs      # Documentação, OpenAPI, mapeamento CF → Java/React
/ops       # Dockerfiles, docker-compose, scripts de infra
```

---

## Fluxo Principal Modernizado

- **Listagem de Lotes para Desbloqueio:**  
  - GET `/api/fuel-desbloq-lotes?cdCliente=...&cdTipoCartao=...`
  - Frontend: `/fuel-desbloq-lote` (tabela de lotes, botão "Desbloquear", link para visualizar cartões)
- **Visualização de Cartões do Lote:**  
  - GET `/api/fuel-desbloq-lotes/{id}` (detalhes do lote)
  - Frontend: `/fuel-desbloq-lote/lista?cd_lote_embosse=...`
- **Desbloqueio de Cartões:**  
  - POST/PUT em endpoints REST (mock/simulado no frontend)
  - Frontend: `/fuel-desbloq-lote/ok?cd_lote=...&cdu=...`
- **Tratamento de Erros:**  
  - JSON padronizado, exibido em alertas no frontend

---

## Segurança

- **JWT:**  
  - Ativado por padrão (ver `application.yml`)
  - Se o legado não exigir autenticação, pode ser desabilitado (marcar como hipótese)
- **Usuários:**  
  - Tabela `usuario_web` para autenticação (pode ser expandida)

---

## Dados e Migração

- **Migrations:**  
  - Flyway (`/backend/src/main/resources/db/migration/V1__init.sql`)
  - Estrutura baseada nas tabelas do legado, adaptada para JPA
- **Conversão de Queries:**  
  - Queries CFML convertidas para métodos JPA/Repository
  - Procedures migradas para lógica de serviço ou jobs

---

## Testes

- **Backend:**  
  - Testes unitários e de integração (JUnit, Mockito, Testcontainers)
- **Frontend:**  
  - Testes de componentes e integração (Jest, React Testing Library)
- **Cobertura:**  
  - Scripts de cobertura em ambos os projetos

---

## Deploy e Contêineres

- **Docker:**  
  - `/ops/Dockerfile.backend` (Spring Boot)
  - `/ops/Dockerfile.frontend` (Vite/React)
  - `/ops/docker-compose.yml` (backend, frontend, db)
- **Ambiente:**  
  - Pronto para rodar localmente ou em cloud (AWS/Azure/GCP/On-prem)
  - Variáveis de ambiente para segredos e configurações

---

## Documentação e Mapeamento

- **OpenAPI:**  
  - `/docs/openapi.yaml` (Swagger UI)
- **Mapeamento CF → Java/React:**  
  - `/docs/Mapeamento_CF-para-Java-React.csv`
- **Este documento:**  
  - `/docs/Projeto.md` (AS-IS, TO-BE, decisões, overview)

---

**Repositório CF (origem):** `<URL>`  
**Banco de dados:** `<PostgreSQL/MySQL/SQLServer/Oracle>`  
**Integrações externas:** `<HTTP/filas/jobs/email/arquivos>`  
**Ambiente de deploy:** `<Docker/K8s> em <AWS/Azure/GCP/On-prem>`  
**Objetivo:** Entregar código executável equivalente ao legado, com testes básicos, contêiner e documentação mínima.

---