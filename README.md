# NextBrowser

**Navegador open source brasileiro, com foco em segurança, privacidade e baixo consumo de recursos.**

Comunidade: https://discord.gg/72AqQheQA

NextBrowser é uma distribuição independente baseada no Mozilla Firefox/Gecko. A proposta é preservar a compatibilidade da web e a infraestrutura madura do Firefox, com identidade, políticas de privacidade, configurações seguras e verificações próprias.

> **Status: bootstrap de desenvolvimento.** O repositório inclui automação inicial de build Gecko no Windows, documentação de privacidade/segurança e uma interface visual protótipo. Ainda não contém o código-fonte completo do Firefox, um instalador NextBrowser ou um binário final. A interface web ainda precisa ser integrada ao browser chrome do Gecko. Os requisitos de criptografia e escala documentados não são funcionalidades já implementadas.

## Identidade visual

Nome oficial NextBrowser, assinatura “Navegue com clareza” e marca vetorial original. Consulte [guia de marca](ui/brand/BRAND.md) e os arquivos SVG em ui/assets/.

## Interface

Abra ui/index.html no navegador para testar o protótipo. Inclui tela inicial limpa, animação de boas-vindas de primeira execução, painel de configurações, níveis de animação e perfis de otimização. Consulte ui/README.md para os limites da demonstração: preferências do protótipo ainda não controlam os subsistemas nativos do Gecko.

## Princípios

- Segurança por padrão e privilégio mínimo.
- Preservar isolamento de sites, processos e sandbox do upstream.
- Reduzir trabalho em segundo plano e permitir descarregamento de abas sob pressão de memória.
- Proteção contra rastreamento e permissões explícitas por site.
- HTTPS-first e tratamento correto de erros de certificado.
- Nenhuma telemetria própria do NextBrowser por padrão.
- Histórico, consultas e dados pessoais permanecem locais por padrão.
- Sincronização, se implementada, será opcional e exigirá criptografia ponta a ponta.
- Atualizações de segurança do Firefox acompanhadas e integradas rapidamente.

## Base tecnológica

- **Gecko:** renderização e plataforma web.
- **SpiderMonkey:** JavaScript e WebAssembly.
- **Necko:** infraestrutura de rede.
- **Firefox Fission e sandbox:** isolamento e defesa em profundidade, preservados conforme o upstream.

## Build no Windows

Requisitos: Windows 10+ x64, MozillaBuild, Visual Studio 2022 com ferramentas C++ e Windows SDK, Git/Python e espaço livre adequado. Use o shell do MozillaBuild, não PowerShell comum.

```bash
./scripts/bootstrap-firefox.sh
./scripts/build-firefox.sh
```

O bootstrap usa o fluxo oficial da Mozilla. Consulte docs/BUILDING.md. A primeira compilação exige bastante espaço em disco, memória e tempo. Um build upstream bem-sucedido ainda não significa que a interface e a identidade NextBrowser estejam integradas.

## Desempenho

Consulte docs/PERFORMANCE.md. O projeto mantém Fission e sandbox ativos; não reduziremos segurança apenas para baixar o uso de RAM. Consumo real precisa ser medido com conjuntos de páginas e extensões reproduzíveis.

## Privacidade, criptografia e escala

- [Arquitetura de privacidade e dados](docs/PRIVACY_ARCHITECTURE.md)
- [Criptografia e armazenamento seguro](docs/CRYPTOGRAPHY.md)
- [Plano de escalabilidade para um milhão de contas](docs/SCALE_PLAN.md)

O navegador não precisa de uma base central para pesquisar na web. O mecanismo de busca escolhido recebe a consulta para processá-la; TLS protege o transporte, mas não oculta o conteúdo do serviço de destino. O plano de escala trata apenas de serviços opcionais futuros, como contas e sincronização E2E. A meta de um milhão ainda não foi validada por testes de carga.

## Produto e arquitetura

- [Especificação do produto](docs/PRODUCT_SPEC.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Modelo de segurança](docs/SECURITY_MODEL.md)
- [Roadmap](docs/ROADMAP.md)
- [Compatibilidade](docs/FEATURE_MATRIX.md)
- [Projetos upstream](docs/UPSTREAM_COMPONENTS.md)
- [Políticas padrão propostas](security/policies/DEFAULTS.md)

Documentação oficial do Firefox: https://firefox-source-docs.mozilla.org/

## Licenças e marcas

O código do Firefox é majoritariamente distribuído sob MPL 2.0, mas contém componentes com outras licenças. Cada componente incorporado deve manter seus avisos e cumprir sua licença específica. NextBrowser é independente e não é endossado pela Mozilla.

Consulte SECURITY.md antes de reportar vulnerabilidades.
