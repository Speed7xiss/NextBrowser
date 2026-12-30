# NextBrowser

**Navegador open source brasileiro, com foco em segurança, privacidade e baixo consumo de recursos.**

Comunidade: https://discord.gg/72AqQheQA

NextBrowser é uma distribuição independente baseada no Mozilla Firefox/Gecko. A proposta é preservar a compatibilidade da web e a infraestrutura madura do Firefox, com identidade, políticas de privacidade, configurações seguras e verificações próprias.

> **Status: bootstrap de desenvolvimento.** O repositório inclui automação inicial de build Gecko no Windows, uma interface visual protótipo e configurações propostas de desempenho. Ainda não contém o código-fonte completo do Firefox, um instalador NextBrowser ou um binário final. A interface web ainda precisa ser integrada ao browser chrome do Gecko.

## Identidade visual
Nome oficial NextBrowser, assinatura “Navegue com clareza” e marca vetorial original. Consulte [guia de marca](ui/brand/BRAND.md) e os arquivos SVG em `ui/assets/`.

## Interface
Abra `ui/index.html` no navegador para testar o protótipo. Inclui tela inicial limpa, animação de boas-vindas de primeira execução, painel de configurações, níveis de animação e perfis de otimização. Consulte [ui/README.md](ui/README.md) para os limites da demonstração: preferências do protótipo ainda não controlam os subsistemas nativos do Gecko.

## Princípios
- Segurança por padrão e privilégio mínimo.
- Preservar isolamento de sites, processos e sandbox do upstream.
- Reduzir trabalho em segundo plano e permitir descarregamento de abas sob pressão de memória.
- Proteção contra rastreamento e permissões explícitas por site.
- HTTPS-first e tratamento correto de erros de certificado.
- Nenhuma telemetria própria do NextBrowser por padrão.
- Atualizações de segurança do Firefox acompanhadas e integradas rapidamente.

## Base tecnológica
- **Gecko:** renderização e plataforma web.
- **SpiderMonkey:** JavaScript e WebAssembly.
- **Necko:** infraestrutura de rede.
- **Firefox Fission e sandbox:** isolamento e defesa em profundidade, preservados conforme o upstream.

## Build no Windows
Requisitos: Git, Python 3, Visual Studio 2022 com ferramentas C++ e Windows SDK. O bootstrap oficial pode solicitar dependências adicionais.

```powershell
.\scripts\build-firefox.ps1
```

O script obtém o código-fonte Gecko em uma pasta `gecko-dev` ao lado do repositório, executa o bootstrap Mozilla e compila com `mach`. A primeira compilação exige bastante espaço em disco, memória e tempo. Consulte [docs/BUILDING.md](docs/BUILDING.md).

## Desempenho
Consulte [docs/PERFORMANCE.md](docs/PERFORMANCE.md). O projeto mantém Fission e sandbox ativos; não reduziremos segurança apenas para baixar o uso de RAM. Consumo real precisa ser medido com conjuntos de páginas e extensões reproduzíveis.

## Produto e arquitetura de implementação
- [Especificação do produto](docs/PRODUCT_SPEC.md)

## Documentação
- [Arquitetura](docs/ARCHITECTURE.md)
- [Modelo de segurança](docs/SECURITY_MODEL.md)
- [Roadmap](docs/ROADMAP.md)
- [Criptografia](docs/CRYPTOGRAPHY.md)
- [Compatibilidade](docs/FEATURE_MATRIX.md)
- [Projetos upstream](docs/UPSTREAM_COMPONENTS.md)
- [Políticas padrão propostas](security/policies/DEFAULTS.md)

Documentação oficial do Firefox: https://firefox-source-docs.mozilla.org/

## Licenças e marcas
O código do Firefox é majoritariamente distribuído sob MPL 2.0, mas contém componentes com outras licenças. Cada componente incorporado deve manter seus avisos e cumprir sua licença específica. NextBrowser é independente e não é endossado pela Mozilla.

Consulte SECURITY.md antes de reportar vulnerabilidades.
