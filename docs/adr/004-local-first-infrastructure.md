# ADR-004: Adoção de Infraestrutura Local com Custo Zero

## Status

Aceito

## Data

08/12/2026

## Contexto

O projeto possui um orçamento financeiro rigoroso
de R$ 0,00.

Todas as funcionalidades essenciais devem estar
disponíveis sem assinaturas pagas, APIs comerciais
ou cobranças de infraestrutura em nuvem.

O ambiente de desenvolvimento utiliza Windows,
VS Code e PowerShell.

## Decisão

Adotar uma estratégia de infraestrutura
prioritariamente local.

Utilizar Docker e Docker Compose para orquestrar
os serviços compatíveis da aplicação.

Utilizar PostgreSQL local, n8n Community Edition
e Ollama para as funcionalidades essenciais.

Utilizar Terraform para descrever uma futura
infraestrutura em nuvem.

Utilizar GitHub Actions para validação automatizada
dentro das condições de utilização gratuita.

Não provisionar recursos faturáveis no Google Cloud.

## Alternativas consideradas

- Serviços comerciais de banco de dados gerenciado.
- Implantação paga em nuvem.
- Plataformas pagas de automação.
- Assinaturas comerciais de APIs de IA.
- Créditos temporários de serviços em nuvem.

## Justificativa

A execução local elimina a dependência de
infraestrutura paga e de APIs comerciais.

A conteinerização permite ambientes reproduzíveis.

A infraestrutura como código demonstra planejamento
de implantação sem exigir provisionamento real
de recursos em nuvem.

## Consequências

### Positivas

- Nenhuma dependência obrigatória de serviços pagos.
- Controle sobre o ambiente de desenvolvimento.
- Instalação local reproduzível.
- Menor exposição a cobranças inesperadas.

### Negativas

- Desempenho dependente do hardware local.
- Ausência de garantias de disponibilidade em nuvem.
- Necessidade de alternativas para demonstração pública.
- Infraestrutura em nuvem sem validação de implantação.

## Validação

Todos os serviços essenciais devem funcionar localmente.

Nenhuma conta de faturamento deve ser necessária
para o funcionamento normal da plataforma.

As definições Terraform devem passar por formatação
e validação de configuração.

A implantação real em nuvem está fora das restrições
financeiras atuais.

As licenças e condições de utilização gratuita
das ferramentas devem ser verificadas antes
da instalação ou ativação.
