# Criptografia e armazenamento seguro

## Objetivo

Usar criptografia moderna, interoperável e revisada. "Mais criptografia" não significa automaticamente mais segurança: algoritmos próprios, camadas TLS duplicadas ou parâmetros agressivos podem criar vulnerabilidades e quebrar compatibilidade.

## Perfil criptográfico de referência

Este perfil orienta futuras implementações; não significa que a criptografia do perfil Gecko já esteja integrada.

- **Tráfego:** TLS implementado e mantido pelo Firefox/NSS, com validação de certificados e cadeia de confiança. Preferir TLS 1.3 quando suportado; manter interoperabilidade segura conforme a política upstream.
- **Dados locais cifrados:** criptografia autenticada (AEAD), com AES-256-GCM ou outra construção aprovada pelo stack criptográfico mantido. Nonces nunca podem ser reutilizados com a mesma chave.
- **Geração de chaves:** CSPRNG do sistema operacional/NSS; nunca usar timestamps, UUIDs comuns ou dados previsíveis como segredo.
- **Chaves em repouso:** usar Credential Manager/DPAPI no Windows ou o key store equivalente em cada sistema suportado. Não gravar chaves mestras em prefs, JSON, logs ou junto do ciphertext.
- **Segredo derivado de senha:** se necessário, usar Argon2id por biblioteca mantida e parâmetros calibrados em hardware suportado; não criar KDF própria. Preferir chaves aleatórias protegidas pelo sistema operacional quando isso atender ao caso de uso.
- **Metadados autenticados:** vincular versão do formato, tipo de registro e identificador de perfil como AAD para impedir troca de contexto.
- **Versionamento:** armazenar identificador de algoritmo/formato e permitir migração controlada. Rejeitar ciphertext inválido; nunca fazer fallback para texto claro silenciosamente.

A seleção final precisa ser revisada contra as APIs e bibliotecas efetivamente disponíveis na revisão Gecko adotada. Não implementar primitives criptográficas manualmente.

## Segurança de transporte

- Usar a implementação TLS mantida pelo Firefox e validação de certificados da plataforma.
- Preferir TLS 1.3 quando o servidor suportar; manter interoperabilidade segura com TLS 1.2 quando exigido pela política upstream.
- Não implementar TLS, parsing de certificados, troca de chaves ou negociação de cifras em código específico do NextBrowser.
- Nunca ignorar erros de certificado nem aceitar certificados inválidos silenciosamente.
- Manter atualizações de certificados e trust store alinhadas ao processo upstream.
- Exibir avisos claros para HTTP inseguro e falhas de certificado.

## Dados locais

- Usar criptografia de disco do sistema operacional e armazenamento seguro de credenciais quando disponíveis.
- Não afirmar que o perfil inteiro está cifrado apenas porque senhas usam proteção própria.
- O histórico e favoritos do Firefox ficam no banco Places (SQLite). Uma proteção adicional precisa cobrir o banco real, arquivos WAL/journals, backups, exportações, migrações, cache e recuperação.
- Se a implementação usar SQLCipher ou outro backend cifrado, isso exigirá integração explícita com mozStorage/Gecko, revisão de compatibilidade e testes de corrupção, recuperação e desempenho. Não substituir o SQLite do Gecko por uma dependência sem essa validação.
- Minimizar dados persistidos e fornecer controles claros para histórico, cookies, cache, dados de sites e downloads.

## Sincronização ponta a ponta futura

A sincronização opcional pode usar E2E para que o serviço armazene dados opacos. A criptografia e a autenticação precisam ocorrer no cliente antes do upload.

Requisitos mínimos:
- protocolo e bibliotecas auditados; nenhum algoritmo ou protocolo proprietário;
- chaves de conteúdo aleatórias e separadas por finalidade;
- AEAD, metadados autenticados, versão de formato e proteção contra replay/rollback;
- pareamento e revogação de dispositivos;
- rotação e recuperação de chaves com UX clara;
- exclusão, retenção e restauração documentadas;
- teste de interoperabilidade entre versões e plataformas.

O backend não deve receber chaves privadas nem dados de navegação em texto claro. Perder todas as chaves sem recuperação configurada pode tornar dados sincronizados irrecuperáveis; informar isso antes de ativar o recurso.

## Gestão de chaves

- Nunca registrar, commitar ou transmitir chaves secretas, códigos de recuperação, senhas ou tokens.
- Não criar esquemas próprios de derivação de chave.
- Manter segredos fora de crash reports e pacotes de diagnóstico.
- Planejar rotação e revogação no projeto de sincronização.

## Critérios de aceitação

Uma funcionalidade criptográfica só está completa quando protocolo e dependências estão documentados, threat-modeled, testados, revisados e validados nas plataformas suportadas. Não usar alegações como "military-grade" ou "inquebrável".
