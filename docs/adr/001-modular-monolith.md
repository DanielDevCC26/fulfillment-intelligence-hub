# ADR-001: Adoção de Monorepo e Monólito Modular

## Status

Aceito

## Data

08/12/2026

## Contexto

O Fulfillment Intelligence Hub integra múltiplos domínios
de negócio, pipelines de dados, aprendizado de máquina,
inteligência artificial e automação de processos.

O projeto exige limites claros entre componentes,
sem introduzir complexidade operacional desnecessária.

O desenvolvimento é realizado por um único desenvolvedor,
sob restrições rigorosas de orçamento e prazo.

## Decisão

Adotar a estratégia de monorepo e uma arquitetura
de monólito modular para o back-end operacional.

Os componentes de engenharia de dados, aprendizado
de máquina, ferramentas de IA e automação atuarão
como serviços auxiliares, com limites explícitos
de comunicação.

Os módulos de negócio manterão responsabilidades
independentes dentro da aplicação back-end.

## Alternativas consideradas

- Arquitetura distribuída de microsserviços.
- Múltiplos repositórios independentes.
- Aplicação monolítica sem organização modular.

## Justificativa

- Simplifica o desenvolvimento local.
- Reduz a complexidade da infraestrutura.
- Facilita os testes de integração.
- Centraliza a documentação e o versionamento.
- Preserva os limites entre domínios de negócio.
- Permite a futura extração de serviços quando justificada.

## Consequências

### Positivas

- Configuração simplificada do ambiente.
- Maior facilidade de implantação e depuração.
- Menor sobrecarga operacional.
- Padrões consistentes de desenvolvimento.

### Negativas

- Ciclo de implantação compartilhado pelo back-end.
- Possibilidade de acoplamento entre módulos.
- Necessidade de gerenciamento disciplinado
  das dependências.

## Validação

Os limites entre módulos devem ser documentados
e testados.

Os módulos de negócio devem evitar dependências
diretas desnecessárias entre si.

A extração de serviços será considerada somente
quando sustentada por requisitos técnicos mensuráveis.
