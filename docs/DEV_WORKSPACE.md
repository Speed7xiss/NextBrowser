# NextBrowser Dev — editor integrado

## Visão do produto

A aba **Dev** será um workspace nativo do NextBrowser, com editor baseado no Monaco Editor (mesma tecnologia de edição usada pelo VS Code), explorador de arquivos, múltiplos arquivos, abas, busca, minimap, preview HTML/CSS/JS e painel de saída.

O Dev precisa coexistir com vídeo, streaming, reuniões e outras páginas abertas. O editor não deve assumir foco nem interromper áudio/vídeo das outras abas.

## Arquitetura de produção

- **Browser chrome:** adicionar uma aba interna/página privilegiada `about:nextbrowser-dev` ao Gecko; não usar um site remoto como chrome.
- **Editor:** integrar uma versão fixada e licenciada do Monaco Editor, servida de recursos locais assinados do navegador. Não depender de CDN em runtime de produção.
- **Workspace:** usar APIs privilegiadas e revisadas do Gecko para acesso explícito a arquivos/pastas. Pedir permissão ao usuário; nunca permitir acesso irrestrito ao disco a conteúdo web.
- **Modelos:** manter documentos e estado no perfil local; aplicar autosave e recuperação com política clara. Não enviar código para servidores NextBrowser.
- **Preview:** executar páginas de preview em processo/ambiente de conteúdo isolado, com sandbox e origem opaca. Não dar privilégios de browser chrome a código do usuário.
- **Terminal:** se adicionado, executar comandos em processo separado, com permissões do usuário, diretório de trabalho limitado e aviso claro de que comandos podem alterar o sistema. Nunca executar automaticamente.
- **Calls e mídia:** o editor é uma aba normal; reprodução e chamadas continuam nas abas do usuário. O preview precisa de controles próprios para autoplay e permissões.
- **Integração futura:** WebExtensions, LSP e depurador precisam de adaptadores com limites de processo, permissões e revisão de segurança.

## Segurança

- Nenhum código do usuário é enviado para a nuvem por padrão.
- Não embutir tokens, API keys ou credenciais em exemplos/telemetria.
- Preview não pode acessar cookies, senhas, perfil ou APIs privilegiadas do navegador.
- Conteúdo HTML/JS de preview deve permanecer em sandbox; não usar `allow-same-origin` junto de scripts não confiáveis.
- Não conceder acesso a câmera/microfone por causa do editor; permissões são sempre por origem e solicitação explícita.
- Dependências do editor devem ser fixadas, verificadas e atualizadas; evitar carregamento de CDN em release.

## Protótipo no repositório

A pasta `dev/` contém um protótipo de interface que carrega Monaco por CDN para demonstração, permite editar arquivos e pré-visualizar HTML. O acesso a pastas usa File System Access API quando disponível, com fallback de seleção de arquivos. O protótipo não é a implementação nativa final, não inclui terminal funcional, não possui LSP/debugger e não representa isolamento de processo Gecko. Não abrir arquivos não confiáveis sem entender os riscos do preview.

## Próximos gates

1. Validar o build Gecko e escolher a revisão upstream.
2. Integrar uma página privilegiada Dev no browser chrome.
3. Empacotar Monaco localmente e revisar licença/dependências.
4. Implementar workspace nativo com permissões explícitas e salvamento seguro.
5. Implementar preview isolado e testes de escape de sandbox.
6. Só então habilitar terminal, LSP, debugger e extensões com limites de segurança.
