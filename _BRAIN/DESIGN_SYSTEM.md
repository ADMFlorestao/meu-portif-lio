# Identidade e apresentação

Implementação atualizada em 06/11/2026. As diretrizes aprovadas abaixo são separadas do que o código efetivamente apresenta.

## Diretrizes aprovadas

- Nome: **Murilo Lima Pagung**.
- Marca aprovada em 06/11/2026: monograma entrelaçado MLP com a frase **SISTEMAS E AUTOMAÇÕES**, fornecido pelo usuário; fundo transparente e teal claro na aplicação sobre navy.
- Posicionamento: **Desenvolvedor de Automação & Sistemas Empresariais**.
- Conceito: **“Soluções digitais para empresas reais.”**
- Objetivo: apresentar soluções empresariais reais e captar oportunidades comerciais. O portfólio não deve assumir aparência de currículo tradicional ou de estudante.
- Direção visual: minimalista, sofisticada, dark e profissional, inspirada em produtos SaaS; espaço negativo, hierarquia tipográfica forte, ciano/teal como destaque contido, microinterações discretas e responsividade.
- Priorizar serviços na Home e nomes reais na página de projetos. Não inventar resultados, métricas, clientes ou depoimentos.

## Implementado no código

- [`app/globals.css`](../app/globals.css) define fundo navy muito escuro `#050f15`, superfície `#0c202b`, texto claro `#f4f7f5`, texto secundário `#9db0b7` e ciano `#2de2e6`. Esses valores no CSS são a referência vigente.
- Tipografia de sistema: Arial/Helvetica, com títulos grandes, entrelinhas compactas e espaçamento negativo nas letras. Não há fonte externa declarada no CSS.
- Header fixo no topo com a logo MLP e sua frase, links Início/Projetos/Serviços/Sobre/Contato, CTA e menu mobile. O link “Sobre” aponta atualmente para o `id` do footer; não há seção institucional separada. O menu mobile inclui “Sobre”, fecha ao escolher um destino e aceita Escape, devolvendo o foco ao acionador.
- Home: Hero com carrossel de capturas em largura total acima da headline e da apresentação; quatro cartões de serviços; CTA final. A página `/projetos` concentra os cases com imagem e texto. O footer mostra a logo com a frase, nome, área de atuação, navegação e contatos.
- Componentes visuais: botões, cartões de serviço, linhas de projeto, tags de tecnologia, demonstrações em órbita e navegação entre cases. `SiteHeader`, `ContactCta` e `SiteFooter` são compartilhados.
- Responsividade: media queries em 1050, 900 e 600 px reorganizam grids, navegação, Hero e imagens. O carrossel não exibe barra de controles. Mantém rotação automática a cada 6,5 segundos; arraste horizontal com mouse/toque e setas do teclado navegam e pausam. Clique/toque na imagem central pausa ou retoma. Foco por teclado pausa; hover, interação em curso e aba oculta suspendem o avanço. Respeita `prefers-reduced-motion`, oculta frames inativos da árvore de acessibilidade e só anuncia alterações manuais. A galeria da Home exibe Auditor’s Eye, RECEBE, PRISMA, MIRA, RANKING e ATENDE, nesta ordem, com duas capturas por sistema e uma frase curta de finalidade acima das janelas, sem moldura, com transição suave entre projetos. A frase leva ao case; não há barra de resumo abaixo do carrossel. Usa capturas originais sem compressão adicional e enquadramento contain. Auditor’s Eye e RANKING possuem cases próprios e a Home aponta para esses endereços.
- Acessibilidade presente no código: idioma `pt-BR`, rótulos de navegação e controles, textos alternativos de imagem, menu `details` e redução de movimento. A experiência em leitor de tela, teclado e dispositivos reais não foi validada nesta verificação.

As imagens públicas não devem ser tratadas como aprovadas para publicação sem revisão visual. Consulte [`portfolio-assets/README.md`](../portfolio-assets/README.md) antes de selecionar capturas.

- Cases: todas as capturas de cada projeto ficam em uma única galeria compacta, com miniaturas, navegação manual por setas/teclado, contador e link para abrir a imagem original. Não há capturas empilhadas abaixo do conteúdo.
