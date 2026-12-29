# Modelo de segurança

## Objetivo
Reduzir a superfície de ataque e limitar o impacto de falhas. Não existe navegador absolutamente seguro; a segurança depende também do sistema operacional, das atualizações e da resposta a vulnerabilidades.

## Ativos
- dados de navegação, histórico, favoritos e sessões;
- credenciais e dados de preenchimento;
- arquivos e recursos do dispositivo;
- câmera, microfone, localização, notificações e clipboard;
- integridade do navegador e de suas atualizações.

## Ameaças consideradas
- sites maliciosos ou comprometidos;
- anúncios e rastreadores invasivos;
- páginas de phishing;
- conteúdo web tentando escapar dos limites de processo;
- extensões excessivamente privilegiadas;
- redes hostis tentando interceptar ou adulterar tráfego.

## Controles obrigatórios
- manter Fission/site isolation e sandbox do Firefox;
- aplicar privilégio mínimo aos processos de conteúdo;
- manter validação TLS e erros de certificado estritos;
- proteção contra rastreamento com listas e atualizações verificáveis;
- permissões por origem, temporárias quando possível e revogáveis;
- isolamento de cookies e armazenamento entre sites conforme capacidades upstream;
- atualização de segurança rápida e verificável;
- política de extensões restritiva e transparente;
- testes de regressão para alterações de segurança.

## Critérios de aceitação
Um controle só poderá ser marcado como implementado quando existir alteração concreta, teste reproduzível, validação no build alvo e documentação de limitações.

## Fora de escopo
- prometer anonimato completo;
- criar protocolos criptográficos próprios;
- desativar sandbox, isolamento de sites ou verificações TLS por conveniência;
- afirmar proteção total contra malware ou phishing.