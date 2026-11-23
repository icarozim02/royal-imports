# Royal Imports — validação V2 local

23/11/2026, branch feat/landing. Site local em http://localhost:3100. Sem projeto remoto ou publicação.

## Implementação revisável

Hero de produto39/61 no desktop, fotografia reta/contain e nome ampliado; mobile com foto, preço e compra dentro da primeira dobra. Contêiner1600px e gutter32px. Busca acessível no header encontra nome/código/marca permitida/família em todas as linhas; categoria restaura navegação por linha. Ordenação crescente/decrescente, estados vazios, esgotado e sem foto/notas preservados.

Trilho manual com setas/teclado/toque, sem autoplay. Galeria ampliável nas fontes suficientes; Asad Bourbon tem foto adicional de frasco e embalagem, com controles acima da foto. Drawer nativo com Escape/fundo/fechar, retorno de foco e Voltar/Avançar. Faixa de marcas tem pausa; sem JS/reduced motion permanece legível e estática. O ícone de navegador agora usa o brasão Royal, substituindo o padrão Next.

43 perfumes confrontados com a nova referência;18 fotos principais substituídas,1 adicional de galeria. Yara mantém fonte oficial. Não foram transferidos preços, parcelas, estoque ou política da referência. O extrator foi reexecutado:55 produtos, curadoria preservada e todos os dados comerciais iguais aos do HEAD; só19 image_path mudaram (Yara+18). As19 imagens King foram decodificadas e conferidas como WebP nas dimensões do manifesto. Arquivos servidos localmente, sem hotlink da loja externa.

## Verificação executada

| Comando/check | Resultado |
|---|---|
| npm run lint | Passou |
| npm test | 34 testes passaram, incluindo5 de PostgreSQL/grants/RLS e2 de imagens |
| npm run test:e2e | 39 testes passaram com fixture de borda |
| npm run test:e2e:seed | 8 testes passaram com catálogo real |
| npm run build | Passou, também reconstruído ao executar e2e:seed |
| impeccable detect | [] — sem achados mecânicos |
| git diff --check | Sem erros de whitespace; avisos locais de conversão LF/CRLF |
| extrator + confronto com HEAD |55 produtos; sem alteração em preço/notas/parcelas/marca/volume/status |

As capturas finais incluem360/390/768/1024/1440/1920px. scrollWidth igual ao viewport em todos. Em360 e390px com740px de altura, o CTA principal termina aproximadamente em541px; em768px termina em628px. Conferidos foto proporcional, preço e botão sem sobreposição, header e galeria. Fontes/cookies/storage iniciais: nenhum cookie, localStorage ou sessionStorage de rastreamento encontrado na navegação pública local. Isso não substitui inventário dos logs/operadores da futura hospedagem.

Arquivos: para-o-gpt/telas/v2-king/. Comparação de imagens e HTML público: para-o-gpt/retorno/king-of-parfums/. Resultados de testes gerados ficam fora do git.

## Lighthouse mobile

Lighthouse13.6.0, Chromium157 headless, build de produção local. Modelo mobile padrão412×823/DPR1,75, latência/capacidade4G configuradas pelo Lighthouse e CPU4x. Rodadas finais isoladas de outras capturas. São medições de laboratório, não dados de campo nem medição da hospedagem futura. A última troca de favicon não altera a composição medida da abertura.

| Método | Performance | Acessibilidade automática | LCP | CLS | TBT |
|---|---|---|---|---|---|
| Simulação padrão | 93 | 100 | 3.19s | 0.000 | 86ms |
| Throttling via DevTools | 96 | 100 | 2.00s | 0.000 | 146ms |

**A meta integral não está cumprida:** performance≥85 e CLS≤0,1 passaram; LCP≤2,5s falhou no modelo padrão. O resultado alternativo não substitui essa falha. Validar e otimizar a cadeia crítica também no ambiente de hospedagem, antes de declarar aprovação de desempenho.

Histórico preservado nos JSONs: primeira medição86/3,60s incluiu capturas simultâneas e não foi usada como aceite; prioridade high/eager e entrada só desktop deram92/3,41s; remover preload de todas as fontes produziu CLS0,194 e foi descartado; retirar eixo de largura reduziu fonte principal de≈90KB para≈35KB, mantendo preload e CLS0. Experimento inlineCss não trouxe ganho e foi removido. Rodadas posteriores padrão93/≈3,20s e DevTools95/≈2,07s precederam a rodada da tabela. Não escolher somente o método/rodada favorável.

## Auditoria técnica

| Dimensão | Nota0–4 | Evidência e limite |
|---|---|---|
| Acessibilidade |3 | Scanner100, foco/modal/teclado/reduced motion e estados testados. Não representa certificação WCAG ou teste de toda combinação de leitor de tela. |
| Desempenho |2 | Imagens curadas, lazy fora do LCP, fonte menor e scripts sem espera para preço. LCP padrão acima da meta. |
| Theming |3 | Paleta clara consistente, gold pontual e vermelho só mobilidade; alguns tons fotográficos são valores diretos no CSS. |
| Responsividade |3 | Seis larguras e alturas740/844 verificadas, sem overflow; não houve matriz completa de browsers/aparelhos físicos. |
| Coerência/antipadrões |4 | Detector vazio; sem carrinho/conta fictícios, depoimentos inventados ou ângulos de produto gerados. Fontes antigas ainda são provisórias e heterogêneas. |

Total15/20, com bloqueio de aceite de desempenho. Nota não substitui revisão visual ou autorização de uso dos assets.

## Segurança, SEO e limites de entrega

CSP de scripts com nonce novo por resposta e bloqueio de script injetado, sem quebrar hidratação. Estilos inline continuam permitidos para React/GSAP. Sem service_role no navegador ou coleta de CPF/cliente. SQL local separa público/privado e exige autorização+MFA para mutação. Testes PostgreSQL usam helpers Auth simulados; não comprovam Supabase Auth/Storage/Data API em produção. Processador de imagens foi testado, mas não há endpoint de upload/painel entregue.

SEO local gera Store com Planaltina/DF/BR e contato comercial reais, sem rua/horário/avaliação fictícios. SITE_URL é validado; SITE_INDEXABLE precisa ser ativado explicitamente. Preview Vercel continua noindex, robots bloqueado e sitemap sem domínio inventado. Não foi feito teste de elegibilidade completo em Google Rich Results; faltam dados reais de endereço. Analytics/contagem persistente de cliques ainda não foram implantados.

## Dependências antes de publicar

- Autorizar uso comercial das fotos externas ou substituir por material autorizado do fornecedor/Deyvid. Estúdio externo não implica licença irrestrita.
- Resolver conflitos de embalagem, marca e volume no relatório de confronto; não atualizar estoque por semelhança de nome.
- Atingir LCP padrão≤2,5s e repetir avaliação na hospedagem.
- OK específico para criar/configurar Supabase; painel, Auth/MFA real, Storage e testes de API continuam pendentes.
- Confirmar identidade jurídica, endereço/horário, domínio, canal de privacidade e condições de entrega/troca. Política jurídica definitiva não foi publicada.
- Configurar/testar backups de banco e objetos separadamente, restauração e responsáveis. Runbook documentado, ainda não operado.
- Publicação/Vercel somente com autorização específica.

Correção confirmada na inspeção final: a utility de proporção4:5 do componente comum estava sobrepondo o visor5:4 da galeria. A proporção padrão passou para o CSS do componente, permitindo a variação por seção sem deformar o arquivo. O teste mobile agora verifica visor5:4 e foto inteira acima do rodapé do painel após trocar a imagem.

## Revisão das coleções após rejeição visual

Retiradas as três imagens botânicas/papel da seção Collections. Substituídas por Asad, SpectroA020 e BrandNº329 já existentes e identificados, com contain; layout horizontal no celular e três fotografias no desktop. Título simplificado para Explore as coleções. Capturas inspecionadas em390/1440px: para-o-gpt/telas/v2-king/colecoes-produtos-*.png, sem rolagem lateral. Lint,34 unitários,40 e2e e build passaram nesta revisão. O Lighthouse da tabela anterior não foi repetido para essa troca de imagens e não deve ser apresentado como medição nova.

## Lote1 de fotografias

Estado posterior, em docs/design/2026-11-23-lote1-imagens.md: seis mestres preservados, metadados de enquadramento, acordes fora da foto, textura removida da loja e12 itens25ml aguardando foto física.37 unitários,40 e2e,8 reais, build/lint e revisão independente passaram. Capturas atuais em para-o-gpt/telas/imagens-lote1/. Lighthouse mobile padrão isolado96/100, LCP2513,14ms, CLS0, TBT138ms; meta de LCP ainda pendente. Não usar as capturas antigas de Asad/Spectro/Brand329 como estado atual das coleções.

## Lote2 de fotografias

Onze primárias e sete fotos com caixa adicionadas;30 árabes curados e13 sem substituição segura. Relatório docs/design/2026-11-23-lote2-imagens.md.41 unitários,41 e2e de borda,8 reais, build/lint passaram; revisão independente sem achados. Campos comerciais e settings preservados contra o HEAD. Extrator mantém os caminhos e o lote1 não apaga a curadoria posterior.

Capturas de produção em telas/imagens-lote2:360/390/768/1024/1440px,22 detalhes e14 caixas em390/1440, contain e ausência de overflow/sobreposição de acordes. Lighthouse13.6 padrão mobile simulado, isolado após as capturas: performance93, a11y100, LCP3046,12ms, CLS0, TBT112,44ms. LCP ainda não cumpre2500ms; nota96 do lote1 é histórica. O build de preview avisa metadataBase ausente para imagens sociais; domínio final continua pendente.
