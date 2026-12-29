# NextBrowser

**Navegador open source brasileiro, com foco em segurança e privacidade.**

Comunidade: https://discord.gg/72AqQheQA

NextBrowser será uma distribuição independente baseada no código-fonte do Mozilla Firefox/Gecko. A proposta é manter a compatibilidade da web e a infraestrutura madura do Firefox, enquanto construímos identidade, políticas de privacidade, configurações seguras e verificações próprias.

> **Status: fundação do projeto.** Este repositório ainda não contém um navegador compilável nem o código-fonte completo do Firefox. Ele contém arquitetura, políticas e configuração inicial. Não anunciaremos recursos como implementados antes de existirem e passarem por testes.

## Princípios
- Segurança por padrão e privilégio mínimo.
- Preservar isolamento de sites, processos e sandbox do upstream.
- Proteção contra rastreamento ativada por padrão, com controles compreensíveis.
- Permissões explícitas, específicas por site e revogáveis.
- HTTPS-first e tratamento correto de erros de certificado.
- Nenhuma telemetria própria do NextBrowser por padrão.
- Atualizações de segurança do Firefox acompanhadas e integradas rapidamente.
- Mudanças de segurança cobertas por testes e revisão.

## Base tecnológica
- **Gecko:** renderização e plataforma web.
- **SpiderMonkey:** JavaScript e WebAssembly.
- **Necko:** infraestrutura de rede.
- **Firefox Fission e sandbox:** isolamento e defesa em profundidade, mantidos conforme o upstream.

O NextBrowser não pretende criar um motor HTML/CSS/JavaScript do zero nesta fase.

## Pesquisa e especificações
- docs/UPSTREAM_COMPONENTS.md — projetos open source de referência e estratégia de reutilização.
- docs/CRYPTOGRAPHY.md — TLS, armazenamento protegido e futuro sync E2EE.
- docs/FEATURE_MATRIX.md — compatibilidade planejada.
- docs/ARCHITECTURE.md — arquitetura e limites do projeto.
- docs/SECURITY_MODEL.md — modelo de ameaças e requisitos.
- docs/ROADMAP.md — etapas verificáveis.
- security/policies/DEFAULTS.md — proposta de configurações seguras (ainda não implementadas).
- security/policies/ — políticas propostas e seus estados.
- bootstrap/mozconfig — configuração inicial para uma árvore de fontes Mozilla.

## Começar
Leia a documentação oficial: https://firefox-source-docs.mozilla.org/

O arquivo bootstrap/mozconfig é um ponto de partida para ser usado dentro de uma árvore de fontes Mozilla; ele não transforma este repositório, sozinho, em uma árvore completa do Firefox.

## Licenças e marcas
O código do Firefox é majoritariamente distribuído sob MPL 2.0, mas contém componentes com outras licenças. Cada componente incorporado deve manter seus avisos e cumprir sua licença específica. NextBrowser é independente e não é endossado pela Mozilla.

Consulte SECURITY.md antes de reportar vulnerabilidades.