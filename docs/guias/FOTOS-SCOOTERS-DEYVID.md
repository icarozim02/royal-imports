# Fotos das scooters — guia para o Deyvid (24/11/2026)

Decisão: as fotos das scooters do site vêm do Deyvid (a Royal não revende MotoChefe). Ele fotografa, a gente recorta só o fundo, sem mexer na scooter.

## Mensagem pronta para mandar no WhatsApp

> Deyvid, para as scooters entrarem no site com cara de loja grande, preciso de fotos de cada modelo assim:
>
> 1. **Fundo liso e claro**: parede branca ou cinza-claro, sem nada atrás (sem caixas, porta, outras motos). Se a scooter for branca, usa fundo cinza ou bege.
> 2. **Ângulo**: scooter de lado, girada um pouco para você (três quartos), **com a frente apontando para a direita** da foto.
> 3. **Altura do celular**: na altura do guidão, celular **deitado**, a uns 3 metros. Dá um passo para trás e usa um pouco de zoom em vez de chegar perto.
> 4. **Scooter inteira** na foto, com espaço sobrando em volta (não cortar roda nem retrovisor).
> 5. **Luz**: de dia, perto de uma porta ou janela aberta, sem sol batendo direto. Sem flash.
> 6. **Uma foto por cor** de cada modelo, sempre no mesmo lugar e no mesmo ângulo.
> 7. Se der, mais 3 detalhes por modelo: painel, banco e bateria/carregador.
>
> Junto, me manda por escrito de cada modelo: nome, cores, velocidade máxima, potência (W), autonomia (km), se precisa de CNH/placa, preço e parcelamento, garantia.
>
> Manda pelo WhatsApp como **documento** (não como foto), para não perder qualidade.

## Quando as fotos chegarem
1. Salvar os originais em `para-o-gpt/retorno/fotos-deyvid/` (fora do git).
2. Recortar o fundo: dentro de `site/`, `node scripts/recorte-fundo.cjs <foto> <saida.png>`. Se sobrar sombra do chão, subir o segundo número (ex.: `18 60`).
3. Conferir o recorte em tamanho real, sobre fundo escuro e claro, antes de usar.
4. A foto recortada vai para `site/public/brand/scooters/`, com origem registrada em `manifest.json` e `ORIGEM.md` ("foto própria da loja, fundo removido, scooter sem retoque").
5. Os dados escritos vão para o painel (velocidade, potência, autonomia, CNH), nunca inventados.
6. A imagem conceitual de IA sai do topo de /scooters assim que houver foto real do modelo principal.

Referência de ângulo (uso interno, não publicar): `para-o-gpt/retorno/referencia-motochefe/_painel.jpg`.
