# Arquitetura

## Decisão de base
NextBrowser será uma distribuição/fork de Firefox para desktop, não um wrapper sobre WebView2 e não um motor novo. O motor e a plataforma web virão da árvore oficial do Firefox.

## Componentes upstream
| Componente | Responsabilidade | Política |
|---|---|---|
| Gecko | HTML, CSS, DOM, layout e APIs web | manter atualizações upstream |
| SpiderMonkey | JavaScript e WebAssembly | manter atualizações upstream |
| Necko | rede e carregamento de recursos | preservar verificações |
| Fission | isolamento por site/processo | não desativar |
| Sandbox | limitar capacidades de processos de conteúdo | não enfraquecer |

## Camadas NextBrowser
1. Produto e identidade: nome, ícones, interface e preferências próprias, respeitando marcas upstream.
2. Políticas de privacidade: proteção contra rastreamento, armazenamento e permissões com estados documentados.
3. Integração de segurança: configurações e patches pequenos, revisáveis e testados.
4. Atualização upstream: rastrear versões, avisos e correções Mozilla; manter o delta do fork pequeno.
5. Verificação: testes de regressão, análise estática, validação de builds e revisão de dependências.

## Regras de engenharia
- Não criar uma camada privilegiada que execute conteúdo de sites.
- Não implementar criptografia própria; usar implementações mantidas pelo upstream/OS.
- Não ignorar erros de certificado nem aceitar certificados inválidos silenciosamente.
- Não adicionar telemetria própria sem documentação, minimização e consentimento.
- Cada preferência de segurança deve ter justificativa, teste e impacto de compatibilidade documentado.
- Preferir correções upstream quando aplicáveis.

## Fluxo de build
1. Obter a árvore de fontes Mozilla conforme a documentação oficial.
2. Fixar uma revisão upstream específica.
3. Aplicar bootstrap/mozconfig.
4. Aplicar patches NextBrowser revisados.
5. Compilar e executar testes oficiais e do projeto.
6. Registrar commit upstream, patches, toolchain e artefatos.

Este repositório atualmente é de configuração e patches; não contém a árvore Mozilla completa.