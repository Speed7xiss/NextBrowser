# Política de segurança do NextBrowser

## Escopo
Esta política cobre o código, as configurações e os artefatos mantidos especificamente pelo NextBrowser. Vulnerabilidades no Firefox/Gecko também devem ser reportadas pelos canais oficiais da Mozilla.

## Reporte responsável
Não publique detalhes exploráveis, provas de conceito ofensivas ou dados de usuários em issues públicas. Entre em contato privadamente com os mantenedores e inclua, quando possível:
- versão/commit afetado e sistema operacional;
- impacto observado em termos gerais;
- passos mínimos e não destrutivos para reproduzir;
- logs sem dados pessoais, tokens ou cookies.

A equipe deverá confirmar o recebimento, avaliar impacto, preparar correção e coordenar divulgação responsável. Não prometa prazos antes da triagem.

## Requisitos para releases
- compilar a partir de fontes identificadas por commit;
- registrar a revisão upstream do Firefox usada;
- executar testes automatizados e regressões;
- verificar dependências e licenças;
- publicar hashes e notas de versão;
- não declarar uma versão segura apenas porque compila.

NextBrowser não garante anonimato, invulnerabilidade ou proteção contra todo tipo de ataque.