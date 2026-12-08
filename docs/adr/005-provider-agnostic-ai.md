# ADR-005: Adoção de IA Local e Independente de Provedor

## Status

Aceito

## Data

08/12/2026

## Contexto

A plataforma exige um assistente de inteligência
artificial capaz de recuperar informações operacionais,
identificar riscos e gerar recomendações fundamentadas
em evidências.

O projeto não pode depender de APIs pagas de IA.

As respostas geradas devem ser validadas e as ações
operacionais devem permanecer controladas.

## Decisão

Utilizar Ollama como ambiente de execução local
dos modelos de linguagem.

Implementar uma interface de IA independente de
provedor, utilizando integrações compatíveis com
o AI SDK.

Disponibilizar ferramentas operacionais autorizadas
por meio do Model Context Protocol (MCP).

Validar respostas estruturadas utilizando Zod.

Restringir as ferramentas de IA a operações autorizadas
que respeitem o contexto da empresa cliente.

Exigir aprovação humana para ações sensíveis.

Selecionar o modelo de linguagem local após avaliar
a compatibilidade com o hardware e a capacidade
de execução de ferramentas.

## Alternativas consideradas

- Dependência direta de APIs comerciais de IA.
- Execução irrestrita de SQL gerado pela IA.
- Arquitetura dependente de um provedor específico.
- Respostas operacionais livres e sem validação.

## Justificativa

A inferência local evita cobranças por requisição.

A abstração dos provedores permite a substituição
futura dos modelos.

A validação estruturada reduz problemas relacionados
ao processamento de respostas inválidas.

Ferramentas controladas reduzem riscos de acesso
indevido aos dados e de ações operacionais inseguras.

## Consequências

### Positivas

- Nenhuma dependência obrigatória de APIs comerciais.
- Possibilidade de substituição dos provedores.
- Acesso operacional controlado.
- Recomendações rastreáveis.
- Validação estruturada das respostas.

### Negativas

- Limitações de desempenho da inferência local.
- Confiabilidade da execução de ferramentas
  dependente do modelo.
- Necessidade de avaliações adicionais.
- Respostas estruturadas não garantem precisão factual.

## Validação

As respostas da IA devem passar pela validação
dos schemas.

Afirmações operacionais devem referenciar
as evidências recuperadas.

Solicitações de ferramentas não autorizadas
devem ser rejeitadas.

Ações sensíveis devem exigir aprovação explícita.

A avaliação deve incluir precisão factual, latência,
execução de ferramentas e tratamento de falhas.

Respostas inválidas ou sem sustentação em evidências
devem ser tratadas de maneira segura.
