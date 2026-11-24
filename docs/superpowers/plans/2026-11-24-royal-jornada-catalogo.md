# Royal Imports: jornada e categorias

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans para executar na sessão atual.

**Goal:** Tornar clara a diferença entre escolher uma categoria, abrir um perfume e chamar a Royal no WhatsApp.

**Architecture:** Uma seção de catálogo com três controles de categoria e os respectivos produtos logo abaixo. Metadados de categoria compartilhados entre vitrine, rótulos de pedido e painel; IDs e dados comerciais preservados. Marcas de fabricantes aparecem nos produtos, sem uma faixa separada interrompendo a escolha.

**Tech Stack:** Next16, React19, Tailwind4/PostCSS, TypeScript e Playwright.

**Spec:** Pedido do Ícaro de24/11 sobre ordem da página, categoria confundida com produto e pouca presença da Royal. Mantêm-se paleta clara, frasco fiel, WhatsApp como compra e ausência de dados inventados.

## Referências e decisão

- [Atlântico Stor](https://atlanticostor.com.br/): catálogo dividido por títulos de categoria e ligação Ver todos, com produtos dentro do contexto de cada grupo. Aplicação: hierarquia clara entre grupo e item.
- [MotoChefe](https://motochefebrasil.com.br/): descoberta de tipos de veículos em jornada de mobilidade. Aplicação: scooters em bloco próprio, depois de concluir a apresentação da perfumaria e da loja.
- King of Parfums: material e capturas da consulta anterior em retorno/king-of-parfums. A URL com mpage8 não estava acessível ao leitor web nesta consulta; não usar isso como evidência de remoção da página. Mantém-se a referência de catálogo/filtros e fotografia limpa.

Escolha para Royal: controles com nome, formato e quantidade, sem foto/preço de um SKU representando uma categoria. A vitrine continua visual, com fotografias nos produtos. Royal fica identificada no cabeçalho, na loja e no rodapé. Os destaques escolhidos no painel permanecem no hero.

## Sequência

Cabeçalho Royal e navegação → hero/destaques → categorias e catálogo → ajuda no WhatsApp → confiança/loja/FAQ → scooters → rodapé.

## Implementação

- [x] Centralizar nomes/descrições das três categorias, mantendo enum e IDs do banco.
- [x] Substituir o tríptico de fotos por controles de categoria dentro do catálogo; roving focus, setas e estado ativo.
- [x] Exibir nome/contexto da categoria escolhida antes dos produtos, junto dos filtros. Busca global deve indicar todas as categorias.
- [x] Ao trocar categoria, limpar busca/filtros para mostrar a coleção completa; preservar navegação do detalhe e links antigos.
- [x] Retirar a faixa de fabricantes, o trilho de produtos antes das categorias e o destaque de notas repetido. Fotos/notas continuam na gaveta do produto; destaques do painel no hero.
- [x] Adicionar ajuda contextual no fim do catálogo e manter WhatsApp sempre acessível no cabeçalho, sem um botão flutuante cobrindo produtos.
- [x] Reforçar a assinatura no cabeçalho e na loja; navegação mobile visível. Scooters fica por último na navegação e na página.
- [x] Ajustar os rótulos da categoria no painel com a mesma fonte de dados; sem migração ou alteração de preço/volume/marca.
- [x] Atualizar testes para verificar categoria sem abrir produto, filtros, teclado, sequência e compra contextual. Rodar unitários/e2e/seed/build/lint e capturar mobile/desktop.
- [ ] Repetir a medição de produção depois da nova estrutura, com contexto de dados e porta registrados.

## Revisão

Uma categoria não tem preço de compra nem fotografia de um único perfume. Selecioná-la não abre gaveta. Somente o produto abre fotos/notas. Header Perfumes chega às categorias; WhatsApp do produto mantém nome e preço. Nenhum nome de grife aparece na Brand Collection. Logo não é aplicado em frasco de terceiro.

Pendências de volume/embalagem/fotografia e direitos comerciais dos relatórios anteriores continuam válidas. Esta etapa não cria Supabase nem publica o site.

Revisão independente: header/ordem/categorias/detalhe/WhatsApp verificados em cinco larguras. P3 de orientação vertical corrigido com ARIA responsivo e setas cima/baixo; teste mobile atualizado. Resultados completos no relatório de validação.

Direção visual substituída pelo retorno posterior do Ícaro: nova campanha verde e /scooters planejadas em2026-11-24-royal-marca-campanha.md. Medição final adiada para a reconstrução; relatório registra os limites.
