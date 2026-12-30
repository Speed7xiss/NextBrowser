# Plano de escalabilidade — objetivo de 1 milhão de contas

## Escopo correto

NextBrowser é um navegador desktop: a navegação e o histórico funcionam localmente. Instalações do navegador não precisam de uma database central para funcionar. Um backend só é necessário para serviços opcionais, como contas, sincronização E2E, distribuição de configurações ou verificação de atualizações.

A meta de um milhão refere-se a **contas registradas** no serviço de sincronização, não a um milhão de usuários simultaneamente ativos. Usuários ativos mensais, conexões simultâneas, dispositivos por conta, taxa de sincronização e tamanho médio dos objetos precisam ser medidos separadamente.

## Princípios

- Sem backend obrigatório para abrir o navegador, pesquisar ou acessar sites.
- Nenhum histórico ou consulta em texto claro no backend.
- API stateless; estado durável no PostgreSQL e objetos cifrados em armazenamento de objetos.
- Serviços assíncronos para tarefas que não precisam bloquear a navegação.
- Limites por conta/dispositivo, quotas e proteção contra abuso.
- Capacidade comprovada por teste de carga, não por estimativa ou quantidade de tabelas.

## Topologia de referência

1. **Edge/API gateway:** TLS, proteção DDoS, limites por rota, validação de payload, request IDs aleatórios e remoção de query strings de logs.
2. **API stateless:** autenticação, autorização por conta/dispositivo, validação de versão de protocolo e operações de sincronização. Réplicas horizontais.
3. **PostgreSQL gerenciado:** contas, dispositivos, metadados de sincronização, versões e tombstones. Índices por account_id e updated_at; particionamento por hash de account_id quando medições justificarem.
4. **Object storage:** blobs cifrados grandes, versionados, com políticas de retenção e lifecycle. Banco mantém apenas referências e metadados mínimos.
5. **Fila:** tarefas de limpeza, notificações de dispositivo e manutenção; payloads sem consultas ou URLs em texto claro.
6. **Cache/limites:** Redis ou serviço equivalente apenas para cache efêmero, rate limiting e coordenação curta; nunca como fonte única de dados.
7. **Observabilidade:** métricas agregadas e logs estruturados sem dados de navegação, segredos, cookies ou corpos de requisição.
8. **Gestão de chaves:** KMS/HSM para segredos operacionais do serviço. Chaves E2E do usuário nunca são disponibilizadas ao backend.

## Modelo lógico inicial

- accounts: id aleatório, estado, created_at, auth metadata mínima.
- devices: id aleatório, account_id, public_key, created_at, last_seen_at, revoked_at.
- sync_objects: id aleatório, account_id, device_id, object_type, format_version, ciphertext_ref/ciphertext, ciphertext_hash, revision, updated_at.
- sync_tombstones: account_id, object_id, revision, deleted_at.
- idempotency_records: account_id, idempotency_key_hash, result_code, expires_at.

Toda consulta deve ser escopada pelo account_id autenticado; nunca confiar em account_id enviado livremente pelo cliente. Não criar tabelas de pesquisa ou histórico remoto.

## Segurança e resiliência

- Senhas: Argon2id via biblioteca mantida, parâmetros calibrados por benchmark, salt aleatório por conta; MFA/passkeys quando viável.
- Sessões: tokens curtos, rotação, revogação e armazenamento seguro no cliente.
- Sync: payload cifrado no cliente com AEAD, versionamento e proteção contra replay; servidor valida tamanho, formato externo e quota sem descriptografar.
- Banco: TLS em trânsito, criptografia de volume/backup em repouso, menor privilégio, credenciais rotacionadas e backups PITR.
- Isolamento: ambiente separado para dev/staging/prod, contas de serviço distintas e sem acesso público ao banco.
- Resiliência: multi-AZ, backups testados, restauração periódica, limites de fila e degradação controlada.
- Privacidade: retenção mínima, exclusão de conta e dispositivos, sem logs de consultas/URLs.

## Como validar a meta

Antes de anunciar suporte a 1 milhão de contas:
- definir perfil de carga: MAU/DAU, concorrência de pico, dispositivos por conta, operações por minuto e tamanho médio/p95 dos blobs;
- testar 1 milhão de contas sintéticas e uma curva realista de atividade, não apenas criar 1 milhão de linhas;
- executar testes de pico, soak test prolongado, falha de zona, failover do banco e restauração;
- medir p50/p95/p99 de latência, erros, throughput, saturação de CPU/memória/IO, lag de replicação e custo por usuário ativo;
- testar abuso: enumeração de contas, credential stuffing, replay, payloads excessivos e flood de sincronização;
- documentar SLOs e capacidade máxima observada com configuração e data do teste.

Não existe garantia de um milhão de usuários sem definir concorrência e perfil de uso. A arquitetura acima é uma direção de projeto, não evidência de capacidade já atingida.

## Estado atual

Nenhum backend de contas/sincronização está implementado neste repositório. Não há banco remoto, API de sync, migrações, infraestrutura provisionada ou teste de carga. A arquitetura só deve ser convertida em serviço quando a sincronização opcional for aprovada como escopo.
