# NextBrowser UI prototype

Interface de referência para a experiência visual do NextBrowser. O objetivo é manter uma hierarquia previsível, poucos elementos simultâneos, espaçamento consistente, controles agrupados por função e comportamento responsivo.

## Estrutura da interface
- Faixa superior com identidade, abas, navegação e campo de endereço.
- Barra lateral compacta para Início, Favoritos, Histórico, Downloads e Configurações.
- Página inicial com busca central e três atalhos, sem widgets decorativos desnecessários.
- Configurações agrupadas em Aparência, Desempenho, Privacidade e Inicialização.
- Menu compacto e tela de boas-vindas de primeira execução.

## Interações disponíveis neste protótipo
- Abrir páginas de biblioteca vazias para Favoritos, Histórico e Downloads.
- Abrir/fechar configurações, alternar preferências de movimento e perfis visuais.
- Guardar preferências e o estado de boas-vindas no armazenamento local.
- Enviar pesquisas para DuckDuckGo ou abrir endereços HTTP(S) em uma nova aba do navegador hospedeiro.

## Limites técnicos
Esta pasta continua sendo um protótipo HTML/CSS/JavaScript independente. A barra de abas, o histórico, downloads e favoritos ainda não são o sistema nativo do Firefox/Gecko; as páginas de biblioteca são estados de interface demonstrativos. A navegação abre uma aba no navegador hospedeiro, não uma aba Gecko dentro do NextBrowser. As opções de otimização não alteram processos, memória, sandbox, Fission ou cache do motor. A integração real exige portar os componentes para o browser chrome do Gecko, ligar preferências a APIs suportadas e validar cada recurso em builds do navegador.

Nenhum modo de desempenho deve desativar isolamento de sites, sandbox, validação de certificados ou outras proteções fundamentais.
