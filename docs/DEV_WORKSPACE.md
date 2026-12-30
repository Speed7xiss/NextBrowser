# NextBrowser Dev — editor integrado

## Visão do produto

A aba **Dev** será um workspace nativo do NextBrowser, com experiência de desenvolvimento baseada no workbench do Code-OSS/VS Code. O objetivo é oferecer editor, explorador de arquivos, múltiplas abas, busca, terminal, extensões e serviços de linguagem sem abrir outro aplicativo.

O Dev precisa coexistir com vídeo, streaming, reuniões e outras páginas abertas. O editor não deve assumir foco nem interromper áudio/vídeo das outras abas.

## Arquitetura de produção

- **Workbench:** usar componentes e serviços do Code-OSS quando possível, adaptados ao browser chrome do NextBrowser. Não basta carregar Monaco: o workbench inclui serviços de editor, comandos, configurações, extensões e integração com o extension host.
- **VS Code API:** implementar uma camada de compatibilidade versionada com a API pública `vscode`, expondo somente APIs realmente suportadas. Validar `engines.vscode` das extensões e publicar uma matriz de compatibilidade; não prometer compatibilidade universal.
- **Extension Host:** executar extensões em processo/runtime separado, sem privilégios de browser chrome, com RPC validado e limites de recursos. Extensões não podem acessar diretamente cookies, senhas ou dados privados do perfil.
- **Marketplace:** usar Open VSX ou outro registro cuja licença/termos permitam distribuição pelo NextBrowser. Não presumir que o Microsoft Visual Studio Marketplace pode ser redistribuído por um navegador de terceiros; revisar os termos antes de habilitar.
- **Editor:** empacotar localmente versões fixadas do editor e dependências. Não depender de CDN em runtime de produção.
- **Workspace:** usar APIs privilegiadas e revisadas do Gecko para acesso explícito a arquivos/pastas. Pedir permissão ao usuário; nunca permitir acesso irrestrito ao disco a conteúdo web.
- **Linguagens:** integrar LSP e depuradores por adaptadores revisados, em processos separados e com escopo de workspace.
- **Preview:** executar páginas de preview em processo/ambiente de conteúdo isolado, com sandbox e origem opaca. Não dar privilégios de browser chrome a código do usuário.
- **Terminal:** executar comandos em processo separado, com permissões do usuário, diretório de trabalho limitado e aviso claro de que comandos podem alterar o sistema. Nunca executar automaticamente.
- **Calls e mídia:** o editor é uma aba normal; reprodução e chamadas continuam nas abas do usuário. O preview precisa de controles próprios para autoplay e permissões.

## Segurança

- Nenhum código do usuário é enviado para a nuvem por padrão.
- Nenhum token, API key ou credencial pode ser embutido em exemplos ou telemetria.
- Preview e extensões não recebem acesso ao perfil, cookies, senhas ou APIs privilegiadas do navegador.
- Conteúdo HTML/JS de preview deve permanecer em sandbox; não usar `allow-same-origin` junto de scripts não confiáveis.
- Não conceder acesso a câmera/microfone por causa do editor; permissões são sempre por origem e solicitação explícita.
- Dependências, extensões e atualizações devem ser verificadas, fixadas quando apropriado e acompanhadas de avisos de licença.
- O host de extensões deve ter limites de processo, RPC, memória, CPU, tempo e acesso ao workspace.

## Protótipo no repositório

A pasta `dev/` contém um protótipo de interface que carrega Monaco por CDN para demonstração, permite editar arquivos e pré-visualizar HTML. O acesso a pastas usa File System Access API quando disponível, com fallback de seleção de arquivos. O protótipo não é a implementação nativa final, não inclui extension host, API `vscode`, marketplace, terminal funcional, LSP ou debugger e não representa isolamento de processo Gecko.

## Próximos gates

1. Fixar uma revisão específica do Code-OSS e revisar dependências, licenças e requisitos de build.
2. Criar prova de conceito do workbench e extension host fora do processo privilegiado do Gecko.
3. Implementar e testar uma superfície inicial da API `vscode`, com matriz pública de compatibilidade.
4. Integrar workspace nativo com permissões explícitas e salvamento seguro.
5. Empacotar editor/workbench localmente, sem CDN em release.
6. Implementar preview isolado e testes de escape de sandbox.
7. Integrar registry de extensões somente após revisão de termos, assinatura/verificação e política de atualização.
8. Só então ampliar terminal, LSP e debugger com limites de segurança.
