# Carregamento

Spinners, skeleton e barras de progresso.

## Spinner em anel

id: `spinner`

Anel com cauda em degradê, feito com conic-gradient e uma máscara que fura o centro.

- **Quando usar:** Carregamento de botão, de página ou de seção.
- **Atenção:** role="status" e aria-label avisam leitores de tela. Mude 7px/6px na máscara para engrossar o anel.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-spinner" role="status" aria-label="Carregando"></div>
```

```css
.fx-spinner {
  width: 56px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: conic-gradient(#0000 10%, #22d3ee);
  -webkit-mask: radial-gradient(farthest-side, #0000 calc(100% - 7px), #000 calc(100% - 6px));
  mask: radial-gradient(farthest-side, #0000 calc(100% - 7px), #000 calc(100% - 6px));
  animation: fx-girar 1s linear infinite;
}
@keyframes fx-girar {
  to { transform: rotate(1turn); }
}
```

## Três pontos pulando

id: `tres-pontos`

Três bolinhas que pulam em sequência.

- **Quando usar:** "Digitando..." em chat, carregamento curto.
- **Atenção:** O atraso de cada ponto é que cria a onda; mantenha os três com a mesma duração.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-dots3" role="status" aria-label="Carregando">
  <span></span><span></span><span></span>
</div>
```

```css
.fx-dots3 { display: flex; gap: 8px; }
.fx-dots3 span {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #facc15;
  animation: fx-dots3 .9s ease-in-out infinite;
}
.fx-dots3 span:nth-child(2) { animation-delay: .15s; }
.fx-dots3 span:nth-child(3) { animation-delay: .3s; }
@keyframes fx-dots3 {
  0%, 80%, 100% { transform: translateY(0); opacity: .4; }
  40% { transform: translateY(-12px); opacity: 1; }
}
```

## Skeleton com brilho

id: `skeleton`

Blocos cinza no formato do conteúdo que vai chegar, com um brilho passando.

- **Quando usar:** Listas, perfis e cartões carregando dados de uma API.
- **Atenção:** Faça o esqueleto com o mesmo tamanho do conteúdo real, para a página não pular quando os dados chegarem.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-skel" aria-busy="true">
  <div class="fx-skel-avatar"></div>
  <div class="fx-skel-linhas"><i></i><i></i><i></i></div>
</div>
```

```css
.fx-skel { display: flex; gap: 14px; width: 260px; }
.fx-skel-avatar,
.fx-skel i {
  background: linear-gradient(90deg, #27272a 25%, #3f3f46 50%, #27272a 75%) 0 0 / 200% 100%;
  animation: fx-skel 1.4s ease infinite;
}
.fx-skel-avatar {
  flex: none;
  width: 52px;
  height: 52px;
  border-radius: 50%;
}
.fx-skel-linhas {
  flex: 1;
  display: grid;
  align-content: center;
  gap: 8px;
}
.fx-skel i {
  display: block;
  height: 12px;
  border-radius: 6px;
}
.fx-skel i:last-child { width: 60%; }
@keyframes fx-skel {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}
```

## Pulso "ao vivo"

id: `pulso`

Um ponto com uma onda que se expande e some, como radar.

- **Quando usar:** Indicador "ao vivo", "online", notificação nova.
- **Atenção:** A onda é um ::after com a mesma cor do ponto (background: inherit).
- **Suporte:** Todos os navegadores.

```html
<span class="fx-live"><span class="fx-pulse"></span> Ao vivo</span>
```

```css
.fx-live {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #e4e4e7;
  font-weight: 600;
}
.fx-pulse {
  position: relative;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #22c55e;
}
.fx-pulse::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: inherit;
  animation: fx-pulse 1.6s ease-out infinite;
}
@keyframes fx-pulse {
  to { transform: scale(3.2); opacity: 0; }
}
```

## Barra indeterminada

id: `barra-indeterminada`

Um trecho de cor corre de um lado para o outro quando não se sabe quanto falta.

- **Quando usar:** Carregamento no topo da página, envio de formulário.
- **Atenção:** Quando souber a porcentagem, troque por uma barra real (<progress> ou largura em %).
- **Suporte:** Todos os navegadores.

```html
<div class="fx-indet" role="progressbar" aria-label="Carregando"></div>
```

```css
.fx-indet {
  position: relative;
  width: 80%;
  height: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: #27272a;
}
.fx-indet::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 40%;
  border-radius: inherit;
  background: #22d3ee;
  animation: fx-indet 1.3s ease-in-out infinite;
}
@keyframes fx-indet {
  from { transform: translateX(-100%); }
  to { transform: translateX(250%); }
}
```

## Barra listrada

id: `barra-listrada`

Barra de progresso com listras diagonais que andam.

- **Quando usar:** Upload, download, etapas em andamento.
- **Atenção:** O deslocamento de 28.28px é o período da listra a 45° (20px ÷ seno de 45°); outro valor faz a listra "pular".
- **Suporte:** Todos os navegadores.

```html
<div class="fx-stripes"><div style="width: 65%"></div></div>
```

```css
.fx-stripes {
  width: 80%;
  height: 18px;
  overflow: hidden;
  border-radius: 999px;
  background: #27272a;
}
.fx-stripes div {
  height: 100%;
  border-radius: inherit;
  background: repeating-linear-gradient(45deg, #facc15 0 10px, #eab308 10px 20px);
  animation: fx-stripes 1s linear infinite;
}
@keyframes fx-stripes {
  to { background-position: 28.28px 0; }
}
```
