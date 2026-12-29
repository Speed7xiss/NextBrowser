# NextBrowser — produto e arquitetura de implementação

## Visão de produto
NextBrowser será um navegador desktop de verdade, baseado em Firefox/Gecko, com interface própria, segurança conservadora, compatibilidade web ampla e consumo de recursos medido. Não será um site que imita a janela de um navegador nem um wrapper de WebView.

## Identidade
- Nome oficial: NextBrowser.
- Assinatura: “Navegue com clareza.”
- Marca vetorial e tokens: `ui/brand/BRAND.md` e `ui/assets/`.
- A marca é independente; não implica endosso Mozilla.

## Arquitetura-alvo
1. **Gecko/SpiderMonkey/Necko:** motor, JavaScript, rede, armazenamento e APIs web.
2. **Firefox browser chrome:** janela privilegiada do navegador, abas reais, barra de endereço, menus, permissões, downloads, histórico e favoritos.
3. **NextBrowser UI modules:** módulos pequenos, tipados quando possível, com contratos explícitos e sem executar conteúdo de sites com privilégios.
4. **Profile & data:** perfil Firefox, Places, sessão, cookies, extensões e dados do usuário usando APIs upstream.
5. **Update & release:** versão upstream fixada, atualização verificável, assinatura de artefatos e notas de segurança.

## Funcionalidades obrigatórias antes de uma versão utilizável
- Navegação real, múltiplas janelas e abas, restauração de sessão e busca configurável.
- Favoritos, histórico pesquisável, downloads com origem e destino, leitor PDF e impressão.
- Gerenciador de permissões por site, proteção contra rastreamento e controles de cookies.
- Extensões WebExtensions, sincronização opcional, perfis e limpeza de dados.
- Acessibilidade por teclado, leitores de tela, zoom e localização.
- Atualização segura, migração de perfil, crash recovery e telemetria própria opt-in.
- Testes automatizados, testes de compatibilidade e benchmarks de memória.

## Regra de implementação
A UI independente em `ui/` serve apenas para validar direção visual e fluxos. Não é a janela real do navegador. Recursos nativos devem ser integrados ao browser chrome do Gecko e usar seus serviços existentes. Não reimplementar tabbrowser, Places, downloads, PDF.js, TLS, sandbox ou extensões em uma página web.

## Fases e gates
- **Gate A — fonte e build:** clonar/fixar revisão Gecko, configurar ambiente suportado, compilar upstream sem alterações e registrar artefato.
- **Gate B — marca e chrome:** integrar nome, ícones, strings Fluent, CSS e layout da janela; validar navegação e abas nativas.
- **Gate C — produto:** conectar recursos nativos e preferências; não aceitar telas demonstrativas como implementação.
- **Gate D — segurança:** testes de sandbox/Fission/TLS, revisão de permissões e atualização upstream.
- **Gate E — release:** instalador, assinatura, atualização, matriz de sistemas suportados, testes e política de vulnerabilidades.

Nenhuma fase pode ser marcada como concluída apenas porque existe documentação ou mockup.
