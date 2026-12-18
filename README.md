# Elvis Guterres

**Full-stack engineer in Porto Alegre, Brazil. Java and Spring Boot on the back, React on the front, and AI wired into how software gets shipped.**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square)](https://www.linkedin.com/in/eguterres) [![Email](https://img.shields.io/badge/Email-57606a?style=flat-square)](mailto:elvisjunior2002@gmail.com) [![ShadowRealm](https://img.shields.io/badge/ShadowRealm-live-6a4ce2?style=flat-square)](https://shadowrealmrpg.com)

I have spent 4+ years on insurance and finance systems, from architecture to production. I measure before I change something and measure again after. Most of my code is in private repositories, so this page describes the work and links to what you can open.

## Recent results at work

| What I did | Before | After |
|---|---|---|
| Piloted a Spring Boot service on Quarkus native, with contract tests proving the same HTTP behavior | 9 s startup<br/>464 MiB memory | **0.06 s startup<br/>36 MiB memory** |
| Moved a geocoding engine out of the JVM heap and into PostGIS | 7 GiB max heap per pod | **256 MiB max heap per pod** |
| Parallelized the E2E regression suite and cached its dependencies | ~48 min | **~15 min** |
| Added hybrid search (BM25 + RRF) to the RAG service I built with Spring AI | Recall@5 of 0.73 | **Recall@5 of 0.80** |

I also built an MCP server that connects Claude Code to Azure DevOps, so an agent can take a work item to a tested pull request while people keep the approvals. The whole company adopted that workflow within two weeks.

## ShadowRealm

[<img src="./assets/shadowrealm-board.jpg" alt="ShadowRealm game board: a dungeon map with character and monster tokens, health bars and the scene panel" width="100%"/>](https://shadowrealmrpg.com)

A virtual tabletop for RPG groups, in Portuguese and running in the browser. **Live at [shadowrealmrpg.com](https://shadowrealmrpg.com).** I design, build and operate all of it.

- **Real-time table:** shared PixiJS board with tokens, walls and fog of war, plus chat and 3D physics dice, synced over WebSocket (STOMP).
- **Native character sheets:** D&D 5e, Vampire V20 and One Piece RPG, stored as schema-driven JSONB, with Cyberpunk RED in development.
- **AI features:** Claude traces the walls of a map from its image and turns PDF sheets into structured ones, with monthly quotas to control cost.
- **Stack:** Java 21, Spring Boot 3.5, PostgreSQL, React 19, TypeScript, Playwright, Docker, Railway and Cloudflare.

## Other projects

- **Study platform** (private): Go API, React and PostgreSQL, with a 39-tool MCP server that lets an agent research and create study plans, quizzes and flashcards.
- **dnd-rag** (private): fully local RAG in Python over a 397-page rulebook, with bge-m3 embeddings, BM25 and GPU reranking. Queries take under a second.
- **[Frontend styles gallery](https://github.com/ElvisGuterres/frontend-styles-gallery):** the same UI components built in 18 visual styles, in plain HTML, CSS and JavaScript. [See it live](https://elvisguterres.github.io/frontend-styles-gallery/).
- **Right now:** a small narrative game in Godot 4.

## Stack

| Area | What I use |
|---|---|
| **Backend** | Java 21, Spring Boot, Quarkus, Spring Security, JPA/Hibernate, Go |
| **Data and messaging** | PostgreSQL, PostGIS, Apache Kafka, Redis, Flyway |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand, PixiJS |
| **AI** | Claude API, AWS Bedrock, Spring AI, MCP servers, RAG, Python |
| **Delivery** | Docker, Kubernetes, AWS, Azure DevOps, GitHub Actions, Datadog |
| **Testing** | JUnit 5, Mockito, Testcontainers, Vitest, Playwright |

## Activity

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/activity-dark.svg"/>
  <img src="./assets/activity-light.svg" alt="GitHub contributions per week over the last year, public and private" width="100%"/>
</picture>

<sub>Public and private contributions, refreshed weekly by [a small script in this repo](./scripts/activity-card.mjs).</sub>

## Let's talk

I am open to mid-level and senior backend or full-stack roles, remote or hybrid in São Paulo, including international teams. Reach me on [LinkedIn](https://www.linkedin.com/in/eguterres) or by [email](mailto:elvisjunior2002@gmail.com).
