# Arquitetura de privacidade e dados

## Princípio central

NextBrowser é um aplicativo cliente. Histórico, favoritos, consultas digitadas, cookies, sessões e dados de sites devem permanecer no dispositivo por padrão. O NextBrowser não deve receber cópias dessas informações em um servidor central, nem criar telemetria de navegação própria.

**Não armazenar uma pesquisa em uma database remota é mais forte do que armazená-la cifrada.** Uma base central de histórico cria risco, custo e responsabilidade desnecessários.

## O que acontece quando alguém pesquisa

1. A consulta digitada pode ser usada localmente para completar a URL e consultar favoritos/histórico.
2. Quando o usuário confirma uma pesquisa, o navegador envia a consulta ao mecanismo escolhido, usando TLS e a implementação de rede do Firefox.
3. O mecanismo de busca precisa processar o texto para devolver resultados e, portanto, pode ver a consulta. TLS protege o tráfego contra observadores intermediários; não oculta o conteúdo do serviço de destino.
4. Sugestões em tempo real podem transmitir texto antes de o usuário confirmar. Devem vir desativadas por padrão no perfil de privacidade estrita, ou ter consentimento claro e controle separado.
5. Um relay OHTTP pode separar o endereço IP do conteúdo da consulta quando o serviço de sugestões oferecer suporte real ao protocolo. Não é um proxy universal para toda navegação e não torna o mecanismo de busca incapaz de ler a consulta.

## Camadas de proteção

### Dispositivo

- Nenhum envio de histórico, consultas, URLs visitadas, cookies ou conteúdo de páginas para servidores NextBrowser por padrão.
- Desativar telemetria própria por padrão; não incluir identificadores de publicidade.
- Minimizar retenção: controles acessíveis para limpar histórico, formulário, cookies, cache, downloads e dados por site.
- Usar armazenamento seguro do sistema operacional para segredos e chaves.
- Proteger o perfil com criptografia de disco do sistema operacional quando disponível.
- Uma futura proteção criptográfica do banco Places precisa ser integrada ao armazenamento real do Gecko, cobrir WAL/journals/backups e ser testada em recuperação, migração e desempenho. Até isso existir, não afirmar que histórico e favoritos estão criptografados individualmente.

### Rede

- Usar TLS e validação de certificados mantidos pelo Firefox; nunca ignorar erros de certificado.
- Não registrar query strings, cabeçalhos de autenticação, cookies ou corpos de requisição em logs próprios.
- Não enviar consultas a provedores alternativos sem uma ação explícita do usuário.
- Permitir desativar sugestões remotas e escolher o mecanismo de busca.
- Não prometer anonimato: DNS, IP, fingerprinting, o próprio site visitado e o mecanismo de busca continuam sendo fontes potenciais de identificação.

### Sincronização opcional futura

A sincronização deve ser opt-in e usar criptografia ponta a ponta. A criptografia e autenticação acontecem no cliente antes do upload. O serviço armazena objetos cifrados opacos e não possui chaves para descriptografar histórico, favoritos ou sessões.

- Chaves de conteúdo geradas no dispositivo com CSPRNG do sistema.
- Protocolo e bibliotecas criptográficas mantidos e auditados; nenhum algoritmo próprio.
- Criptografia autenticada com metadados associados, versão de formato e proteção contra replay/rollback.
- Dispositivos autorizados recebem material de chave por um fluxo de pareamento seguro.
- Revogação de dispositivos, rotação de chaves e recuperação precisam de projeto específico.
- Se o usuário perder todas as chaves e não houver recuperação configurada, os dados sincronizados podem ser irrecuperáveis. Isso deve ser explicado antes da ativação.

## Dados que o serviço pode manter

Somente quando sincronização/conta for adicionada e habilitada:
- identificador aleatório de conta;
- credenciais de autenticação armazenadas com hash de senha apropriado, nunca senha em texto claro;
- dispositivos autorizados e suas chaves públicas;
- versão, tamanho, data de atualização e ciphertext de objetos sincronizados;
- dados mínimos de operação e segurança, com retenção limitada.

Não armazenar:
- consultas em texto claro;
- URLs visitadas em texto claro;
- histórico descriptografado;
- cookies, tokens de sessão de sites ou conteúdo de formulários;
- conteúdo de páginas;
- chaves privadas de usuário;
- tokens ou corpos de requisição em logs.

Metadados como horário, tamanho e frequência de sincronização ainda podem revelar padrões. Minimizar e documentar esses metadados; criptografia ponta a ponta não os elimina automaticamente.

## Modelo de ameaça e limites

A arquitetura busca reduzir exposição a invasores de banco, operadores de infraestrutura, observadores de rede e coleta acidental por logs. Ela não protege contra malware no dispositivo, extensões maliciosas com permissões amplas, keyloggers, comprometimento do sistema operacional, captura de tela, ou o serviço de busca que recebe a consulta para responder.

A expressão "nada vaza" não é uma garantia tecnicamente demonstrável. O objetivo verificável é minimizar os dados coletados, reduzir quem pode lê-los e testar os controles.

## Estado atual

Este documento define requisitos. A implementação de criptografia integral do perfil, serviço de sincronização E2E, OHTTP e controles nativos de sugestões ainda não foi integrada ou validada no Gecko. Consulte o roadmap antes de tratar qualquer requisito como entregue.
