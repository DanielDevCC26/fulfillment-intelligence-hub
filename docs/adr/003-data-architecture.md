# ADR-003: Adoção do PostgreSQL e Arquitetura de Dados em Camadas

## Status

Aceito

## Data

08/12/2026

## Contexto

As operações de fulfillment exigem consistência
transacional, rastreabilidade de estoque, processamento
confiável de pedidos, análises históricas e isolamento
de dados entre empresas clientes.

As cargas de trabalho operacionais e analíticas possuem
responsabilidades e requisitos de qualidade distintos.

## Decisão

Adotar o PostgreSQL como banco de dados relacional
principal.

Organizar os dados em quatro schemas lógicos:

- operational
- raw
- trusted
- refined

O schema operational armazena os dados transacionais
do negócio.

O schema raw preserva os registros originais ingeridos.

O schema trusted armazena registros validados,
normalizados e deduplicados.

O schema refined disponibiliza conjuntos de dados
analíticos, indicadores de negócio e atributos
para aprendizado de máquina.

Utilizar Prisma para acesso aos dados operacionais
e SQL nativo para funcionalidades específicas
do banco de dados.

Implementar o padrão Transactional Outbox para
processamento confiável de eventos de integração.

## Alternativas consideradas

- SQLite como banco de dados principal.
- MongoDB como banco de dados principal.
- Bancos operacionais e analíticos separados.
- Schema único sem separação lógica dos dados.

## Justificativa

O PostgreSQL oferece integridade relacional,
transações, segurança nativa em nível de linha,
indexação, funções analíticas e organização
por schemas.

A separação lógica reduz os requisitos de infraestrutura
e preserva responsabilidades claras de processamento.

## Consequências

### Positivas

- Consistência transacional.
- Transformações de dados rastreáveis.
- Recursos nativos de segurança.
- Processamento analítico reproduzível.
- Redução dos custos de infraestrutura.

### Negativas

- Compartilhamento de recursos do banco de dados.
- Necessidade de monitoramento das cargas analíticas.
- Necessidade de coordenação cuidadosa das migrations
  com SQL nativo.

## Validação

As constraints do banco devem garantir a integridade
relacional.

Os pipelines devem validar contagens de registros,
deduplicação e consistência das transformações.

A alocação de estoque deve ser transacional.

Os consumidores de eventos Outbox devem implementar
processamento idempotente.

Os schemas analíticos devem garantir restrições
adequadas de acesso e isolamento entre empresas.
