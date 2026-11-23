# Royal Imports — plano de reconstrução V2

Objetivo: converter o pedido do Ícaro em uma direção comercial visualmente forte, corrigir proporções e começar a base de segurança, sem substituir dados reais por uma aparência fictícia de loja pronta.

Autorização: Ícaro concedeu autonomia para pesquisar, revisar e desenvolver. As referências principais são Atlântico Stor, MotoChefe e The King of Parfums (referência de catálogo adicionada pelo Ícaro). A direção de limão/papel como protagonista foi rejeitada; seu uso pode ser secundário. A autonomia cobre mudanças locais. Criação de serviço em nuvem e publicação continuam fora desta rodada.

## Etapa 1 — pesquisa e prompt
- [x] Consultar os dois sites e benchmarks de descoberta de catálogo e apresentação de produto.
- [x] Consultar fontes primárias: LGPD, ANPD, Decreto 7.962/2013, OWASP e Supabase.
- [x] Salvar pesquisa com links, decisões e limites de evidência em docs/design/2026-11-23-pesquisa-v2.md.
- [x] Salvar prompt executável em docs/prompts/ROYAL-IMPORTS-PROMPT-MESTRE-V2.md.

## Etapa 2 — correções imediatas
- [x] Corrigir os gutters do hero, hoje calculados pelo viewport mesmo quando o contêiner está limitado, e ampliar a largura útil das seções sem sacrificar a leitura.
- [x] Preservar proporção das imagens com contain; eliminar rotação da fotografia e a moldura de cartão do hero. Não deformar frasco para preencher caixa.
- [x] Tirar matérias-primas do palco principal; ampliar a presença do produto com foto de melhor fonte, sem importar preço externo.
- [x] Implementar cabeçalhos básicos de segurança e remover X-Powered-By. Testar as respostas reais.

## Etapa 3 — composição e movimento completos
- [x] Construir abertura de campanha de produto com variantes próprias em desktop e celular, utilizando referências principais e assets conferidos.
- [x] Implementar transição horizontal controlada de destaques, com setas, teclado, toque e reduced motion, sem autoplay; preço/CTA não dependem de animação.
- [x] Fazer galeria de produto com zoom e gaveta que abre/fecha com continuidade; evitar animações de layout no scroll.
- [ ] Reconstruir banners de perfumaria/mobilidade e navegação com densidade de loja, usando somente produtos confirmados.
- [x] Atualizar DESIGN.md e Direction contract pelo resultado renderizado, não pela intenção.

## Etapa 4 — dados, privacidade e operação
- [x] Implementar modelo/migrations/testes locais do catálogo e admin conforme prompt; nenhum dado de cliente por conveniência.
- [ ] Validar identidade jurídica, endereço, contato de privacidade, entrega/troca e fornecedores reais antes de publicar políticas definitivas.
- [ ] Admin com MFA, autorização no servidor e banco, storage separado, logs sem segredos e testes negativos de acesso.
- [ ] Backups do banco E arquivos, restore ensaiado, retenção definida, runbook de incidentes e dependências monitoradas.
- [x] Aplicar CSP de scripts com nonce novo por resposta, testada no navegador; estilos inline permanecem permitidos para React/GSAP.

## Critérios
npm test, npm run test:e2e e npm run build em site/. Capturas 360, 390, 768, 1024, 1440 e 1920 px; nenhuma distorção ou overflow. Conferir arquivos originais contra as fotos editadas. Segurança comprovada por tentativas sem sessão e com usuário sem permissão, não por um selo. Lighthouse mobile ≥85, LCP ≤2,5 s, CLS ≤0,1; método e limitações registrados. Nenhuma nota substitui inspeção visual ou revisão de permissões.

## Resultado da execução local

- 18 fotos de The King of Parfums incorporadas ao preview após confronto; 43 perfumes confrontados e 12 itens25ml preservados sem foto de frasco100ml. Todos os dados comerciais comparados com HEAD e preservados.
- Busca/ordenação, links compartilháveis, trilho manual, imagem ampliável e pausa da faixa de marcas implementados. Coleções compactadas; banner de mobilidade conserva fonte conceitual, aguardando material real.
- Base SQL/testes locais de grants/RLS e MFA concluída; não significa painel, Auth/Storage remotos ou administração entregues. Processador raster testado, sem endpoint público de upload.
- Runbook e requisitos de backup/restore/privacidade documentados em docs/security/. Ainda não operados nem validados com o responsável.
- LCP padrão continua acima de2,5s na medição local: ver relatório de validação. Não considerar a meta integral de desempenho cumprida.
- SEO local/Store e estrutura de canonical/robots/sitemap implementados, condicionados a SITE_URL/SITE_INDEXABLE; sem domínio/endereço fictícios. Publicação/configuração factual e analytics de Task11 continuam pendentes.
