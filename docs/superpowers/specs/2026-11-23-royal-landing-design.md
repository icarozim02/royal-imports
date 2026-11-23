# Royal Imports: landing page de venda + painel do dono

Data: 23/11/2026 · Status: rascunho para aprovação do Ícaro

## 1. Intenção
A Royal vende perfumes árabes e Brand Collection numa loja física em Planaltina-DF e começa a vender scooters elétricas com banco. Hoje a vitrine é o Instagram (@royal.perfumes.oficial, 1,5 mil seguidores) e um catálogo em PDF de 52 MB com o preço desenhado nas artes: cada mudança de preço exige refazer imagem.

O site resolve as duas coisas:
1. **Vender:** quem chega (link da bio, anúncio, Google "perfume árabe Planaltina") vê produto, preço e notas, e com um toque cai no WhatsApp do Deyvid (61 99166-2978) com o produto já escrito na mensagem.
2. **Ser fácil de manter:** o Deyvid troca preço, foto, esgotado e catálogo pelo celular, sozinho, em menos de 1 minuto por produto.

## 2. Objetivos, não-objetivos, anti-objetivos
**Objetivos**
- Página única, moderna, com movimento de verdade (scroll, entradas, hover), que carrega rápido no 4G.
- Todo CTA termina no WhatsApp com mensagem pré-preenchida e o clique é contado.
- Painel `/admin` usável no celular sem treinamento.
- Responsivo de 360 px a 1440 px, sem rolagem lateral.

**Não-objetivos (v1)**: carrinho, pagamento online, controle de estoque com quantidade, vários usuários, blog, multi-idioma.

**Anti-objetivos (fracasso mesmo funcionando)**
- Cara de "site feito por IA": gradiente roxo, glassmorphism, ícones genéricos, texto de marketing vazio.
- Animação que trava no celular ou atrasa o primeiro carregamento (LCP > 2,5 s no 4G).
- Preço, autonomia, garantia ou estoque inventados.
- Logo da Royal estampado em frasco ou scooter de outra marca.
- O Deyvid precisar chamar alguém para trocar um preço.

## 3. Restrições e fatos
- **Direção visual: CLARA** (decidida pelo Ícaro). Base do kit: off-white `#F8F8F6`, grafite `#1E2023`, dourado pontual `#A7834B` (marca), vermelho `#BE262E` (só na linha de scooters). Verde-escuro e o brasão da marca aparecem só no logo.
- Catálogo real (PDF, 26 páginas) tem 3 linhas de perfume:
  - **Perfumes Árabes 100 ml** (feminino/masculino): Lattafa, Armaf, French Avenue, Maison Alhambra, Al Wataniah. Preço R$ 219,90 a R$ 369,90, "até 5x sem juros". Cada um tem 3 acordes e notas de topo/coração/base.
  - **Arabic Collection 25 ml**: R$ 89,90, "até 2x sem juros".
  - **Brand Collection 25 ml**: R$ 79,90, "até 2x sem juros".
- Selos que a própria Royal usa: "Produtos 100% originais", "Compra segura e privacidade", "Envio rápido e rastreado". Só esses.
- Scooters: nenhum modelo, preço ou spec documentado ainda. Fotos de referência: citycoco com banco e pneu largo. Imagem do hero do kit é gerada por IA (provisória).
- Fotos de perfume: 16 recortes do PDF (resolução limitada) + 7 fotos limpas. As 41 artes "FOTO ROYAL PARFUMS" têm preço embutido: não servem como foto de card.
- Hospedagem gratuita: Vercel + Supabase (planos free).

## 4. Abordagens consideradas (o Ícaro deixou o "como" comigo)
| | Como o Deyvid edita | Prós | Contras |
|---|---|---|---|
| **A. Next.js + Supabase (escolhida)** | Painel próprio `/admin` no celular | Tela feita para ele (foto pela câmera, 1 toque p/ esgotado); grátis; mesma base que o Ícaro já usa (AURALEN, AuraOS) | Mais código para construir |
| B. Planilha Google como banco | Edita a planilha no app do Sheets | Quase zero código de admin | Foto vira link; fácil quebrar a planilha; parece gambiarra |
| C. CMS pronto (Sanity/Decap) | Painel do CMS | Painel genérico pronto | Mais uma conta/serviço; painel em inglês e pesado no celular |

Escolha: **A**, porque o requisito central é "o Deyvid consegue sozinho pelo celular", e só um painel feito para ele garante isso.

## 5. Desenho
### 5.1 Stack
Next.js (App Router) + Tailwind v4 + GSAP/ScrollTrigger + Lenis · Supabase (Postgres, Storage, Auth) · Vercel. Página pública gerada estática e revalidada quando o Deyvid salva (`revalidatePath`).

### 5.2 Página pública (ordem)
1. **Barra fina + header**: logo Royal Imports, links (Scooters, Perfumes, Loja), botão "Falar no WhatsApp".
2. **Hero scooter**: título curto em HTML, foto à direita com leve parallax, 2 CTAs (Ver scooters / Chamar no WhatsApp).
3. **Duas coleções**: dois blocos grandes (Mobilidade elétrica · Perfumes importados) com zoom suave no hover/scroll.
4. **Faixa de marcas** em movimento contínuo: Lattafa, Armaf, French Avenue, Maison Alhambra, Al Wataniah (texto, não logos de terceiros).
5. **Vitrine de perfumes**: abas Árabes 100 ml · Arabic Collection · Brand Collection; filtro Feminino/Masculino. Card: foto, marca, nome, 3 acordes como etiquetas, preço, parcelas, selo "Esgotado" quando marcado, botão "Quero este". Toque no card abre gaveta (bottom sheet no celular) com a pirâmide topo/coração/base.
6. **Destaque animado**: 1 perfume em destaque (escolhido no admin) com frasco fixo enquanto as notas entram no scroll.
7. **Scooters**: cards com 3 specs grandes (velocidade, autonomia, potência) quando preenchidas, selo "Precisa de CNH?" (sim/não), preço ou "Consulte".
8. **Por que a Royal**: os 3 selos do catálogo + loja física.
9. **Loja física**: endereço, horário, mapa (Google Maps embed), botão "Como chegar".
10. **Perguntas frequentes** (texto editável no admin).
11. **Rodapé** + **botão WhatsApp flutuante** em todas as telas.

Mensagem do WhatsApp: `Olá! Vi no site o *{nome}* ({linha}, {tamanho}) por {preço}. Ainda tem?`

### 5.3 Movimento
- Lenis para rolagem suave (desligada em `prefers-reduced-motion`).
- Entradas com stagger curto (≤ 400 ms, easing ease-out), parallax só no hero e no destaque.
- Celular: sem pin longo, sem efeito que dependa de hover.
- Critério: nenhuma animação atrasa o conteúdo; LCP é a foto do hero, pré-carregada.

### 5.4 Painel `/admin` (celular primeiro)
- Login por e-mail e senha (só a conta do Deyvid; cadastro público desligado).
- Tela inicial: lista com busca e abas por linha; cada item mostra foto, nome, preço e chave Ativo/Esgotado.
- Editar produto: nome, marca, linha, gênero, tamanho, preço, preço antigo (opcional, mostra riscado), parcelas, acordes, notas, specs de scooter, foto (câmera ou galeria; o navegador comprime antes de subir), destaque, visível.
- Reordenar com setas ↑↓.
- Configurações: número do WhatsApp, endereço, horário, texto do hero, FAQ, faixa de aviso (ex.: "Black Friday").
- Ao salvar: confirmação visível "Salvo, já está no site".

### 5.5 Dados (Supabase)
- `products`: id, line (`arabe_100`, `arabic_25`, `brand_25`, `scooter`, `kit`), name, brand, gender, size_ml, price_cents, old_price_cents, installments, accords[], notes_top[], notes_heart[], notes_base[], specs (jsonb: speed_kmh, range_km, power_w, needs_cnh), image_path, status (`ativo`/`esgotado`/`oculto`), featured, sort, updated_at.
- `settings` (1 linha): whatsapp, address, hours, hero_title, hero_text, notice, faq (jsonb).
- RLS: leitura pública só de `status <> 'oculto'`; escrita só para o usuário admin.
- Storage: bucket público `products/` (fotos em WebP).

### 5.6 Medição
Evento de clique no WhatsApp por produto (Vercel Analytics custom event). Meta Pixel só se o Deyvid for anunciar.

## 6. Divisão de trabalho
- **Claude:** design (impeccable init/document), página pública, animações, painel, revisão final.
- **Codex:** tarefas repetitivas e isoladas: extrair e tratar imagens do PDF (recorte, WebP), montar o seed do catálogo (26 páginas → JSON), segunda revisão de código.
- **Ícaro/Deyvid:** fotos e dados reais das scooters, endereço/horário, domínio.

## 7. Decisões minhas (o Ícaro pode trocar)
- **Brand Collection sem nome de grife no site** (DECIDIDO pelo Ícaro em 23/11). O PDF chama os itens de "Miss Dior", "Invictus" etc.; publicar isso num site indexado é risco de marca registrada. No site eles aparecem com código e família olfativa (ex.: "Brand Nº 005 · Amadeirado especiado"); a referência é dita no WhatsApp.
- Nome no site: **Royal Imports**, com "Royal Perfumes" como nome da linha de perfumes.
- Tipografia: ponto de partida do kit (serifada elegante nos títulos + sem serifa limpa no texto); a escolha final sai do `/impeccable init`.
- Hero e scooters usam imagem provisória marcada como tal até chegarem fotos reais.
- **Seed do catálogo:** o texto do PDF já é extraível (nome, marca, tamanho, preço, acordes, notas por página); cada página também traz as fotos embutidas. O seed sai do PDF e do que for ilegível o Deyvid completa no admin. Nada é inventado: campo sem dado fica vazio e não aparece.
- **Produto sem foto limpa:** card tipográfico elegante (nome grande + família, fundo neutro), nunca a arte com preço. O Deyvid troca pela câmera quando quiser.
- **Parcelas:** valor padrão por linha em `settings` (Árabes 5x, 25 ml 2x), com campo opcional por produto que sobrescreve.
- **Conta do Deyvid:** o Ícaro cria o usuário no Supabase (cadastro público desligado). Recuperação de senha pelo e-mail padrão do Supabase (limite baixo basta para 1 usuário); se falhar, o Ícaro redefine.
- **Sem scooter cadastrada:** o hero vira perfume automaticamente e a seção Scooters mostra "Chegando em breve, fale com a gente" com CTA do WhatsApp. Com ≥1 scooter ativa, volta o hero de scooter.

## 8. Fica para o construtor
Biblioteca de componentes, nomes de arquivos, estrutura de pastas, detalhes de easing, compressão de imagem, testes.

## 9. Pendências (do Ícaro/Deyvid)
1. Modelos de scooter: nomes, preços, specs, CNH, fotos reais.
2. Domínio.
3. Endereço e horário da loja.
