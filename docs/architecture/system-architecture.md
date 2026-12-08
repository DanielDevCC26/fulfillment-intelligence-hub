# Arquitetura do Sistema

## Fulfillment Intelligence Hub

**Versão:** 1.0.0
**Status:** Proposta
**Arquitetura:** Monólito modular com serviços auxiliares
**Estratégia de repositório:** Monorepo
**Estratégia de implantação:** Execução prioritariamente local

---

## 1. Visão geral da arquitetura

O Fulfillment Intelligence Hub adota uma arquitetura
modular, com execução prioritariamente local, projetada
para integrar gestão logística operacional, engenharia
de dados, aprendizado de máquina, inteligência artificial
generativa e automação de processos.

O sistema prioriza manutenibilidade, confiabilidade,
segurança, reprodutibilidade e custo financeiro zero.

O back-end operacional segue uma arquitetura de monólito
modular, apoiada por componentes dedicados ao processamento
de dados, ferramentas de IA e automação.

## 2. Princípios arquiteturais

- Separação de responsabilidades.
- Domínios de negócio modulares.
- Limites explícitos entre serviços.
- Comunicação com segurança de tipos.
- Consistência transacional.
- Isolamento de dados entre empresas.
- Segurança por padrão.
- Infraestrutura prioritariamente local.
- Integração de IA independente de provedor.
- Testes automatizados.
- Observabilidade da aplicação.
- Ambientes de desenvolvimento reproduzíveis.

## 3. Componentes do sistema

### 3.1 Aplicação front-end

Tecnologias:

- Next.js
- React
- TypeScript

Responsabilidades:

- Interface de autenticação.
- Dashboards de gestão operacional.
- Gestão de estoques e armazéns.
- Visualização do ciclo de vida dos pedidos.
- Interfaces de controle de qualidade.
- Gestão de expedição.
- Portal do cliente.
- Interface do assistente de IA.
- Configurações administrativas.

O front-end se comunica com o back-end por meio
de APIs REST autenticadas.

O acesso direto ao banco de dados pelo front-end
é proibido.

### 3.2 Aplicação back-end

Tecnologias:

- Node.js
- TypeScript
- Fastify
- Prisma
- Zod

Responsabilidades:

- Endpoints de API REST.
- Autenticação e autorização.
- Aplicação das regras de negócio.
- Alocação de estoque.
- Gestão do ciclo de vida dos pedidos.
- Gerenciamento do contexto da empresa cliente.
- Processamento de eventos de integração.
- Transactional Outbox.
- Registros de auditoria.
- Validação estruturada dos dados de entrada.

O back-end é organizado em módulos de negócio
independentes dentro de uma única aplicação implantável.

### 3.3 Banco de dados

Tecnologia:

- PostgreSQL

Responsabilidades:

- Persistência dos dados operacionais.
- Consistência transacional.
- Integridade relacional.
- Isolamento de dados entre empresas.
- Segurança em nível de linha.
- Trilhas de auditoria.
- Armazenamento de dados analíticos.
- Persistência de eventos de integração.

Schemas do banco de dados:

- operational
- raw
- trusted
- refined

As transações operacionais são separadas das
responsabilidades de processamento analítico.

O Prisma gerencia o acesso ao banco de dados
no nível da aplicação.

Migrations com SQL nativo implementam funcionalidades
específicas do PostgreSQL que exigem configuração direta.

### 3.4 Engenharia de dados

Tecnologias:

- Python
- Pandas
- SQL

Responsabilidades:

- Geração de dados sintéticos.
- Ingestão de dados.
- Validação de dados.
- Limpeza de dados.
- Deduplicação.
- Transformação de dados.
- Agregação analítica.
- Monitoramento da qualidade dos dados.

O processamento segue a arquitetura Raw, Trusted
e Refined.

### 3.5 Aprendizado de máquina

Tecnologias:

- Python
- Pandas
- Scikit-learn

Responsabilidades:

- Previsão de atrasos nas remessas.
- Previsão de demanda.
- Previsão de rupturas de estoque.
- Engenharia de atributos.
- Treinamento dos modelos.
- Avaliação dos modelos.
- Versionamento dos modelos.
- Persistência das previsões.

Os modelos devem ser avaliados utilizando estratégias
de validação apropriadas e métricas de desempenho
documentadas.

As limitações dos dados sintéticos devem ser
explicitamente registradas.

### 3.6 Inteligência artificial generativa

Tecnologias:

- Ollama
- AI SDK
- Zod
- Model Context Protocol

Responsabilidades:

- Assistência operacional em linguagem natural.
- Execução controlada de ferramentas.
- Recomendações fundamentadas em evidências.
- Geração de respostas estruturadas.
- Identificação de riscos operacionais.
- Solicitações de aprovação humana.
- Avaliação das respostas da IA.
- Monitoramento da utilização dos modelos.

O assistente de IA não deve possuir acesso
irrestrito ao banco de dados.

As informações operacionais são recuperadas por
ferramentas autorizadas que respeitam o contexto
da empresa cliente.

Ações sensíveis exigem aprovação humana explícita.

As interfaces dos provedores de IA devem permanecer
independentes de implementações específicas de modelos.

### 3.7 Automação de processos

Tecnologia:

- n8n Community Edition

Responsabilidades:

- Alertas de vencimento de lotes.
- Alertas de ruptura de estoque.
- Notificações de atrasos nas remessas.
- Geração de relatórios operacionais.
- Fluxos de aprovação humana.
- Processamento de eventos de integração.
- Monitoramento da execução dos workflows.
- Tratamento de falhas e novas tentativas.

Todos os workflows são executados localmente.

Integrações externas pagas são proibidas.

As notificações são entregues pela interface da
aplicação ou por canais externos simulados.

### 3.8 Infraestrutura

Tecnologias:

- Docker
- Docker Compose
- Terraform
- GitHub Actions

Responsabilidades:

- Orquestração dos serviços locais.
- Ambientes reproduzíveis.
- Configuração da infraestrutura.
- Validação automatizada.
- Integração contínua.
- Documentação da arquitetura em nuvem.

As definições Terraform poderão descrever uma
infraestrutura futura no Google Cloud.

Nenhum recurso em nuvem que gere cobranças será
provisionado.

As definições de infraestrutura em nuvem não serão
consideradas validadas em produção sem implantação real.

## 4. Arquitetura de comunicação

### Front-end para back-end

Protocolo: HTTP/REST.

Formato: JSON.

Autenticação: sessões autenticadas da aplicação
ou tokens de acesso validados.

### Back-end para PostgreSQL

Protocolo: conexão PostgreSQL.

Acesso: Prisma e SQL nativo controlado.

Segurança: funções do banco de dados, contexto da
empresa cliente, RLS e limites transacionais.

### Engenharia de dados para PostgreSQL

Protocolo: conexão PostgreSQL.

Acesso: funções dedicadas do banco de dados com
permissões limitadas.

Responsabilidades: ingestão, transformação,
agregação e processamento analítico.

### Assistente de IA para ferramentas operacionais

Protocolo: MCP e interfaces internas de serviço.

Acesso: ferramentas autorizadas que respeitam
o contexto da empresa cliente.

Comportamento padrão: somente leitura.

Operações sensíveis: aprovação humana explícita.

### Back-end para automação

Protocolo: webhooks HTTP e eventos Transactional Outbox.

Confiabilidade: novas tentativas, idempotência
e registros de execução.

### Integrações externas

Protocolo: APIs REST e webhooks simulados.

Categorias de integração:

- Marketplaces.
- Plataformas de comércio eletrônico.
- Sistemas ERP.
- Transportadoras.

Nenhuma credencial proprietária ou transação
externa real é necessária.

## 5. Fluxo de eventos operacionais

1. Um marketplace simulado envia um pedido.
2. O back-end valida o evento recebido.
3. Regras de idempotência impedem duplicidades.
4. A disponibilidade de estoque é verificada.
5. Lotes elegíveis são alocados utilizando FEFO.
6. O pedido entra no processo de separação.
7. Regras de embalagem e requisitos de kits são aplicados.
8. A inspeção de qualidade valida o pedido.
9. As opções de transporte são avaliadas.
10. O pedido é expedido.
11. Eventos de rastreamento atualizam o status da remessa.
12. Pipelines analíticos processam os dados operacionais.
13. Modelos preditivos identificam riscos operacionais.
14. Workflows de automação geram alertas.
15. O assistente de IA fornece análises fundamentadas
    em evidências.

## 6. Arquitetura de segurança

Controles de segurança:

- Autenticação.
- Controle de acesso baseado em funções.
- Segurança em nível de linha no PostgreSQL.
- Operações de banco contextualizadas por empresa.
- Funções de banco com privilégios mínimos.
- Validação dos dados de entrada.
- Armazenamento de senhas por hash.
- Gerenciamento de segredos.
- Registros de auditoria.
- Acesso controlado às ferramentas de IA.
- Aprovação humana para ações sensíveis.

As funções utilizadas pela aplicação não devem
possuir privilégios que permitam ignorar o RLS.

O contexto da empresa cliente deve ser estabelecido
e validado dentro dos limites transacionais apropriados.

## 7. Estrutura do repositório

    fulfillment-intelligence-hub/
      apps/
        web/
        api/
      services/
        data-engineering/
        machine-learning/
        ai/
        mcp/
      packages/
        shared/
        database/
      automation/
        n8n/
      infrastructure/
        docker/
        terraform/
      data/
        synthetic/
      tests/
        integration/
        e2e/
      docs/
        specifications/
        architecture/
        adr/
      scripts/
      .github/
        workflows/
      README.md
      .gitignore
      .env.example
      compose.yaml

Esta estrutura representa a organização planejada
do repositório.

Os diretórios serão introduzidos progressivamente,
conforme seus componentes forem implementados.

## 8. Estratégia de testes

### Testes unitários

Ferramentas:

- Vitest
- Pytest

Escopo:

- Regras de negócio.
- Schemas de validação.
- Transformações de dados.
- Cálculos de estoque.
- Funções auxiliares dos modelos.

### Testes de integração

Escopo:

- Comportamento das APIs REST.
- Transações do banco de dados.
- Isolamento entre empresas.
- Segurança em nível de linha.
- Processamento de eventos.
- Execução dos workflows.
- Execução das ferramentas de IA.

### Testes de ponta a ponta

Ferramenta:

- Playwright

Escopo:

- Autenticação.
- Criação de pedidos.
- Gestão de estoque.
- Inspeção de qualidade.
- Processamento de remessas.
- Interação com dashboards.
- Interação com o assistente de IA.

## 9. Observabilidade

A plataforma deve disponibilizar:

- Logs estruturados da aplicação.
- Identificadores de requisições.
- Identificadores de eventos de integração.
- Registros de execução dos pipelines de dados.
- Histórico de execução dos workflows.
- Registros de interações com a IA.
- Métricas de latência dos modelos.
- Trilhas de auditoria operacional.

Informações sensíveis não devem ser expostas nos logs.

## 10. Gestão de custos

Orçamento do projeto: R$ 0,00.

A arquitetura deve funcionar sem:

- APIs pagas de inteligência artificial.
- Infraestrutura paga em nuvem.
- Assinaturas pagas de automação.
- Serviços pagos de banco de dados.
- Serviços pagos de monitoramento.

Todos os serviços essenciais devem permitir
execução local.

As automações hospedadas no GitHub devem permanecer
dentro das condições de utilização gratuita.

## 11. Decisões arquiteturais

Decisões arquiteturais significativas são documentadas
por meio de Architecture Decision Records (ADRs).

Cada ADR contém:

- Contexto.
- Decisão.
- Alternativas consideradas.
- Justificativa.
- Consequências.
- Validação.
- Status.

## 12. Limitações da arquitetura

- Dados sintéticos não representam o desempenho
  operacional de empresas reais.
- O desempenho da IA local depende do hardware disponível.
- Integrações externas são simuladas.
- A infraestrutura em nuvem não está implantada.
- Processos regulatórios não constituem certificação
  oficial de conformidade.

Essas limitações devem permanecer explícitas na
documentação do projeto.
