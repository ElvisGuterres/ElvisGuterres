# Elvis Guterres

**Desenvolvedor full stack em São Paulo. Java e Spring Boot no backend, React no frontend e IA dentro do ciclo de entrega de software.**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square)](https://www.linkedin.com/in/eguterres) [![E-mail](https://img.shields.io/badge/E--mail-57606a?style=flat-square)](mailto:elvisjunior2002@gmail.com) [![ShadowRealm](https://img.shields.io/badge/ShadowRealm-no_ar-6a4ce2?style=flat-square)](https://shadowrealmrpg.com)

São mais de 4 anos em sistemas de seguros e do setor financeiro, da arquitetura à produção. Meço antes de mudar e meço de novo depois. Quase todo o meu código fica em repositórios privados, então esta página descreve o trabalho e aponta para o que dá para abrir.

## Resultados recentes no trabalho

| O que fiz | Antes | Depois |
|---|---|---|
| Piloto de um serviço Spring Boot em Quarkus nativo, com testes de contrato provando o mesmo comportamento HTTP | startup de 9 s<br/>464 MiB de memória | **startup de 0,06 s<br/>36 MiB de memória** |
| Tirei um motor de geocoding da heap da JVM e levei para o PostGIS | heap máxima de 7 GiB por pod | **heap máxima de 256 MiB por pod** |
| Paralelizei a suíte de regressão E2E e coloquei cache nas dependências | ~48 min | **~15 min** |
| Busca híbrida (BM25 + RRF) no serviço de RAG que construí com Spring AI | Recall@5 de 0,73 | **Recall@5 de 0,80** |

Também construí um MCP server que liga o Claude Code ao Azure DevOps: o agente leva um work item até um pull request testado, e as aprovações continuam com as pessoas. A empresa inteira adotou esse fluxo em duas semanas.

## ShadowRealm

[<img src="./assets/shadowrealm-board.jpg" alt="Tabuleiro do ShadowRealm: mapa de masmorra com tokens de personagens e monstros, barras de vida e o painel de cenas" width="100%"/>](https://shadowrealmrpg.com)

Mesa virtual de RPG em português, direto no navegador. **No ar em [shadowrealmrpg.com](https://shadowrealmrpg.com).** Projeto, desenvolvo e opero tudo.

- **Mesa em tempo real:** tabuleiro compartilhado em PixiJS com tokens, paredes e névoa de guerra, além de chat e dados 3D com física, sincronizados por WebSocket (STOMP).
- **Fichas nativas:** D&D 5e, Vampiro V20 e One Piece RPG, guardadas em JSONB orientado a schema, com Cyberpunk RED em desenvolvimento.
- **IA:** o Claude traça as paredes do mapa a partir da imagem e transforma fichas em PDF em fichas estruturadas, com cota mensal para controlar o custo.
- **Stack:** Java 21, Spring Boot 3.5, PostgreSQL, React 19, TypeScript, Playwright, Docker, Railway e Cloudflare.

## Outros projetos

- **Plataforma de estudos** (privado): API em Go, React e PostgreSQL, com um MCP server de 39 ferramentas que deixa um agente pesquisar e montar planos de estudo, simulados e flashcards.
- **dnd-rag** (privado): RAG 100% local em Python sobre um livro de regras de 397 páginas, com embeddings bge-m3, BM25 e reranking na GPU. Cada consulta leva menos de um segundo.
- **[Galeria de estilos de frontend](https://github.com/ElvisGuterres/frontend-styles-gallery):** os mesmos componentes de interface em 18 estilos visuais, só com HTML, CSS e JavaScript. [Veja no ar](https://elvisguterres.github.io/frontend-styles-gallery/).
- **Agora:** um pequeno jogo narrativo em Godot 4.

## Stack

| Área | O que uso |
|---|---|
| **Backend** | Java 21, Spring Boot, Quarkus, Spring Security, JPA/Hibernate, Go |
| **Dados e mensageria** | PostgreSQL, PostGIS, Apache Kafka, Redis, Flyway |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand, PixiJS |
| **IA** | Claude API, AWS Bedrock, Spring AI, MCP servers, RAG, Python |
| **Entrega** | Docker, Kubernetes, AWS, Azure DevOps, GitHub Actions, Datadog |
| **Testes** | JUnit 5, Mockito, Testcontainers, Vitest, Playwright |

## Atividade

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/activity-dark.svg"/>
  <img src="./assets/activity-light.svg" alt="Contribuições no GitHub por semana no último ano, públicas e privadas" width="100%"/>
</picture>

<sub>Contribuições públicas e privadas, atualizadas toda semana por [um script deste repositório](./scripts/activity-card.mjs).</sub>

## Vamos conversar

Estou aberto a vagas de backend ou full stack, de nível pleno ou sênior, remotas ou presenciais e híbridas em São Paulo, inclusive em times internacionais. Me chame no [LinkedIn](https://www.linkedin.com/in/eguterres) ou por [e-mail](mailto:elvisjunior2002@gmail.com).
