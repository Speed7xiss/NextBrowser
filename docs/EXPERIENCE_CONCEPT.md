# NextBrowser — experiência de produto

## Tese

NextBrowser não deve competir apenas por uma barra de endereço mais bonita. Sua experiência central é um ambiente de exploração digital: o usuário organiza contexto, fontes, ideias e tarefas em espaços persistentes.

A navegação web continua sendo feita pelo Gecko. A camada de experiência acrescenta organização espacial e continuidade sem substituir padrões web nem esconder a origem das informações.

## Conceitos

### Next Environment
Ambientes isolados por atividade (por exemplo, pesquisa, desenvolvimento e aprendizado). Cada ambiente mantém seus próprios itens, referências e estado de trabalho. O usuário escolhe o que criar, exportar ou apagar.

### Next Canvas
Quadro espacial para páginas, arquivos, notas e tarefas. Itens devem poder ser organizados por mouse, teclado e toque. Relações visuais precisam ter significado explícito e não podem depender somente de cor.

### Next Discovery
Ferramenta para explorar relações entre assuntos e fontes. Toda sugestão deve distinguir claramente:
- conteúdo diretamente observado numa fonte;
- metadados verificados, como título, domínio e data;
- relação sugerida pelo sistema;
- inferência que ainda precisa de confirmação.

Cada resultado deve permitir abrir a fonte original. Não inventar citações nem resumir conteúdo inacessível.

### Next Memory
Memória contextual local, controlada pelo usuário. A arquitetura deve incluir revisão, pausa, exportação, exclusão por item e retenção configurável. Não armazenar senhas, tokens, conteúdo sensível ou dados privados sem consentimento específico. Nenhum envio remoto por padrão.

### Next Flow
Retomada de uma atividade com ambientes, itens abertos, notas e próximos passos. Deve restaurar apenas o que o usuário autorizou e não executar ações ou scripts automaticamente.

### Next Modules
Módulos opcionais com APIs versionadas e permissões explícitas. Um módulo não recebe acesso geral a histórico, cookies, senhas ou arquivos. A instalação e atualizações precisam de verificação de integridade e revisão de licença.

### Next Dev
Workspace baseado em Code-OSS e compatibilidade versionada com a API pública de extensões do VS Code, conforme docs/DEV_WORKSPACE.md e docs/VSCODE_COMPATIBILITY.md.

## Princípios de interface

- O canvas é uma superfície de trabalho, não uma decoração 3D.
- Priorizar hierarquia tipográfica, espaço e poucos controles simultâneos.
- Animações discretas, respeitando prefers-reduced-motion e configuração do usuário.
- Layout adaptável a desktop, tablet e celular.
- Acessibilidade por teclado, foco visível, contraste e nomes acessíveis.
- Não depender de hover como única forma de interação.
- Evitar dashboards de cartões genéricos, excesso de blur, neon e widgets sem função.

## Arquitetura proposta

- Gecko continua responsável por navegação, renderização, rede, isolamento e permissões web.
- A camada de ambientes é uma UI interna privilegiada com modelo de dados próprio, sem conceder privilégios a conteúdo web.
- Persistência no perfil local, com migrações versionadas e recuperação segura.
- Índices locais podem ser reconstruídos a partir de fontes guardadas; não são a fonte de verdade.
- Discovery pode usar serviços remotos somente após opt-in claro, com política de dados e fontes exibidas.
- Sincronização futura é opcional e exige criptografia ponta a ponta revisada.

## Estado atual

`experience/index.html` é uma demonstração independente de interface. Inclui ambientes de exemplo, itens arrastáveis, conexões visuais, criação de notas e salvamento no localStorage do navegador que hospeda o protótipo. Discovery apresenta relações estáticas ilustrativas; Memory descreve limites; o campo de exploração não executa busca real. Não há integração com abas Gecko, histórico, perfil, rede, base de dados ou serviços de IA. Não é um navegador funcional nem uma implementação nativa.

## Gates de implementação

1. Validar a experiência com fluxos reais de pesquisa e retomada, incluindo teclado e toque.
2. Definir esquema persistente versionado e política de retenção.
3. Integrar a UI como página interna Gecko, com permissões mínimas.
4. Conectar fontes reais com URLs e metadados verificáveis.
5. Implementar importação/exportação e exclusão de ambientes.
6. Testar isolamento, acessibilidade, migração e recuperação.
7. Só depois desenvolver recomendações semânticas e sincronização opcional.
