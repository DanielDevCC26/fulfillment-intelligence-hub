# Modelagem do Banco de Dados

## 1. Objetivo

Definir a estrutura de dados do Fulfillment Intelligence Hub, garantindo
integridade, rastreabilidade, segurança, isolamento entre empresas e suporte
às operações logísticas e analíticas da plataforma.

## 2. Princípios de modelagem

- Arquitetura multicliente.
- Integridade referencial.
- Normalização dos dados operacionais.
- Rastreabilidade das movimentações.
- Controle de acesso baseado em papéis.
- Isolamento de dados por empresa.
- Processamento transacional.
- Idempotência das integrações.
- Separação entre dados operacionais e analíticos.
- Auditoria de operações críticas.

## 3. Organização dos schemas

### 3.1. operational

Responsável pelos dados transacionais e pelas operações da plataforma.

### 3.2. raw

Responsável pelo armazenamento dos dados brutos recebidos de fontes externas.

### 3.3. trusted

Responsável pelos dados tratados, padronizados e validados.

### 3.4. refined

Responsável pelos dados preparados para análises, indicadores,
dashboards e modelos de aprendizado de máquina.

## 4. Domínios conceituais

### 4.1. Identidade e segurança

- Tenant: empresa cliente da plataforma.
- User: usuário da plataforma.
- Role: papel de acesso.
- Permission: permissão operacional.
- TenantMembership: vínculo entre usuário e empresa.
- MembershipRole: associação entre vínculo e papel.
- RolePermission: associação entre papel e permissão.
- AuditLog: registro de auditoria.

### 4.2. Catálogo de produtos

- Brand: marca comercial.
- Product: produto comercializado.
- ProductCategory: categoria de produto.
- ProductVariant: variação comercial e SKU.
- ProductBatch: lote de fabricação.
- RegulatoryDocument: documento regulatório simulado.

### 4.3. Armazenagem e estoque

- Warehouse: armazém.
- WarehouseZone: zona de armazenagem.
- StorageLocation: posição física de armazenamento.
- InventoryBalance: saldo de estoque por lote e localização.
- InventoryMovement: movimentação de estoque.
- InventoryReservation: reserva de estoque.
- InboundShipment: recebimento de mercadorias.
- InboundShipmentItem: item de recebimento.
- InventoryCount: inventário físico.
- InventoryCountItem: item de contagem física.

### 4.4. Clientes e pedidos

- Customer: cliente final ou empresarial.
- CustomerAddress: endereço do cliente.
- SalesChannel: canal de vendas.
- Order: pedido comercial.
- OrderItem: item do pedido.
- OrderAddress: endereço registrado no momento do pedido.
- OrderStatusHistory: histórico de status.
- PickingTask: tarefa de separação.
- PickingTaskItem: item da tarefa de separação.
- PackingTask: tarefa de embalagem.

### 4.5. Personalização e montagem

- Kit: conjunto comercial de produtos.
- KitComponent: componente de um kit.
- PackagingMaterial: material de embalagem.
- PackagingRule: regra de personalização.
- GiftRule: regra de inclusão de brindes.
- PackagingConsumption: consumo de materiais.
- GiftAllocation: brinde associado ao pedido.

### 4.6. Controle de qualidade

- QualityInspection: inspeção de qualidade.
- QualityInspectionItem: item inspecionado.
- QualityIncident: ocorrência de qualidade.
- ReturnRequest: solicitação de devolução.
- ReturnItem: item devolvido.
- ReturnInspection: inspeção de devolução.
- CustomerComplaint: reclamação de cliente.

### 4.7. Transporte e expedição

- Carrier: transportadora.
- ShippingService: modalidade de transporte.
- ShippingQuote: cotação de frete.
- Shipment: expedição de pedido.
- ShipmentItem: item expedido.
- TrackingEvent: evento de rastreamento.
- DeliveryOccurrence: ocorrência de entrega.
- ServiceLevelAgreement: acordo de nível de serviço.

### 4.8. Integrações externas

- Integration: configuração de integração externa.
- WebhookEvent: evento recebido por webhook.
- IntegrationExecution: registro de execução.
- IdempotencyKey: controle de idempotência.
- OutboxEvent: evento transacional pendente de publicação.
- OutboxDeliveryAttempt: tentativa de publicação de evento.

### 4.9. Inteligência operacional

- MetricDefinition: definição de indicador.
- MetricSnapshot: registro histórico de indicador.
- OperationalAlert: alerta operacional.
- DemandForecast: previsão de demanda.
- DelayPrediction: previsão de atraso.
- StockoutPrediction: previsão de ruptura de estoque.
- DemandSpikeEvent: evento de aumento atípico de demanda.
- ModelVersion: versão de modelo preditivo.
- ModelEvaluation: avaliação de desempenho do modelo.

### 4.10. Inteligência artificial

- AIConversation: conversa com o assistente.
- AIMessage: mensagem da conversa.
- AIToolExecution: execução de ferramenta.
- AIEvidence: evidência utilizada em uma resposta.
- AIApprovalRequest: solicitação de aprovação humana.
- AIEvaluation: avaliação de resposta.
- AIExecutionMetric: métrica de execução do assistente.

### 4.11. Automação

- AutomationWorkflow: definição de fluxo automatizado.
- AutomationExecution: execução de fluxo.
- AutomationExecutionAttempt: tentativa de execução.
- Notification: notificação operacional.
- NotificationDelivery: registro de entrega de notificação.

## 5. Relacionamentos conceituais

- Uma empresa possui múltiplas marcas, produtos, usuários e pedidos.
- Um usuário pode participar de múltiplas empresas.
- Um vínculo entre usuário e empresa pode possuir múltiplos papéis.
- Um papel pode possuir múltiplas permissões.
- Uma marca possui múltiplos produtos.
- Um produto possui uma ou mais variações comerciais.
- Uma variação comercial pode possuir múltiplos lotes.
- Um armazém possui múltiplas zonas de armazenagem.
- Uma zona possui múltiplas posições de armazenamento.
- Um lote pode estar distribuído entre múltiplas posições.
- Um saldo de estoque pertence a um lote e a uma posição.
- Um cliente pode realizar múltiplos pedidos.
- Um pedido possui um ou mais itens.
- Um pedido pode possuir múltiplas reservas de estoque.
- Um pedido pode possuir múltiplas tarefas de separação.
- Um kit possui múltiplos componentes.
- Um pedido pode consumir múltiplos materiais de embalagem.
- Um pedido pode receber múltiplas inspeções de qualidade.
- Um pedido pode possuir múltiplas expedições.
- Uma expedição possui um ou mais itens expedidos.
- Uma expedição possui múltiplos eventos de rastreamento.
- Uma devolução possui um ou mais itens devolvidos.
- Uma integração pode receber múltiplos eventos externos.
- Um evento transacional pode possuir múltiplas tentativas de publicação.
- Um modelo preditivo pode possuir múltiplas avaliações.
- Uma conversa com inteligência artificial possui múltiplas mensagens.
- Uma mensagem pode estar associada a ferramentas e evidências.
- Um fluxo automatizado pode possuir múltiplas execuções.

## 6. Regras fundamentais de integridade

- Impedir acesso não autorizado entre empresas.
- Impedir saldos de estoque negativos.
- Impedir expedição de produtos vencidos ou bloqueados.
- Priorizar lotes conforme a estratégia FEFO.
- Impedir reservas superiores ao estoque disponível.
- Impedir duplicação de pedidos provenientes de integrações.
- Garantir disponibilidade dos componentes antes da montagem de kits.
- Exigir aprovação de qualidade antes da expedição.
- Garantir rastreabilidade dos lotes expedidos.
- Preservar o histórico de movimentações e alterações de status.
- Exigir inspeção antes da reintegração de produtos devolvidos ao estoque.
- Registrar operações críticas em trilhas de auditoria.
- Garantir atomicidade entre alterações transacionais e eventos Outbox.
- Exigir aprovação humana para ações sensíveis de inteligência artificial.

## 7. Estratégia de isolamento

As entidades pertencentes a empresas deverão possuir identificação explícita
do tenant, direta ou por relacionamento protegido.

O isolamento será aplicado por meio de:

- Autenticação.
- RBAC.
- Row-Level Security.
- Restrições relacionais.
- Contexto transacional de empresa.
- Auditoria.
- Testes automatizados de segurança.

As entidades compartilhadas deverão possuir regras explícitas de acesso.

## 8. Evolução da modelagem

A modelagem conceitual servirá como referência para a definição dos atributos,
tipos de dados, chaves primárias, chaves estrangeiras, índices, restrições,
políticas de segurança e migrações.

A implementação física será realizada de forma incremental, respeitando
as dependências entre os domínios e os critérios de aceitação do projeto.

## 9. Padrões de modelagem lógica

### 9.1. Nomenclatura

- Entidades Prisma: PascalCase.
- Atributos Prisma: camelCase.
- Tabelas PostgreSQL: snake_case.
- Colunas PostgreSQL: snake_case.
- Valores de enumeração: UPPER_SNAKE_CASE.
- Identificadores técnicos em inglês.
- Documentação funcional em português brasileiro.

### 9.2. Identificadores

- Utilizar UUID como padrão para identificadores primários.
- Utilizar chaves estrangeiras para garantir integridade referencial.
- Utilizar chaves compostas quando necessárias para garantir unicidade.
- Utilizar restrições compostas para impedir relacionamentos entre tenants.
- Não utilizar identificadores comerciais externos como chaves primárias.

### 9.3. Tipos de dados

- Identificadores: UUID.
- Textos: TEXT ou VARCHAR com limites justificados.
- Quantidades unitárias: INTEGER.
- Quantidades fracionárias: NUMERIC.
- Valores monetários: NUMERIC com precisão definida.
- Percentuais e probabilidades: NUMERIC ou DOUBLE PRECISION,
  conforme a finalidade.
- Datas de fabricação e validade: DATE.
- Datas e horários de eventos: TIMESTAMPTZ.
- Indicadores booleanos: BOOLEAN.
- Dados semiestruturados: JSONB.

### 9.4. Campos de controle

As entidades deverão possuir, quando aplicável:

- id: identificador único.
- tenant_id: identificação da empresa.
- created_at: data e horário de criação.
- updated_at: data e horário da última atualização.
- created_by: usuário responsável pela criação.
- updated_by: usuário responsável pela atualização.
- deleted_at: data e horário de exclusão lógica.
- version: controle de concorrência otimista.

### 9.5. Datas e horários

- Armazenar instantes temporais com referência UTC.
- Converter horários para o fuso apropriado na interface.
- Preservar datas de validade como datas de calendário.
- Registrar separadamente o horário de ocorrência e o horário
  de recebimento de eventos externos.

### 9.6. Integridade e exclusão

- Utilizar NOT NULL para atributos obrigatórios.
- Utilizar UNIQUE para restrições de unicidade.
- Utilizar CHECK para restrições de domínio.
- Priorizar RESTRICT em relacionamentos com registros históricos.
- Utilizar CASCADE somente quando a dependência justificar.
- Utilizar exclusão lógica quando houver necessidade de preservação.
- Impedir alterações indevidas em registros de auditoria.
- Preservar históricos transacionais e rastreabilidade.

### 9.7. Concorrência e transações

- Executar operações críticas dentro de transações.
- Proteger alterações concorrentes de estoque.
- Garantir atomicidade entre reservas e atualização de saldos.
- Garantir atomicidade entre operações de negócio e eventos Outbox.
- Utilizar mecanismos de idempotência em operações repetíveis.
- Definir estratégias de repetição para conflitos transacionais.

### 9.8. Segurança

- Aplicar isolamento por tenant nas entidades privadas.
- Utilizar papéis distintos para administração e aplicação.
- Impedir que o usuário da aplicação contorne políticas RLS.
- Armazenar senhas exclusivamente como hashes seguros.
- Não armazenar credenciais externas em texto simples.
- Minimizar a exposição de dados pessoais em logs.
- Utilizar dados sintéticos nas demonstrações públicas.

### 9.9. Estratégia de índices

- Indexar chaves estrangeiras conforme os padrões de consulta.
- Priorizar índices compostos com tenant_id em consultas multicliente.
- Indexar datas de validade para operações FEFO.
- Indexar status e datas relevantes para processamento operacional.
- Avaliar índices parciais para registros ativos ou pendentes.
- Validar o desempenho utilizando EXPLAIN ANALYZE.
- Evitar índices redundantes ou sem justificativa operacional.

## 10. Distribuição das entidades entre schemas

### 10.1. Schema operational

Responsável pelas operações transacionais da plataforma.

Domínios:

- Identidade e segurança.
- Catálogo de produtos.
- Armazenagem e estoque.
- Clientes e pedidos.
- Personalização e montagem.
- Controle de qualidade.
- Transporte e expedição.
- Integrações externas.
- Inteligência artificial.
- Automação.

Também armazenará os alertas operacionais que exigem
acompanhamento ou intervenção humana.

### 10.2. Schema raw

Responsável pela ingestão e preservação dos dados originais.

Entidades previstas:

- RawOrder: pedido recebido de fonte externa.
- RawInventory: registro externo de estoque.
- RawShipment: registro externo de expedição.
- RawTrackingEvent: evento externo de rastreamento.
- RawReturn: registro externo de devolução.
- RawIntegrationPayload: conteúdo original de integração.
- IngestionBatch: lote de ingestão.

Características:

- Preservação do conteúdo original.
- Identificação da fonte.
- Identificação do tenant.
- Registro da data de recebimento.
- Controle de integridade por checksum.
- Rastreabilidade da ingestão.

### 10.3. Schema trusted

Responsável pelos dados tratados e validados.

Entidades previstas:

- TrustedOrder.
- TrustedOrderItem.
- TrustedInventory.
- TrustedShipment.
- TrustedTrackingEvent.
- TrustedReturn.
- TrustedProduct.
- TrustedCustomer.
- DataQualityResult.
- PipelineExecution.
- RejectedRecord.

Características:

- Padronização de tipos e formatos.
- Tratamento de valores ausentes.
- Remoção controlada de duplicidades.
- Validação de regras de qualidade.
- Rastreabilidade até a origem.
- Registro de inconsistências.
- Controle de processamento incremental.

### 10.4. Schema refined

Responsável pelo consumo analítico e preditivo.

Dimensões previstas:

- DimDate.
- DimTenant.
- DimBrand.
- DimProduct.
- DimWarehouse.
- DimCarrier.
- DimSalesChannel.
- DimCustomer.

Tabelas fato previstas:

- FactOrder.
- FactOrderItem.
- FactInventorySnapshot.
- FactInventoryMovement.
- FactShipment.
- FactQualityInspection.
- FactReturn.
- FactShippingCost.

Entidades de inteligência operacional:

- MetricDefinition.
- MetricSnapshot.
- DemandForecast.
- DelayPrediction.
- StockoutPrediction.
- DemandSpikeEvent.
- ModelVersion.
- ModelEvaluation.

Características:

- Modelagem dimensional.
- Granularidade explicitamente definida.
- Indicadores históricos.
- Consultas analíticas otimizadas.
- Suporte aos dashboards.
- Suporte aos modelos preditivos.
- Rastreabilidade das transformações.

### 10.5. Fluxo de dados

Os dados provenientes de fontes externas serão preservados
no schema raw.

Os processos de engenharia de dados transformarão registros
brutos em dados validados no schema trusted.

Os dados tratados serão transformados em estruturas
analíticas no schema refined.

Os dados transacionais do schema operational também poderão
alimentar os pipelines analíticos por meio de extrações
controladas e eventos transacionais.

### 10.6. Controle de acesso entre schemas

- A aplicação transacional acessará o schema operational.
- Os processos de ingestão escreverão no schema raw.
- Os processos de transformação acessarão raw e trusted.
- Os processos analíticos acessarão trusted e refined.
- Os dashboards consumirão dados por interfaces autorizadas.
- O assistente de IA utilizará ferramentas com acesso controlado.
- Os processos de machine learning utilizarão dados autorizados.
- Nenhum serviço receberá privilégios administrativos
  desnecessários.
- O isolamento entre tenants será preservado em todas as camadas.

## 11. Ciclos de vida das entidades operacionais

### 11.1. Pedidos

Estados previstos:

- RECEIVED: recebido.
- VALIDATED: validado.
- RESERVED: estoque reservado.
- PICKING: em separação.
- PACKING: em embalagem.
- QUALITY_CHECK: em inspeção de qualidade.
- READY_TO_SHIP: pronto para expedição.
- SHIPPED: expedido.
- DELIVERED: entregue.
- CANCELLED: cancelado.
- ON_HOLD: temporariamente bloqueado.

### 11.2. Lotes

Estados previstos:

- AVAILABLE: disponível.
- QUARANTINED: em quarentena.
- BLOCKED: bloqueado.
- EXPIRED: vencido.
- DEPLETED: esgotado.

A disponibilidade deverá considerar também a data de validade,
independentemente do estado registrado.

### 11.3. Reservas de estoque

Estados previstos:

- ACTIVE: reserva ativa.
- CONSUMED: reserva consumida.
- RELEASED: reserva liberada.
- EXPIRED: reserva expirada.

### 11.4. Inspeções de qualidade

Estados previstos:

- PENDING: aguardando inspeção.
- IN_PROGRESS: inspeção em andamento.
- APPROVED: aprovada.
- REJECTED: reprovada.

### 11.5. Expedições

Estados previstos:

- PENDING: aguardando processamento.
- READY: pronta para coleta.
- COLLECTED: coletada.
- IN_TRANSIT: em transporte.
- OUT_FOR_DELIVERY: em rota de entrega.
- DELIVERED: entregue.
- DELIVERY_FAILED: tentativa de entrega malsucedida.
- RETURNED: retornada.
- CANCELLED: cancelada.

### 11.6. Devoluções

Estados previstos:

- REQUESTED: solicitada.
- APPROVED: autorizada.
- REJECTED: recusada.
- IN_TRANSIT: em transporte.
- RECEIVED: recebida.
- UNDER_INSPECTION: em inspeção.
- COMPLETED: concluída.
- CANCELLED: cancelada.

### 11.7. Eventos Outbox

Estados previstos:

- PENDING: aguardando publicação.
- PROCESSING: em processamento.
- PUBLISHED: publicado.
- FAILED: falha recuperável.
- DEAD_LETTER: limite de tentativas atingido.

### 11.8. Execuções de automação

Estados previstos:

- PENDING: aguardando execução.
- RUNNING: em execução.
- WAITING_APPROVAL: aguardando aprovação.
- SUCCESS: concluída com sucesso.
- FAILED: falha.
- CANCELLED: cancelada.

### 11.9. Aprovações de inteligência artificial

Estados previstos:

- PENDING: aguardando decisão humana.
- APPROVED: aprovada.
- REJECTED: rejeitada.
- EXPIRED: prazo de aprovação expirado.
- EXECUTED: ação autorizada executada.
- EXECUTION_FAILED: falha na execução autorizada.

### 11.10. Regras de transição

- Permitir somente transições de estado autorizadas.
- Registrar alterações relevantes no histórico.
- Identificar o responsável pela alteração.
- Registrar data, horário e motivo da alteração.
- Impedir transições incompatíveis com as regras de negócio.
- Liberar reservas não consumidas em cancelamentos autorizados.
- Impedir expedição sem aprovação de qualidade.
- Tratar falhas recuperáveis de forma idempotente.
- Impedir a execução de ações sensíveis sem aprovação válida.
- Considerar expedições parciais e devoluções independentes
  do estado geral do pedido.

## 12. Granularidade dos dados analíticos

### 12.1. Tabelas fato

Cada tabela fato deverá possuir uma granularidade explícita.

- FactOrder: um registro por pedido.
- FactOrderItem: um registro por item de pedido.
- FactInventorySnapshot: um registro por data, tenant,
  armazém, localização, SKU e lote.
- FactInventoryMovement: um registro por movimentação de estoque.
- FactShipment: um registro por expedição.
- FactQualityInspection: um registro por inspeção de qualidade.
- FactReturn: um registro por item de devolução.
- FactShippingCost: um registro por componente de custo
  associado a uma expedição.

### 12.2. Dimensões analíticas

- DimDate: calendário analítico.
- DimTenant: identificação da empresa.
- DimBrand: características da marca.
- DimProduct: características do produto e SKU.
- DimWarehouse: características do armazém.
- DimCarrier: características da transportadora.
- DimSalesChannel: características do canal de vendas.
- DimCustomer: segmentação do cliente.

### 12.3. Histórico dimensional

- Preservar alterações relevantes nas dimensões.
- Utilizar Slowly Changing Dimensions do tipo 1 para
  correções que não exigem histórico.
- Utilizar Slowly Changing Dimensions do tipo 2 quando
  houver necessidade de preservar o contexto histórico.
- Registrar períodos de vigência das versões históricas.
- Garantir que os fatos sejam associados à versão
  dimensional correspondente ao evento.

### 12.4. Indicadores operacionais

A estrutura analítica deverá permitir o cálculo de:

- Volume de pedidos.
- Assertividade dos pedidos.
- Percentual de pedidos expedidos em até 24 horas.
- Tempo médio de processamento.
- Tempo médio de entrega.
- Percentual de entregas dentro do prazo.
- Giro de estoque.
- Taxa de ocupação dos armazéns.
- Acuracidade de estoque.
- Taxa de ruptura de estoque.
- Taxa de devolução.
- Taxa de reclamações.
- Perdas por vencimento.
- Custo logístico por pedido.
- Desempenho por transportadora.
- Desempenho por marca e canal de vendas.

### 12.5. Preparação para machine learning

Os dados analíticos deverão permitir a construção de
variáveis relacionadas a:

- Histórico de demanda.
- Sazonalidade.
- Volume de pedidos.
- Campanhas comerciais.
- Disponibilidade de estoque.
- Capacidade operacional.
- Tempo de processamento.
- Histórico de atrasos.
- Desempenho das transportadoras.
- Ocorrências de qualidade.
- Aumentos atípicos de demanda.

As variáveis deverão considerar exclusivamente informações
disponíveis no momento de referência da previsão, evitando
vazamento de dados futuros.

### 12.6. Integridade analítica

- Impedir duplicação de registros na mesma granularidade.
- Preservar o isolamento entre tenants.
- Garantir rastreabilidade até os dados de origem.
- Validar a consistência entre totais operacionais e analíticos.
- Evitar dupla contagem em relacionamentos entre tabelas fato.
- Registrar a data de atualização dos dados.
- Garantir a reprodutibilidade das transformações.
- Minimizar a exposição de dados pessoais.
- Documentar as fórmulas e os denominadores dos indicadores.

## 13. Segurança e isolamento relacional

### 13.1. Classificação das entidades

As entidades serão classificadas em:

- Globais: compartilhadas mediante regras explícitas de acesso.
- Privadas: pertencentes exclusivamente a um tenant.
- Associativas: responsáveis por relacionamentos entre entidades.
- Históricas: responsáveis pela preservação de eventos e auditorias.

### 13.2. Integridade entre tenants

- Utilizar tenant_id nas entidades privadas.
- Garantir unicidade da combinação entre tenant_id e id
  nas entidades referenciadas por outras entidades privadas.
- Utilizar chaves estrangeiras compostas para impedir
  relacionamentos entre registros de tenants diferentes.
- Validar o pertencimento dos registros em operações de escrita.
- Impedir alterações não autorizadas de tenant_id.

### 13.3. Papéis técnicos do banco de dados

Papéis previstos:

- fulfillment_admin: administração e migrações.
- fulfillment_app: operações da aplicação.
- fulfillment_ingestion: ingestão de dados externos.
- fulfillment_pipeline: transformação de dados.
- fulfillment_analytics: consultas analíticas autorizadas.
- fulfillment_readonly: consultas controladas de leitura.

Os privilégios serão concedidos conforme as responsabilidades
de cada papel técnico.

### 13.4. Row-Level Security

- Habilitar RLS nas tabelas privadas.
- Aplicar políticas específicas para leitura e escrita.
- Utilizar FORCE ROW LEVEL SECURITY quando aplicável.
- Impedir que os papéis de execução sejam proprietários
  das tabelas protegidas.
- Impedir privilégios SUPERUSER e BYPASSRLS nos papéis
  utilizados pelos serviços.
- Negar acesso quando o contexto de tenant estiver ausente.
- Aplicar políticas WITH CHECK nas operações de escrita.
- Revogar privilégios desnecessários concedidos a PUBLIC.

### 13.5. Contexto transacional

- Determinar o tenant a partir da identidade autenticada.
- Validar o vínculo do usuário com a empresa.
- Definir o contexto de tenant dentro da transação.
- Utilizar configuração local à transação.
- Impedir vazamento de contexto entre conexões reutilizadas.
- Não confiar exclusivamente no tenant informado pelo cliente.
- Utilizar consultas parametrizadas.
- Restringir o acesso direto ao banco de dados aos serviços autorizados.

O contexto transacional complementa a autenticação e a autorização,
mas não substitui a segurança da aplicação.

### 13.6. Auditoria

Registrar, quando aplicável:

- Tenant responsável.
- Usuário ou serviço responsável.
- Operação executada.
- Entidade afetada.
- Identificador do registro.
- Data e horário.
- Identificador de correlação.
- Resultado da operação.

Informações sensíveis deverão ser omitidas ou mascaradas
nos registros de auditoria.

### 13.7. Critérios de validação

- Um tenant não pode consultar registros de outro tenant.
- Um tenant não pode alterar registros de outro tenant.
- Um tenant não pode excluir registros de outro tenant.
- Um tenant não pode criar relacionamentos com registros
  pertencentes a outro tenant.
- Uma operação sem contexto válido deve falhar de forma segura.
- A reutilização de conexões não pode expor dados indevidos.
- Os serviços devem possuir somente os privilégios necessários.
- O isolamento deve ser preservado nas camadas analíticas.

## 14. Integridade de estoque

### 14.1. Composição do saldo

O saldo de estoque deverá distinguir:

- Quantidade física.
- Quantidade reservada.
- Quantidade bloqueada.
- Quantidade disponível.
- Quantidade em trânsito.

As quantidades reservadas e bloqueadas deverão representar
parcelas não sobrepostas do estoque físico.

A quantidade disponível será calculada conforme a expressão:

Quantidade disponível = quantidade física - quantidade reservada

- quantidade bloqueada.

A quantidade em trânsito será controlada separadamente
e não poderá ser considerada disponível antes da confirmação
do recebimento.

### 14.2. Restrições de integridade

- A quantidade física não pode ser negativa.
- A quantidade reservada não pode ser negativa.
- A quantidade bloqueada não pode ser negativa.
- A quantidade disponível não pode ser negativa.
- A soma das quantidades reservadas e bloqueadas
  não pode superar a quantidade física.
- Cada saldo deve identificar tenant, localização e lote.
- O SKU associado ao saldo deve corresponder ao SKU do lote.
- Não permitir movimentações sem identificação de origem
  ou justificativa operacional.

### 14.3. Movimentações

Tipos previstos:

- RECEIPT: recebimento.
- RESERVATION: reserva.
- RESERVATION_RELEASE: liberação de reserva.
- PICKING: separação.
- SHIPMENT: expedição.
- TRANSFER: transferência.
- RETURN: devolução.
- ADJUSTMENT_IN: ajuste positivo.
- ADJUSTMENT_OUT: ajuste negativo.
- BLOCK: bloqueio.
- UNBLOCK: desbloqueio.
- DISPOSAL: descarte.

As movimentações deverão registrar as quantidades afetadas,
o responsável, o motivo, a origem, o destino e a referência
à operação correspondente.

Reservas, bloqueios e separações não deverão provocar
reduções duplicadas do estoque físico.

A atualização dos saldos deverá ocorrer conforme a natureza
de cada movimentação.

### 14.4. Concorrência

- Executar reservas e movimentações em transações.
- Utilizar bloqueios de registros ou atualizações condicionais.
- Impedir reservas concorrentes acima do estoque disponível.
- Definir uma ordem consistente de aquisição de bloqueios.
- Tratar conflitos transacionais e deadlocks.
- Aplicar tentativas limitadas de repetição.
- Garantir que operações repetidas não dupliquem movimentações.

### 14.5. Inventário físico

- Registrar sessões de contagem.
- Identificar os produtos, lotes e localizações contados.
- Comparar quantidades físicas e quantidades registradas.
- Registrar divergências.
- Exigir justificativa para ajustes.
- Preservar o histórico de contagens e correções.
- Aplicar ajustes aprovados de maneira transacional.

### 14.6. Capacidade de armazenagem

- Registrar capacidade das posições de armazenamento.
- Definir unidades de medida compatíveis.
- Considerar dimensões, peso ou volume quando aplicável.
- Registrar ocupação atual.
- Identificar posições indisponíveis.
- Impedir alocações incompatíveis com as regras de capacidade.

## 15. Gestão de lotes e estratégia FEFO

### 15.1. Identificação dos lotes

Cada lote deverá possuir, quando aplicável:

- Identificador interno.
- Tenant.
- SKU.
- Código comercial do lote.
- Data de fabricação.
- Data de validade.
- Status operacional.
- Origem do recebimento.
- Referências documentais.

A combinação entre tenant, SKU e código comercial do lote
deverá ser única.

### 15.2. Critérios de elegibilidade

Um lote será elegível para reserva quando:

- Pertencer ao tenant autorizado.
- Corresponder ao SKU solicitado.
- Estiver disponível no armazém selecionado.
- Possuir quantidade disponível suficiente ou parcial.
- Não estiver bloqueado ou em quarentena.
- Não estiver vencido.
- Atender às regras de validade mínima do produto ou cliente.

### 15.3. Ordenação FEFO

A seleção deverá priorizar:

1. Data de validade mais próxima.
2. Data de recebimento mais antiga.
3. Identificador estável para desempate.

Produtos sem controle de validade deverão utilizar uma
estratégia de ordenação explicitamente definida.

### 15.4. Rastreabilidade

- Identificar os lotes utilizados em cada pedido.
- Identificar as quantidades expedidas de cada lote.
- Permitir rastreamento do recebimento até a expedição.
- Permitir identificar pedidos afetados por bloqueios de lotes.
- Preservar referências históricas mesmo após o esgotamento.
- Registrar ocorrências relacionadas à qualidade.

### 15.5. Controle de validade

- Gerar alertas de vencimento próximo.
- Impedir novas reservas de lotes vencidos.
- Revalidar a validade antes da expedição.
- Bloquear operações incompatíveis com a validade.
- Registrar perdas e descartes.
- Permitir configuração de antecedência dos alertas.

A verificação de validade deverá considerar a data operacional
e o fuso horário aplicável ao armazém.

### 15.6. Documentação regulatória

- Registrar documentos simulados associados aos produtos e lotes.
- Registrar tipo, referência, emissão e validade documental.
- Permitir identificação de documentos ausentes ou vencidos.
- Não representar os documentos sintéticos como certificações reais.

## 16. Integridade dos pedidos

### 16.1. Identificação comercial

Cada pedido deverá possuir:

- Identificador interno.
- Tenant.
- Cliente.
- Canal de vendas.
- Referência comercial externa, quando aplicável.
- Tipo de operação B2B ou B2C.
- Status operacional.
- Datas relevantes.
- Valores comerciais e moeda.

A identificação externa deverá ser única dentro do contexto
do tenant e da integração ou canal correspondente.

### 16.2. Itens de pedido

- Cada pedido deverá possuir pelo menos um item.
- Cada item deverá identificar um SKU ou configuração comercial.
- As quantidades deverão ser positivas.
- Os valores monetários deverão utilizar precisão decimal.
- Os preços registrados deverão preservar o contexto comercial
  do momento da compra.
- Alterações posteriores no catálogo não deverão modificar
  retroativamente os pedidos.

### 16.3. Endereços

- Preservar o endereço utilizado no momento do pedido.
- Não alterar pedidos históricos quando o cliente atualizar
  seu cadastro.
- Minimizar a exposição de dados pessoais.
- Utilizar endereços sintéticos nas demonstrações públicas.

### 16.4. Reservas

- Associar reservas aos itens de pedido.
- Permitir reservas distribuídas entre múltiplos lotes.
- Controlar quantidades reservadas, consumidas e liberadas.
- Impedir reservas superiores à necessidade do item.
- Liberar reservas em cancelamentos autorizados.
- Registrar expiração de reservas quando aplicável.

### 16.5. Separação e embalagem

- Identificar o responsável pela separação.
- Registrar os lotes e quantidades separados.
- Comparar os itens solicitados com os itens separados.
- Registrar divergências.
- Controlar o início e a conclusão das tarefas.
- Preservar o histórico das operações.

### 16.6. Expedições parciais

- Permitir múltiplas expedições para um pedido.
- Associar itens expedidos aos respectivos itens de pedido.
- Controlar quantidades expedidas acumuladas.
- Impedir expedições superiores às quantidades autorizadas.
- Derivar o progresso do pedido a partir de suas operações.
- Não considerar um pedido integralmente expedido enquanto
  houver quantidades pendentes não canceladas.

### 16.7. Cancelamentos

- Validar o estado atual do pedido.
- Liberar reservas ainda não consumidas.
- Registrar justificativa e responsável.
- Preservar movimentações já realizadas.
- Utilizar devoluções ou operações compensatórias quando
  houver mercadorias expedidas.

## 17. Kits, brindes e personalização

### 17.1. Composição de kits

- Associar cada kit a uma configuração comercial.
- Registrar os componentes e suas quantidades.
- Impedir componentes com quantidades inválidas.
- Impedir referências circulares em composições.
- Preservar a composição utilizada em pedidos históricos.

### 17.2. Disponibilidade de kits

A disponibilidade de um kit virtual deverá considerar
a quantidade disponível de cada componente.

A quantidade máxima montável será limitada pelo componente
com menor disponibilidade proporcional.

Kits previamente montados deverão possuir controle próprio
de estoque e rastreabilidade dos componentes utilizados.

### 17.3. Montagem

- Validar a disponibilidade dos componentes.
- Reservar os componentes necessários.
- Registrar os lotes utilizados.
- Impedir consumo duplicado de componentes.
- Executar alterações de estoque de maneira transacional.

### 17.4. Personalização de embalagens

As regras de embalagem poderão considerar:

- Tenant.
- Marca.
- Canal de vendas.
- Produto.
- Quantidade.
- Tipo de pedido.
- Campanha comercial.
- Período de vigência.

As regras deverão possuir prioridade e critérios
determinísticos para resolução de conflitos.

### 17.5. Materiais de embalagem

- Controlar disponibilidade dos materiais.
- Registrar consumo por pedido ou expedição.
- Registrar perdas e ajustes.
- Impedir consumo superior à disponibilidade.
- Permitir alertas de reposição.

### 17.6. Brindes

- Definir critérios de elegibilidade.
- Controlar períodos de vigência.
- Validar disponibilidade.
- Registrar brindes efetivamente concedidos.
- Impedir duplicação indevida.
- Preservar o histórico da regra aplicada.

## 18. Controle de qualidade e devoluções

### 18.1. Inspeções de qualidade

Cada inspeção deverá registrar:

- Tenant.
- Pedido, tarefa ou expedição relacionada.
- Responsável pela inspeção.
- Data e horário.
- Resultado.
- Itens esperados.
- Itens efetivamente inspecionados.
- Divergências identificadas.
- Observações e evidências, quando aplicável.

### 18.2. Aprovação

- Impedir aprovação com divergências críticas pendentes.
- Impedir expedição sem aprovação válida.
- Associar a aprovação aos itens e quantidades inspecionados.
- Invalidar aprovações quando alterações relevantes ocorrerem.
- Preservar o histórico das inspeções anteriores.

### 18.3. Ocorrências

Tipos previstos:

- Produto incorreto.
- Quantidade incorreta.
- Produto danificado.
- Embalagem inadequada.
- Lote incompatível.
- Produto vencido.
- Documento ausente.
- Divergência de identificação.

As ocorrências deverão possuir classificação, gravidade,
responsável, status e resolução.

### 18.4. Devoluções

- Associar devoluções aos pedidos originais.
- Identificar os itens e quantidades devolvidos.
- Impedir devoluções acumuladas superiores às quantidades expedidas.
- Registrar o motivo da devolução.
- Registrar recebimento físico.
- Exigir inspeção antes da destinação definitiva.

### 18.5. Destinação dos produtos devolvidos

Destinações previstas:

- RESTOCK: reintegração ao estoque.
- QUARANTINE: quarentena.
- DISPOSAL: descarte.
- RETURN_TO_SUPPLIER: devolução ao fornecedor.

A reintegração dependerá de aprovação de qualidade,
validade e condições adequadas do produto.

### 18.6. Reclamações

- Associar reclamações ao cliente e ao pedido.
- Registrar categoria e descrição.
- Registrar datas de abertura e resolução.
- Controlar status e responsável.
- Permitir associação com ocorrências de qualidade.
- Utilizar os registros na composição dos indicadores.

## 19. Transporte e expedição

### 19.1. Transportadoras

- Registrar identificação da transportadora.
- Registrar modalidades de serviço.
- Registrar regiões atendidas.
- Registrar condições comerciais simuladas.
- Permitir ativação e desativação de serviços.

### 19.2. Cotações

Cada cotação deverá registrar:

- Pedido ou expedição relacionada.
- Transportadora.
- Modalidade.
- Valor estimado.
- Moeda.
- Prazo estimado.
- Data de geração.
- Data de expiração, quando aplicável.
- Critérios utilizados na simulação.

### 19.3. Seleção de transporte

A seleção poderá considerar:

- Menor custo.
- Menor prazo.
- Melhor desempenho histórico.
- Restrições operacionais.
- Acordos de nível de serviço.
- Preferências configuradas pelo tenant.

A decisão deverá ser rastreável.

### 19.4. Expedição

- Identificar o pedido de origem.
- Identificar o armazém responsável.
- Identificar os itens e lotes expedidos.
- Registrar a transportadora selecionada.
- Registrar o código de rastreamento.
- Registrar datas previstas e efetivas.
- Registrar os custos logísticos.
- Validar estoque, validade e qualidade antes da confirmação.

### 19.5. Rastreamento

- Preservar o histórico de eventos.
- Registrar horário de ocorrência e recebimento.
- Tratar eventos duplicados.
- Tratar eventos recebidos fora de ordem.
- Impedir regressões indevidas de status.
- Registrar ocorrências de entrega.

### 19.6. Acordos de nível de serviço

- Definir metas por tenant, canal ou modalidade.
- Registrar o evento inicial de medição.
- Registrar prazos acordados.
- Definir critérios de cumprimento.
- Permitir identificação de risco de atraso.
- Preservar a configuração aplicável ao pedido histórico.

## 20. Integrações e idempotência

### 20.1. Configuração de integrações

Cada integração deverá identificar:

- Tenant.
- Tipo de sistema externo.
- Provedor.
- Status.
- Configuração não sensível.
- Referência segura às credenciais.
- Datas de criação e atualização.

As integrações serão simuladas no ambiente de portfólio.

### 20.2. Recebimento de webhooks

- Registrar identificador externo do evento.
- Identificar o tenant e a integração.
- Validar autenticidade quando aplicável.
- Preservar o conteúdo original autorizado.
- Registrar horário de recebimento.
- Registrar status de processamento.
- Registrar erros de validação.
- Impedir processamento duplicado.

### 20.3. Chaves de idempotência

A chave deverá considerar:

- Tenant.
- Integração ou contexto operacional.
- Tipo de operação.
- Identificador idempotente.

A combinação deverá possuir restrição de unicidade.

O registro poderá armazenar:

- Hash da solicitação.
- Status de processamento.
- Referência ao resultado.
- Data de criação.
- Data de conclusão.
- Prazo de retenção.

### 20.4. Reutilização de chaves

- Solicitações equivalentes deverão reutilizar o resultado
  quando a operação já estiver concluída.
- Solicitações incompatíveis com uma chave existente
  deverão ser rejeitadas.
- Operações concorrentes deverão respeitar a unicidade.
- Falhas recuperáveis deverão possuir tratamento explícito.
- A expiração de chaves não deverá permitir duplicação
  de registros comerciais protegidos por outras restrições.

### 20.5. Tratamento de falhas

- Registrar erros de processamento.
- Classificar falhas recuperáveis e definitivas.
- Utilizar tentativas limitadas.
- Aplicar intervalos progressivos entre tentativas.
- Permitir reprocessamento autorizado.
- Preservar a rastreabilidade das execuções.

## 21. Transactional Outbox

### 21.1. Objetivo

Garantir consistência entre alterações realizadas no banco
de dados e os eventos destinados a outros componentes.

### 21.2. Estrutura dos eventos

Cada evento deverá possuir:

- Identificador único.
- Tenant.
- Tipo de evento.
- Versão do contrato.
- Tipo de entidade de origem.
- Identificador da entidade de origem.
- Conteúdo estruturado.
- Identificador de correlação.
- Identificador de causalidade, quando aplicável.
- Status.
- Quantidade de tentativas.
- Data de criação.
- Data prevista para próxima tentativa.
- Data de publicação.
- Informações de erro não sensíveis.

### 21.3. Atomicidade

A alteração de negócio e a criação do evento Outbox
deverão ocorrer dentro da mesma transação.

Se a transação falhar, nenhuma das alterações deverá
ser persistida.

### 21.4. Processamento

- Selecionar eventos pendentes elegíveis.
- Utilizar bloqueios apropriados para processamento concorrente.
- Evitar que múltiplos trabalhadores reivindiquem o mesmo evento.
- Registrar a reivindicação e o prazo de processamento.
- Recuperar eventos abandonados após expiração do prazo.
- Registrar tentativas e resultados.
- Aplicar intervalos progressivos em falhas recuperáveis.
- Encaminhar falhas definitivas para tratamento controlado.

### 21.5. Garantias de entrega

O mecanismo adotará entrega pelo menos uma vez.

Consumidores deverão ser idempotentes, pois falhas entre
a publicação e a confirmação podem provocar novas entregas.

O mecanismo não deverá prometer entrega exatamente uma vez
sem garantias adicionais comprovadas.

### 21.6. Ordenação

- Preservar a ordenação quando exigida pelo domínio.
- Utilizar sequência ou versão da entidade quando necessário.
- Tratar eventos recebidos fora de ordem.
- Não depender exclusivamente do horário de criação
  para estabelecer ordenação causal.

### 21.7. Eventos de domínio previstos

- ORDER_RECEIVED.
- ORDER_VALIDATED.
- INVENTORY_RESERVED.
- INVENTORY_RESERVATION_RELEASED.
- PICKING_COMPLETED.
- PACKING_COMPLETED.
- QUALITY_APPROVED.
- QUALITY_REJECTED.
- SHIPMENT_CREATED.
- SHIPMENT_DISPATCHED.
- SHIPMENT_DELIVERED.
- RETURN_RECEIVED.
- INVENTORY_ADJUSTED.
- STOCK_LOW.
- BATCH_EXPIRING.
- DELIVERY_DELAY_RISK.
- DEMAND_SPIKE_DETECTED.

## 22. Engenharia de dados e rastreabilidade

### 22.1. Ingestão

- Identificar a origem dos registros.
- Registrar lotes de ingestão.
- Registrar horários de recebimento.
- Preservar o conteúdo original autorizado.
- Registrar checksum.
- Identificar duplicidades.
- Preservar o tenant de origem.

### 22.2. Transformação

- Padronizar tipos e formatos.
- Normalizar datas e horários.
- Padronizar identificadores.
- Tratar valores ausentes.
- Validar domínios e relacionamentos.
- Registrar inconsistências.
- Encaminhar registros inválidos para tratamento.

### 22.3. Processamento incremental

- Registrar o último ponto de processamento.
- Utilizar marcadores de progresso quando apropriado.
- Considerar eventos recebidos com atraso.
- Permitir reprocessamento controlado.
- Evitar duplicação de registros analíticos.
- Garantir consistência após interrupções.

### 22.4. Linhagem de dados

Cada transformação deverá permitir identificar:

- Fonte original.
- Lote de ingestão.
- Execução do pipeline.
- Versão da transformação.
- Registro de origem.
- Registro resultante.
- Data de processamento.

### 22.5. Qualidade dos dados

Dimensões de qualidade:

- Completude.
- Unicidade.
- Validade.
- Consistência.
- Integridade referencial.
- Atualidade.
- Rastreabilidade.

### 22.6. Registros rejeitados

- Preservar referência ao registro original.
- Registrar a regra de qualidade violada.
- Registrar motivo da rejeição.
- Registrar data de identificação.
- Permitir correção e reprocessamento autorizado.
- Evitar exposição desnecessária de dados pessoais.

### 22.7. Reconciliação

- Comparar quantidades entre as camadas.
- Comparar totais monetários.
- Comparar registros processados e rejeitados.
- Identificar divergências.
- Registrar resultados de reconciliação.
- Impedir publicação de dados críticos inconsistentes.

## 23. Persistência de machine learning

### 23.1. Registro de modelos

Cada versão de modelo deverá registrar:

- Identificador.
- Nome técnico.
- Versão.
- Tipo de problema.
- Algoritmo.
- Configuração de treinamento.
- Referência ao conjunto de dados.
- Período de treinamento.
- Versão das variáveis.
- Referência ao artefato.
- Checksum do artefato.
- Status.
- Data de criação.

### 23.2. Avaliações

Registrar métricas apropriadas ao problema.

Para classificação:

- Accuracy.
- Precision.
- Recall.
- F1-score.
- ROC-AUC, quando aplicável.
- PR-AUC, quando aplicável.

Para regressão e previsão:

- MAE.
- RMSE.
- WAPE, quando aplicável.
- Erro por horizonte de previsão.

### 23.3. Previsões

Cada previsão deverá registrar:

- Tenant.
- Modelo e versão utilizados.
- Entidade ou contexto previsto.
- Momento de referência.
- Horizonte da previsão.
- Resultado estimado.
- Probabilidade ou intervalo, quando aplicável.
- Data de geração.
- Referência às variáveis utilizadas.

### 23.4. Tipos de previsão

- Risco de atraso.
- Demanda futura.
- Risco de ruptura de estoque.
- Aumento atípico de demanda.

### 23.5. Monitoramento

- Comparar previsões com resultados observados.
- Registrar degradação de desempenho.
- Identificar mudanças na distribuição dos dados.
- Preservar avaliações históricas.
- Permitir comparação entre versões.
- Registrar limitações dos modelos.

### 23.6. Reprodutibilidade

- Registrar sementes aleatórias.
- Registrar parâmetros relevantes.
- Registrar versões das dependências.
- Identificar conjuntos de treinamento e avaliação.
- Preservar separação temporal quando aplicável.
- Impedir vazamento de informações futuras.

Os artefatos de modelos deverão ser armazenados de maneira
controlada, com referências persistidas no banco de dados.

## 24. Persistência de inteligência artificial

### 24.1. Conversas

- Identificar tenant e usuário.
- Registrar início e atualização.
- Registrar status.
- Preservar o contexto autorizado.
- Impedir acesso entre tenants.

### 24.2. Mensagens

Cada mensagem deverá registrar:

- Conversa.
- Autor ou papel.
- Conteúdo autorizado.
- Data e horário.
- Modelo utilizado, quando aplicável.
- Status de processamento.
- Identificador de correlação.

### 24.3. Execuções de ferramentas

Registrar:

- Ferramenta solicitada.
- Versão da ferramenta.
- Tenant.
- Usuário responsável.
- Parâmetros validados.
- Resultado autorizado.
- Status.
- Tempo de execução.
- Informações de erro não sensíveis.

As ferramentas deverão respeitar as permissões do usuário
e o isolamento do tenant.

### 24.4. Evidências

- Identificar a origem da informação.
- Registrar referências aos dados consultados.
- Registrar o período de referência.
- Associar evidências às respostas.
- Diferenciar dados observados de estimativas.
- Permitir auditoria das informações apresentadas.

### 24.5. Aprovação humana

Cada solicitação de aprovação deverá registrar:

- Tenant.
- Usuário solicitante.
- Ação proposta.
- Parâmetros da ação.
- Justificativa.
- Nível de risco.
- Status.
- Responsável pela decisão.
- Data de solicitação.
- Data de decisão.
- Prazo de validade.
- Resultado da execução.

### 24.6. Integridade das aprovações

- Impedir execução sem aprovação válida.
- Vincular a aprovação à ação e aos parâmetros autorizados.
- Impedir reutilização indevida.
- Invalidar aprovações expiradas.
- Revalidar permissões antes da execução.
- Registrar tentativas e resultados.
- Impedir alteração silenciosa da ação após aprovação.

### 24.7. Métricas de execução

Registrar, quando disponíveis:

- Provedor.
- Modelo.
- Versão.
- Latência.
- Quantidade de tokens de entrada.
- Quantidade de tokens de saída.
- Quantidade de ferramentas utilizadas.
- Status.
- Falhas de validação.
- Resultado da avaliação.

Métricas indisponíveis deverão ser representadas
explicitamente como ausentes, sem valores inventados.

### 24.8. Avaliação de respostas

- Verificar aderência às evidências.
- Verificar correção factual.
- Verificar conformidade com o formato esperado.
- Verificar respeito às permissões.
- Registrar falhas e respostas inadequadas.
- Permitir comparação entre modelos.

### 24.9. Privacidade

- Não armazenar credenciais em mensagens.
- Não registrar segredos em parâmetros de ferramentas.
- Minimizar a persistência de informações pessoais.
- Aplicar políticas de retenção.
- Impedir exposição de dados entre tenants.
- Não utilizar dados privados reais nas demonstrações.

## 25. Persistência de automações

### 25.1. Definição de workflows

Cada workflow deverá registrar:

- Identificador.
- Tenant, quando aplicável.
- Nome.
- Descrição.
- Versão.
- Tipo de gatilho.
- Status.
- Referência à configuração.
- Data de criação.
- Data de atualização.

### 25.2. Execuções

Registrar:

- Workflow e versão.
- Evento de origem.
- Tenant.
- Identificador de correlação.
- Horário de início.
- Horário de conclusão.
- Status.
- Resultado autorizado.
- Informações de erro.

### 25.3. Tentativas

- Registrar número da tentativa.
- Registrar horários.
- Registrar status.
- Registrar motivo de falha.
- Registrar próxima tentativa.
- Impedir repetições ilimitadas.

### 25.4. Idempotência

- Associar execuções ao evento de origem.
- Impedir efeitos duplicados.
- Permitir reprocessamento controlado.
- Registrar resultados anteriores.
- Preservar a rastreabilidade entre eventos e execuções.

### 25.5. Notificações

Tipos previstos:

- Estoque baixo.
- Vencimento próximo.
- Risco de atraso.
- Divergência de inventário.
- Ocorrência de qualidade.
- Aumento atípico de demanda.
- Falha de integração.
- Relatório operacional.
- Solicitação de aprovação.

### 25.6. Entrega de notificações

- Identificar destinatário autorizado.
- Registrar canal.
- Registrar status.
- Registrar tentativas.
- Registrar data de envio.
- Impedir duplicações indevidas.
- Preservar referências à ocorrência de origem.

Os canais externos serão simulados ou executados localmente,
sem dependência de serviços pagos.

## 26. Estratégia de índices e desempenho

### 26.1. Índices operacionais

Priorizar consultas relacionadas a:

- Pedidos por tenant, status e data.
- Estoque por tenant, SKU e localização.
- Lotes por SKU, validade e status.
- Reservas por pedido e status.
- Expedições por pedido e status.
- Rastreamento por expedição e data.
- Eventos externos por integração e identificador.
- Eventos Outbox por status e próxima tentativa.
- Auditoria por tenant e data.

### 26.2. Índices analíticos

Priorizar consultas relacionadas a:

- Tenant e período.
- Produto e período.
- Armazém e período.
- Marca e período.
- Transportadora e período.
- Canal de vendas e período.
- Modelo preditivo e momento de referência.

### 26.3. Índices parciais

Avaliar índices específicos para:

- Reservas ativas.
- Eventos Outbox pendentes.
- Alertas não resolvidos.
- Pedidos em processamento.
- Aprovações pendentes.
- Registros ativos sujeitos à exclusão lógica.

### 26.4. Avaliação de desempenho

- Utilizar EXPLAIN ANALYZE em consultas representativas.
- Avaliar volume de registros processados.
- Avaliar utilização de índices.
- Identificar consultas com alto custo.
- Evitar índices redundantes.
- Registrar resultados de otimização.

### 26.5. Particionamento

O particionamento poderá ser avaliado para tabelas históricas
de grande volume, especialmente:

- Movimentações de estoque.
- Eventos de rastreamento.
- Auditoria.
- Dados brutos.
- Eventos de integração.
- Métricas e previsões.

A adoção dependerá de evidências de volume e desempenho,
não sendo aplicada prematuramente.

## 27. Retenção, recuperação e privacidade

### 27.1. Retenção

- Definir períodos de retenção por categoria de dados.
- Preservar registros necessários à rastreabilidade.
- Evitar armazenamento indefinido sem justificativa.
- Registrar operações de limpeza.
- Não excluir registros históricos de forma indiscriminada.

### 27.2. Exclusão lógica

Aplicar exclusão lógica quando necessária para preservar
relacionamentos e histórico operacional.

As consultas deverão considerar explicitamente o estado
de exclusão dos registros.

### 27.3. Proteção de dados pessoais

- Coletar somente informações necessárias.
- Restringir acesso por finalidade.
- Mascarar informações sensíveis em logs.
- Utilizar dados sintéticos no portfólio.
- Permitir anonimização quando apropriado.
- Documentar limitações e políticas de retenção.

### 27.4. Backup

- Utilizar mecanismos nativos do PostgreSQL.
- Preservar a estrutura e os dados necessários.
- Proteger os arquivos de backup.
- Não versionar backups contendo dados sensíveis.
- Documentar procedimentos de geração e restauração.

### 27.5. Recuperação

- Validar restauração em ambiente separado.
- Verificar integridade dos registros restaurados.
- Verificar relacionamentos e restrições.
- Verificar funcionamento das políticas de segurança.
- Registrar resultados dos testes de recuperação.

A implementação de backup e recuperação será validada
localmente, sem contratação de infraestrutura externa.

## 28. Estratégia de implementação física

### 28.1. Prisma

O Prisma será utilizado para:

- Definição dos modelos transacionais.
- Mapeamento entre entidades e tabelas.
- Relacionamentos.
- Tipagem das operações de persistência.
- Geração do cliente de acesso ao banco.
- Gerenciamento das migrações sob sua responsabilidade.

### 28.2. SQL nativo

O SQL nativo será utilizado quando necessário para:

- Criação de schemas.
- Configuração de papéis técnicos.
- Concessão de privilégios.
- Políticas Row-Level Security.
- Restrições CHECK.
- Índices especializados.
- Funções e triggers.
- Controle de concorrência.
- Processamento Outbox.
- Estruturas analíticas.
- Consultas de validação.

### 28.3. Responsabilidade sobre estruturas

Cada tabela ou estrutura deverá possuir uma estratégia
explícita de gerenciamento de migrações.

Estruturas gerenciadas pelo Prisma e estruturas gerenciadas
por SQL nativo não deverão possuir definições concorrentes
ou incompatíveis.

### 28.4. Organização das migrações

- Manter arquivos de migração versionados.
- Aplicar migrações em ordem determinística.
- Não alterar migrações já publicadas e aplicadas.
- Revisar comandos SQL antes da execução.
- Registrar mudanças incompatíveis.
- Documentar estratégias de recuperação.
- Evitar alterações destrutivas sem autorização.

### 28.5. Evolução do schema

- Priorizar alterações compatíveis.
- Avaliar dependências antes de remover colunas.
- Realizar preenchimento de dados quando necessário.
- Validar restrições antes de torná-las obrigatórias.
- Atualizar modelos, testes e documentação.
- Preservar a integridade dos dados existentes.

### 28.6. Ambientes

Ambientes previstos:

- Desenvolvimento local.
- Testes automatizados.
- Integração contínua.
- Demonstração local.

A configuração de infraestrutura futura poderá contemplar
ambientes em nuvem, sem provisionamento pago durante
a construção do portfólio.

### 28.7. Dados iniciais

Os dados iniciais poderão incluir:

- Papéis de acesso.
- Permissões.
- Configurações básicas.
- Categorias de produtos.
- Modalidades de transporte.
- Definições de indicadores.
- Configurações operacionais de demonstração.

Os dados sintéticos de maior volume serão gerados
na fase específica de geração de dados.

## 29. Ordem de implementação dos domínios

A implementação deverá respeitar a dependência entre entidades.

### 29.1. Fundação

- Schemas PostgreSQL.
- Configuração do Prisma.
- Tipos de dados compartilhados.
- Identificadores.
- Papéis técnicos.
- Estruturas básicas de segurança.

### 29.2. Identidade e segurança

- Tenants.
- Usuários.
- Vínculos.
- Papéis.
- Permissões.
- Auditoria.

### 29.3. Catálogo e armazenagem

- Marcas.
- Categorias.
- Produtos.
- SKUs.
- Lotes.
- Documentos simulados.
- Armazéns.
- Zonas.
- Localizações.

### 29.4. Estoque

- Saldos.
- Movimentações.
- Recebimentos.
- Reservas.
- Inventários.
- Ajustes.

### 29.5. Operações comerciais

- Clientes.
- Endereços.
- Canais de vendas.
- Pedidos.
- Itens.
- Históricos.
- Separação.
- Embalagem.

### 29.6. Personalização

- Kits.
- Componentes.
- Materiais.
- Regras de embalagem.
- Brindes.
- Registros de consumo.

### 29.7. Qualidade e transporte

- Inspeções.
- Ocorrências.
- Devoluções.
- Reclamações.
- Transportadoras.
- Cotações.
- Expedições.
- Rastreamento.
- Acordos de nível de serviço.

### 29.8. Integrações

- Configurações.
- Webhooks.
- Idempotência.
- Outbox.
- Tentativas de processamento.

### 29.9. Estruturas analíticas

- Schema raw.
- Schema trusted.
- Schema refined.
- Dimensões.
- Tabelas fato.
- Indicadores.
- Qualidade e linhagem dos dados.

### 29.10. Inteligência e automação

- Registro de modelos.
- Previsões.
- Avaliações.
- Conversas de IA.
- Mensagens.
- Ferramentas.
- Evidências.
- Aprovações.
- Workflows.
- Execuções.
- Notificações.

### 29.11. Consolidação

- Restrições complementares.
- Índices.
- Políticas RLS.
- Privilégios.
- Migrações.
- Testes de integração.
- Validação de segurança.
- Documentação física.

As proteções fundamentais deverão ser aplicadas
progressivamente durante a criação dos domínios,
não somente ao final da implementação.

## 30. Estratégia de testes do banco de dados

### 30.1. Testes estruturais

- Verificar existência dos schemas.
- Verificar existência das tabelas previstas.
- Verificar tipos de dados.
- Verificar chaves primárias.
- Verificar chaves estrangeiras.
- Verificar restrições de unicidade.
- Verificar restrições CHECK.
- Verificar índices necessários.

### 30.2. Testes de integridade

- Rejeitar estoque negativo.
- Rejeitar reservas acima da disponibilidade.
- Rejeitar relacionamentos inválidos.
- Rejeitar registros obrigatórios incompletos.
- Rejeitar pedidos externos duplicados.
- Rejeitar quantidades inválidas.
- Preservar registros históricos.

### 30.3. Testes de concorrência

- Executar reservas simultâneas.
- Executar atualizações concorrentes.
- Verificar consistência dos saldos.
- Verificar tratamento de conflitos.
- Verificar ausência de consumo duplicado.
- Verificar processamento concorrente de eventos.

### 30.4. Testes de segurança

- Criar pelo menos dois tenants de teste.
- Utilizar papéis técnicos sem privilégios administrativos.
- Verificar isolamento de leitura.
- Verificar isolamento de escrita.
- Verificar isolamento de exclusão.
- Verificar integridade de relacionamentos.
- Verificar comportamento sem contexto.
- Verificar reutilização de conexões.
- Verificar isolamento nas camadas analíticas.

### 30.5. Testes de idempotência

- Repetir recebimento de webhooks.
- Repetir solicitações equivalentes.
- Reutilizar chaves com conteúdo incompatível.
- Simular processamento concorrente.
- Verificar ausência de pedidos duplicados.
- Verificar ausência de movimentações duplicadas.

### 30.6. Testes do Outbox

- Verificar criação atômica de eventos.
- Simular falha transacional.
- Verificar ausência de eventos órfãos.
- Simular falha de publicação.
- Verificar recuperação de eventos abandonados.
- Verificar tentativas de reprocessamento.
- Verificar comportamento de consumidores idempotentes.

### 30.7. Testes analíticos

- Verificar granularidade.
- Verificar unicidade.
- Verificar integridade dimensional.
- Verificar reconciliação.
- Verificar processamento incremental.
- Verificar reprocessamento.
- Verificar isolamento entre tenants.

### 30.8. Testes de migração

- Aplicar migrações em banco vazio.
- Aplicar migrações em ordem.
- Verificar estado final esperado.
- Verificar consistência entre modelos e banco.
- Verificar ausência de alterações inesperadas.
- Validar procedimentos de recuperação.

Os testes destrutivos deverão utilizar exclusivamente
um banco de dados dedicado a testes.

## 31. Rastreabilidade dos requisitos

| Requisito | Domínio principal                    |
| --------- | ------------------------------------ |
| RF-01     | Identidade, segurança e multitenancy |
| RF-02     | Armazenagem e estoque                |
| RF-03     | Lotes, validade e FEFO               |
| RF-04     | Clientes, pedidos e reservas         |
| RF-05     | Integrações, webhooks e Outbox       |
| RF-06     | Kits, brindes e personalização       |
| RF-07     | Controle de qualidade e devoluções   |
| RF-08     | Transporte, expedição e rastreamento |
| RF-09     | Estruturas analíticas e indicadores  |
| RF-10     | Modelos preditivos e previsões       |
| RF-11     | Inteligência artificial e aprovações |
| RF-12     | Automação e notificações             |

Os requisitos não funcionais serão atendidos por mecanismos
transversais de segurança, integridade, confiabilidade,
observabilidade, testabilidade e portabilidade.

A rastreabilidade deverá ser atualizada conforme os modelos
físicos, migrações e testes forem implementados.

## 32. Critérios de conclusão da modelagem

A implementação do banco de dados será considerada concluída
quando:

- Os quatro schemas estiverem configurados.
- Os domínios previstos estiverem representados.
- Os atributos e relacionamentos estiverem documentados.
- As chaves primárias e estrangeiras estiverem definidas.
- As restrições de integridade estiverem implementadas.
- Os índices necessários estiverem configurados.
- Os papéis técnicos estiverem configurados.
- As políticas RLS estiverem implementadas.
- O isolamento entre tenants estiver validado.
- A estratégia de idempotência estiver validada.
- O Transactional Outbox estiver implementado e testado.
- As migrações forem reproduzíveis.
- Os testes de banco de dados estiverem aprovados.
- A documentação refletir a implementação efetiva.
- Nenhuma credencial estiver versionada.
- Nenhum serviço pago for necessário para execução local.

## 33. Considerações finais

Esta modelagem representa a referência arquitetural para
a implementação do banco de dados do Fulfillment Intelligence Hub.

O modelo deverá evoluir de forma controlada, preservando
os requisitos funcionais, os requisitos não funcionais
e as decisões arquiteturais do projeto.

Alterações relevantes deverão ser documentadas e associadas
a migrações, testes e commits verificáveis.

As funcionalidades descritas neste documento representam
requisitos e decisões de projeto, não funcionalidades
automaticamente implementadas ou validadas.

A confirmação de funcionamento dependerá da implementação
física, da execução dos testes e da apresentação das
respectivas evidências.

O projeto permanecerá independente, demonstrativo,
multicliente, executável localmente e baseado em dados
sintéticos, sem dependência de sistemas privados
ou contratação de serviços pagos.
