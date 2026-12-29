# Roadmap

Os estados são conservadores. Um item só passa para implementado após código, build e validação.

## Fase 0 — Fundação
- [x] Definir Firefox/Gecko como base.
- [x] Documentar arquitetura e modelo de ameaças.
- [x] Criar política de reporte de segurança.
- [ ] Definir plataforma desktop inicial e ambiente de build.
- [ ] Fixar a primeira revisão upstream do Firefox.

## Fase 1 — Build reproduzível
- [ ] Preparar checkout da árvore Mozilla.
- [ ] Validar mozconfig no Windows e Linux.
- [ ] Automatizar build de desenvolvimento.
- [ ] Registrar versão upstream e dependências.
- [ ] Executar testes oficiais relevantes.

## Fase 2 — Identidade
- [ ] Nome, ícones e identidade visual originais.
- [ ] Página inicial e interface próprias.
- [ ] Preferências NextBrowser separadas das upstream.
- [ ] Preservar atualização e recuperação de perfil.

## Fase 3 — Privacidade verificável
- [ ] Política anti-tracking padrão documentada e testada.
- [ ] Controles claros de cookies e armazenamento por site.
- [ ] Painel de permissões por origem.
- [ ] Telemetria própria desativada por padrão e auditável.
- [ ] Testes de fingerprinting sem promessas absolutas.

## Fase 4 — Segurança e manutenção
- [ ] Acompanhar advisories e releases Firefox.
- [ ] Processo de atualização upstream documentado.
- [ ] Testes de regressão de sandbox, Fission e TLS.
- [ ] Auditoria externa antes de alegações fortes de segurança.
- [ ] Releases assinadas, hashes e notas de segurança.

## Critério de release
Não publicar versão estável sem build reproduzível, atualização de segurança funcional, testes relevantes passando e processo de resposta a vulnerabilidades definido.