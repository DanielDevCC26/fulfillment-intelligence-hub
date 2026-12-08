# ADR-006: Adoção de RBAC e RLS para Segurança Multicliente

## Status

Aceito

## Data

08/12/2026

## Contexto

A plataforma simula uma operação de fulfillment
que atende múltiplas marcas clientes independentes.

Os usuários devem acessar somente informações
permitidas por seu vínculo organizacional e pelas
funções atribuídas.

A filtragem no nível da aplicação é insuficiente
como único mecanismo de isolamento entre empresas.

## Decisão

Implementar uma arquitetura multicliente com banco
de dados compartilhado e identificadores de empresa
nos registros pertencentes a cada cliente.

Aplicar controle de acesso baseado em funções
(RBAC) na camada da aplicação.

Aplicar segurança em nível de linha (RLS) na
camada do banco de dados.

Estabelecer o contexto da empresa cliente dentro
de limites transacionais controlados.

Utilizar funções dedicadas do banco de dados
com privilégios mínimos.

Garantir que as funções utilizadas pela aplicação
não sejam proprietárias das tabelas protegidas
e não possuam o privilégio BYPASSRLS.

Aplicar isolamento entre empresas aos dados
operacionais e analíticos.

Exigir que ferramentas de IA e workflows de
automação respeitem os mesmos limites de autorização.

## Alternativas consideradas

- Filtragem somente no nível da aplicação.
- Banco de dados separado para cada empresa.
- Schema separado para cada empresa.
- Acesso administrativo irrestrito ao banco de dados.

## Justificativa

A arquitetura multicliente com banco compartilhado
reduz a complexidade da infraestrutura.

O RLS do PostgreSQL oferece uma camada adicional
de segurança no banco de dados.

O RBAC controla as operações de negócio permitidas.

Transações contextualizadas por empresa reduzem
o risco de vazamento de contexto entre conexões
do banco de dados.

## Consequências

### Positivas

- Autorização com defesa em profundidade.
- Isolamento consistente entre empresas.
- Gerenciamento centralizado do banco de dados.
- Controle de acesso auditável.

### Negativas

- Maior complexidade das migrations.
- Necessidade de testes adicionais das políticas
  de segurança.
- Necessidade de gerenciamento cuidadoso do
  pool de conexões.
- Processamentos privilegiados em segundo plano
  exigem autorização explicitamente projetada.

## Validação

Os testes automatizados devem verificar:

- Bloqueio de leituras entre empresas não autorizadas.
- Bloqueio de escritas entre empresas não autorizadas.
- Rejeição de operações sem autorização.
- Bloqueio de acesso na ausência de contexto da empresa.
- Ausência de vazamento de contexto na reutilização
  de conexões.
- Preservação do isolamento nas consultas analíticas.
- Respeito às permissões pelas ferramentas de IA.
- Respeito aos limites de autorização pelos workflows
  de automação.

Os registros de auditoria devem capturar eventos
relevantes de segurança sem expor credenciais
ou informações sensíveis.
