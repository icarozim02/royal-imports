# Página /scooters a partir da MotoChefe — estudo e plano (24/11/2026)

Fonte estudada: https://motochefebrasil.com.br (home, /modelos, /autopropelidos, /ciclomotores, /triciclos, /e-bikes, /modelos/jet, /revenda). Nada foi baixado ainda.

## O que a MotoChefe é
Montadora (Zona Franca de Manaus) com mais de 100 lojas próprias e 300 pontos de **revenda**. Existe programa oficial de revendedor ("Torne-se um revendedor oficial MotoChefe"). Se a Royal for revendedora, usar as fotos e especificações dos modelos que ela vende é a prática normal de revenda (o mesmo que fazemos com as fotos dos fabricantes de perfume).

## Linhas e modelos (dados da fábrica)
| Linha | Regra | Modelos |
|---|---|---|
| **Autopropelidos** | sem CNH e sem placa (Res. Contran 996/2023), até 32 km/h | Giga, Jet Max, X12, Bob, Jet, Joy Super, MC20 Mini, MC21 Mini, Mia, Sofia, Ret, Soma, Pitica; edições Giga Vasco e R10 |
| **Ciclomotores** | até 50 km/h, 2000–3000 W, exige habilitação e placa | X11, MC20, X15 |
| **Triciclos** | estabilidade, até 180–200 kg | Joy Tri, Big Tri, Mia Tri, X15 |
| **E-bikes** | pedal assistido ou acelerador, até 32 km/h | Grid, Style, Liberty, Space, Retrô, Family |

Exemplos de especificação: Jet: 32 km/h, 1000 W, até 70 km, bateria de lítio removível, freio a disco, alarme. Bob: 32 km/h, 1000 W, até 50 km, cesta, dois ocupantes. X11: 50 km/h, 2000–3000 W, até 50 km (70 com bateria extra), partida NFC.

## Estrutura da página deles (o que vale adaptar)
1. Topo de campanha com foto grande do modelo e chamada curta.
2. Linhas como portas de entrada: Autopropelidos / Ciclomotores / Triciclos / E-bikes, cada uma com a regra em uma frase.
3. Card de modelo: foto lateral sobre fundo neutro, **três números grandes** (velocidade, potência, autonomia), selos "sem CNH" e "sem placa", nota "imagem meramente ilustrativa", "Ver detalhes".
4. Página do modelo: frase de posicionamento, cores disponíveis, blocos "Design, ergonomia e segurança", nota legal da CNH, "Onde comprar".
5. "Razões para escolher", garantia e seguro.

## O que NÃO copiamos
- Textos deles palavra por palavra: escrevemos os nossos.
- Alegações que são da MotoChefe e não da Royal: Vasco, Palmeiras, Ronaldinho, "+300 mil vendidos", "100 lojas", "montadora nacional", "líder", "ROI comprovado", "até 90% de economia". No nosso site, isso seria a Royal se passando pela fábrica.
- Logotipo, selos e artes de promoção deles (Black do Chefe, selos de desconto).
- Modelos que a Royal não vende, e preços deles.

## Adaptação na Royal (/scooters)
1. **Topo:** foto do modelo principal que a Royal vende + "Scooters elétricas na Royal Imports, Planaltina-DF" + WhatsApp. Sem preço inventado; com preço só se o Deyvid informar.
2. **Linhas:** só as que a Royal tiver (provavelmente Autopropelidos primeiro: o argumento "sem CNH e sem placa" é o mais forte).
3. **Cards:** o componente atual já lê `speed_kmh`, `range_km`, `power_w` e `needs_cnh` do painel. Falta o visual dos três números grandes e os selos.
4. **Detalhe:** a gaveta de produto mostra fotos, cores e especificação; "Quero esta" abre o WhatsApp com o modelo.
5. **Por que comprar na Royal:** loja física em Planaltina, atendimento pelo WhatsApp e, se confirmado, revenda oficial, garantia de fábrica e assistência.
6. **Perguntas:** precisa de CNH? (autopropelido não, ciclomotor sim), autonomia real, tempo de carga, garantia, assistência técnica. Responder só o que o Deyvid confirmar.
7. A imagem conceitual de IA sai assim que entrarem as fotos reais.

## Fotos a baixar (depois do OK)
Uma foto principal por modelo que a Royal vender, a partir de `motochefebrasil.com.br/wp-content/uploads/...` (WebP de 600–2100 px, de 50 a 300 KB cada). Vão para `site/public/brand/scooters/`, com origem registrada em `manifest.json` e `ORIGEM.md`, sem retoque.

## Decisão de 24/11/2026
O Ícaro confirmou que a Royal **ainda não** é revendedora MotoChefe. Por isso nenhuma foto, nome de modelo ou especificação da MotoChefe entra no site. Vale só a estrutura (linhas, card com três números, selos, perguntas), preenchida com o que o Deyvid cadastrar no painel. As fotos só entram se a revenda for fechada.

## Acervo de referência (baixado em 24/11/2026)
27 fotos principais (uma por modelo) em `para-o-gpt/retorno/referencia-motochefe/` (fora do git; painel `_painel.jpg`, regras no LEIA-ME). Uso interno, não publicar.

O que elas ensinam para as fotos da Royal:
- **Recorte sem fundo** (PNG/WebP transparente): o site põe a scooter sobre qualquer superfície, sem caixa branca. É o mesmo problema que tivemos com os frascos de perfume.
- **Ângulo ¾ lateral, frente para a direita**, altura do guidão, scooter inteira com folga. Todas na mesma escala, então a grade fica alinhada.
- **Luz de estúdio neutra**, sem cenário, sem texto e sem preço na foto.
- **Foto de cor:** uma por cor disponível, mesmo ângulo.
- O tipo que combina com a imagem de campanha (scooter vermelha, banco largo, pneus largos) é o estilo "X12 / MC20 Mini" da MotoChefe.

## Para ter fotos reais no site
1. **Revenda oficial fechada:** usar as fotos da fábrica dos modelos vendidos.
2. **Sem revenda:** o Deyvid fotografa as scooters que tiver, no padrão acima: fundo liso claro, ¾ lateral, celular na horizontal na altura do guidão. A gente recorta o fundo, sem alterar a scooter.

**Decidido em 24/11/2026: caminho 2.** O Deyvid fotografa. Guia e mensagem pronta em `docs/guias/FOTOS-SCOOTERS-DEYVID.md`; recorte com `site/scripts/recorte-fundo.cjs`.

## Depende do Deyvid
- Fechar ou não a revenda oficial MotoChefe (ou de outra marca).
- Quais modelos ele vende ou vai vender, cores, preços e parcelamento.
- Garantia e assistência que ele oferece.
