# Roadmap

Os estados são conservadores. Um item só passa para implementado após código integrado ao Gecko, build e validação reproduzível. Um protótipo visual ou uma arquitetura documentada não equivale a uma funcionalidade nativa.

## Fase 0 — Fundação
- [x] Definir Firefox/Gecko como base.
- [x] Documentar arquitetura e modelo de ameaças.
- [x] Criar política de reporte de segurança.
- [x] Definir nome NextBrowser e primeira direção de identidade visual.
- [ ] Fixar a primeira revisão upstream do Firefox.
- [ ] Definir e validar plataforma desktop inicial.

## Fase 1 — Build real e rastreável
- [x] Adicionar scripts de bootstrap/build alinhados ao fluxo MozillaBuild documentado.
- [ ] Preparar checkout Gecko em ambiente Mozilla suportado.
- [ ] Compilar upstream sem alterações.
- [ ] Fixar commit upstream e toolchain.
- [ ] Automatizar build NextBrowser e registrar logs/artefatos.
- [ ] Executar testes oficiais relevantes.

## Fase 2 — Identidade integrada ao browser chrome
- [x] Criar marca vetorial e guia visual inicial.
- [x] Criar protótipo independente de layout.
- [x] Criar protótipo de experiência espacial Next Environment.
- [ ] Integrar nome, ícones, strings Fluent e tema à janela Gecko.
- [ ] Substituir a tela inicial demonstrativa por página interna real.
- [ ] Validar abas, barra de endereço, menus e acessibilidade nativos.

## Fase 3 — Experiência diferenciada
- [x] Definir Next Environment, Next Canvas, Next Discovery, Next Memory e Next Flow como conceitos de produto.
- [x] Criar demonstração interativa local de ambientes e canvas espacial.
- [ ] Definir modelo de dados versionado para ambientes, nós, fontes e relações.
- [ ] Integrar ambientes persistentes ao perfil Gecko.
- [ ] Implementar canvas nativo com acessibilidade por teclado e toque.
- [ ] Implementar captura de páginas e referências com origem e data verificáveis.
- [ ] Implementar Discovery com fontes rastreáveis; não apresentar relações inferidas como fatos.
- [ ] Implementar memória contextual local, com controles de revisão, exportação e eliminação.
- [ ] Implementar retomada de sessão e fluxo de trabalho entre ambientes.

## Fase 4 — Ferramentas e extensibilidade
- [ ] Navegação real, múltiplas abas/janelas e restauração de sessão.
- [ ] Favoritos, histórico, downloads, PDF e impressão integrados.
- [ ] Extensões WebExtensions e permissões por origem.
- [ ] Perfis, limpeza de dados e preferências.
- [ ] Busca configurável e sugestões da barra de endereço.
- [x] Criar protótipo de workspace Dev baseado em Monaco.
- [x] Definir arquitetura-alvo de compatibilidade com Code-OSS e API de extensões do VS Code.
- [ ] Integrar aba Dev nativa ao browser chrome do Gecko.
- [ ] Empacotar Monaco localmente, sem CDN em runtime de produção.
- [ ] Implementar workspace, salvamento e preview com isolamento de processo.
- [ ] Implementar terminal, LSP e debugger com permissões e limites de segurança.
- [ ] Sincronização opcional, somente após protocolo E2E revisado e implementação cliente/servidor.

## Fase 5 — Privacidade, segurança e desempenho
- [x] Documentar arquitetura privacy-first e limites dos mecanismos de busca.
- [x] Definir plano de escala para serviços opcionais de sincronização.
- [ ] Implementar controles nativos de sugestões remotas e telemetria.
- [ ] Integrar proteção de dados locais ao armazenamento real do Gecko; cobrir WAL, backups e recuperação.
- [ ] Implementar e auditar sincronização ponta a ponta, caso aprovada.
- [ ] Testes de regressão de segurança e compatibilidade.
- [ ] Benchmarks reproduzíveis de RAM, CPU e inicialização.
- [ ] Processo de atualização upstream e resposta a vulnerabilidades.

## Fase 6 — Distribuição
- [ ] Instalador e desinstalador.
- [ ] Atualizações verificadas e artefatos assinados.
- [ ] Matriz de plataformas suportadas e notas de versão.
- [ ] Testes de migração/recuperação de perfil.
- [ ] Auditoria externa antes de alegações fortes de segurança.

## Critério de release
Não publicar versão estável sem build reproduzível, atualização de segurança funcional, testes relevantes passando, instalador validado e processo de resposta a vulnerabilidades definido.
