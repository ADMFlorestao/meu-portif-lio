# Estado atual

Projetos e cases atualizados em **30/11/2026**. Build, ESLint, rotas e revisão visual desktop/mobile foram verificados para essa atualização. Os registros históricos de infraestrutura abaixo mantêm suas próprias datas.

## IMPLEMENTADO

- Stack: TypeScript/TSX, React 19, Next.js App Router, Vinext/Vite e Tailwind CSS 4; npm com `package-lock.json`.
- Rotas: `/`, `/projetos` e `/projetos/[slug]`. A rota dinâmica gera páginas para os oito projetos atualmente definidos em [`lib/projects.ts`](../lib/projects.ts): `mira`, `recebe`, `prisma`, `isa`, `caixa-banhos`, `ranking` `auditors-eye` e `atende`. O endereço legado `analise-relatorios` redireciona para `ranking`.
- Home: headline comercial, demonstrações interativas, quatro serviços e CTA de contato. A listagem de projetos fica concentrada em `/projetos`.
- Projetos: listagem pelos nomes reais, filtro por área, resumo de finalidade, área de uso e benefícios. Cada case apresenta capturas, desafio, solução, fluxo de trabalho, dados utilizados, entregas, benefícios por setor, funcionalidades e tecnologias/competências.
- Layout compartilhado: header, navegação desktop/mobile, CTA e footer. Estilos responsivos e preferência por movimento reduzido constam em [`app/globals.css`](../app/globals.css).
- Integrações efetivas da interface: links externos para WhatsApp e `mailto:`. O contato não usa formulário ou backend próprio.
- Git na verificação: branch `master`, árvore limpa, último commit `d255d29` (21/09/2026); nenhum remote configurado.

## PLANEJADO

- Ampliar os cases com resultados mensurados apenas quando houver evidência fornecida; os benefícios atuais são qualitativos, sem métricas inventadas.
- Revisão final das capturas antes de qualquer publicação, conforme [`portfolio-assets/README.md`](../portfolio-assets/README.md).

## PENDENTE DE CONFIRMAÇÃO

- Segurança visual e aprovação editorial de cada captura pública; a inspeção de arquivos não substitui revisão visual.
- Conteúdo factual e divulgável para problemas, processos e resultados dos cases; não presumir métricas, clientes ou depoimentos.
- Estado efetivo de build, preview e publicação. Há configuração Sites, mas não foi testada nesta verificação.
- Se o link “Sobre” deve apontar para o footer atual ou para uma futura seção institucional. Não há seção “Sobre” independente.
- Resultados quantitativos dos projetos, quando houver dados verificáveis para complementar os benefícios qualitativos.

O repositório contém código opcional de banco, autenticação e armazenamento vindo do starter. Isso não comprova uso desses recursos no portfólio.
