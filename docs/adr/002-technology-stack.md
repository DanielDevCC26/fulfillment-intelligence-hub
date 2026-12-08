# ADR-002: Adoção de TypeScript e Python como Stack Tecnológica

## Status

Aceito

## Data

08/12/2026

## Contexto

A plataforma exige um front-end responsivo, uma API
operacional confiável, processamento analítico,
aprendizado de máquina e integração com inteligência
artificial.

As tecnologias selecionadas devem permitir execução
local, testes automatizados, manutenibilidade e
custo financeiro zero.

## Decisão

Adotar a seguinte stack tecnológica principal:

- Next.js e React para o front-end.
- TypeScript para o desenvolvimento da aplicação.
- Node.js e Fastify para o back-end operacional.
- Prisma para acesso ao banco de dados.
- Zod para validação de schemas em tempo de execução.
- Python para engenharia de dados e aprendizado de máquina.
- Pandas para processamento analítico.
- Scikit-learn para modelagem preditiva.
- Vitest, Playwright e Pytest para testes automatizados.

## Alternativas consideradas

- Python e FastAPI como back-end principal.
- Express.js como framework principal de back-end.
- JavaScript sem tipagem estática.
- Arquitetura desenvolvida exclusivamente em Python.

## Justificativa

O TypeScript proporciona consistência nas definições
de tipos entre os componentes de front-end e back-end.

O Fastify permite o desenvolvimento modular de APIs
e a validação de requisições baseada em schemas.

O Python oferece um ecossistema consolidado para
processamento de dados, análise estatística e
aprendizado de máquina.

A stack selecionada também está alinhada às práticas
de engenharia compartilhadas publicamente por
profissionais do setor de fulfillment.

## Consequências

### Positivas

- Desenvolvimento com segurança de tipos.
- Ferramentas especializadas para análise de dados.
- Contratos de validação compartilhados.
- Ecossistema consolidado de testes automatizados.

### Negativas

- Necessidade de múltiplos ambientes de programação.
- Gerenciamento adicional de dependências.
- Necessidade de manutenção cuidadosa dos contratos
  de integração.

## Validação

Os contratos da aplicação devem ser validados
em tempo de execução.

A compilação TypeScript e os testes automatizados
em Python devem integrar o pipeline de integração
contínua.

As dependências devem utilizar definições de
versões reproduzíveis.
