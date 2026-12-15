# Vitrine CSS

76 efeitos prontos para copiar, em HTML, CSS e, quando precisa, JavaScript. O código deste arquivo é o mesmo que roda na galeria interativa (`public/index.html`), gerado da mesma fonte (`efeitos.mjs`).

## Como usar

- Copie o HTML, o CSS e o JS do efeito. As classes começam com `fx-` para não colidir com as do seu projeto; renomeie à vontade.
- Os exemplos foram feitos para fundo escuro (`#141414`). Os que dependem de um fundo específico (vidro, neumorfismo, sombras em tema claro) já trazem um contêiner com ele.
- Em **React**: troque `class` por `className`, `for` por `htmlFor`, `style="--i: 0"` por `style={{ '--i': 0 }}`, leve o CSS para o arquivo de estilos e ponha o JS dentro de um `useEffect`, usando uma `ref` no lugar de `document.querySelectorAll` (e devolva uma função que remove os listeners).
- Para testar um efeito isolado, use o botão "Copiar como página HTML completa" da galeria: ele monta um arquivo `.html` pronto para abrir no navegador.

## Regras que valem para todos

1. **Anime `transform` e `opacity`.** Eles rodam na GPU sem recalcular o layout. Animar `width`, `height`, `top`, `left` ou `margin` faz a página engasgar.
2. **Nunca anime elementos com `filter: blur()` ou `backdrop-filter`.** Desfoque parado é aceitável; desfoque em movimento trava celulares. Para luz difusa que se mexe, use `radial-gradient` (veja Aurora).
3. **Respeite quem pediu menos movimento.** Cole isto no CSS global de todo projeto:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

4. **Hover não existe no celular.** Qualquer coisa essencial que aparece no `:hover` precisa aparecer também no `:focus-visible` (teclado) e no toque. Para aplicar hover só onde há mouse: `@media (hover: hover) { ... }`.
5. **Contraste vem antes do efeito.** Vidro, neumorfismo e texto em degradê costumam derrubar o contraste. Texto normal precisa de pelo menos 4.5:1 com o fundo.
6. **Confira o suporte.** Recursos novos (scroll-driven animations, `::details-content`, `backdrop-filter: url()`) não funcionam em todo navegador. Consulte caniuse.com e use `@supports` para dar uma versão simples a quem não tem suporte.
7. **Menos é mais.** Um ou dois efeitos marcantes por tela. Se tudo brilha, nada se destaca.

## Índice

- [Hover e clique](#hover-e-clique): [Elevação com sombra](#elevação-com-sombra) · [Sublinhado animado](#sublinhado-animado) · [Botão com preenchimento](#botão-com-preenchimento) · [Reflexo que atravessa](#reflexo-que-atravessa) · [Zoom na imagem com legenda](#zoom-na-imagem-com-legenda) · [Borda que acende](#borda-que-acende) · [Inclinação 3D (tilt)](#inclinação-3d-tilt) · [Holofote que segue o cursor](#holofote-que-segue-o-cursor) · [Botão magnético](#botão-magnético) · [Ondulação no clique (ripple)](#ondulação-no-clique-ripple) · [Botão que afunda](#botão-que-afunda) · [Seta que desliza](#seta-que-desliza)
- [Vidro e superfícies](#vidro-e-superfícies): [Glassmorphism](#glassmorphism) · [Liquid glass](#liquid-glass) · [Barra fixa de vidro](#barra-fixa-de-vidro) · [Vidro fosco com grão](#vidro-fosco-com-grão) · [Neumorfismo](#neumorfismo) · [Claymorphism](#claymorphism)
- [Bordas e sombras](#bordas-e-sombras): [Borda em degradê](#borda-em-degradê) · [Borda girando](#borda-girando) · [Sombra em camadas](#sombra-em-camadas) · [Neon](#neon) · [Borda tracejada animada](#borda-tracejada-animada) · [Sombra colorida](#sombra-colorida) · [Relevo sutil (luz no topo)](#relevo-sutil-luz-no-topo)
- [Texto](#texto): [Texto em degradê](#texto-em-degradê) · [Brilho passando no texto](#brilho-passando-no-texto) · [Máquina de escrever](#máquina-de-escrever) · [Glitch](#glitch) · [Texto vazado que enche](#texto-vazado-que-enche) · [Palavras que sobem](#palavras-que-sobem) · [Marca-texto animado](#marca-texto-animado) · [Letreiro neon piscando](#letreiro-neon-piscando) · [Texto embaralhado](#texto-embaralhado)
- [Fundos e formas](#fundos-e-formas): [Mesh gradient](#mesh-gradient) · [Degradê animado](#degradê-animado) · [Aurora](#aurora) · [Grade e pontos](#grade-e-pontos) · [Textura de grão](#textura-de-grão) · [Forma orgânica (blob)](#forma-orgânica-blob)
- [Rolagem e entrada](#rolagem-e-entrada): [Surge ao rolar](#surge-ao-rolar) · [Animação ligada à rolagem](#animação-ligada-à-rolagem) · [Barra de progresso da leitura](#barra-de-progresso-da-leitura) · [Entrada escalonada](#entrada-escalonada) · [Carrossel com scroll-snap](#carrossel-com-scroll-snap)
- [Carregamento](#carregamento): [Spinner em anel](#spinner-em-anel) · [Três pontos pulando](#três-pontos-pulando) · [Skeleton com brilho](#skeleton-com-brilho) · [Pulso "ao vivo"](#pulso-ao-vivo) · [Barra indeterminada](#barra-indeterminada) · [Barra listrada](#barra-listrada)
- [Componentes](#componentes): [Switch (liga/desliga)](#switch-ligadesliga) · [Cartão que vira (flip 3D)](#cartão-que-vira-flip-3d) · [Accordion com altura animada](#accordion-com-altura-animada) · [Tooltip só com CSS](#tooltip-só-com-css) · [Faixa infinita (marquee)](#faixa-infinita-marquee) · [Abas com indicador deslizante](#abas-com-indicador-deslizante) · [Modal com entrada suave](#modal-com-entrada-suave)
- [CSS moderno](#css-moderno): [View Transitions](#view-transitions) · [Container queries](#container-queries) · [Revelação com clip-path](#revelação-com-clip-path) · [Inversão com mix-blend-mode](#inversão-com-mix-blend-mode) · [Paleta com color-mix()](#paleta-com-color-mix) · [Cursor que segue com atraso](#cursor-que-segue-com-atraso)
- [Princípios de animação](#princípios-de-animação): [1. Comprimir e esticar (squash and stretch)](#1-comprimir-e-esticar-squash-and-stretch) · [2. Antecipação (anticipation)](#2-antecipação-anticipation) · [3. Encenação (staging)](#3-encenação-staging) · [4. Direto e pose a pose](#4-direto-e-pose-a-pose) · [5. Continuidade e sobreposição (follow through)](#5-continuidade-e-sobreposição-follow-through) · [6. Aceleração e desaceleração (slow in, slow out)](#6-aceleração-e-desaceleração-slow-in-slow-out) · [7. Arcos (arcs)](#7-arcos-arcs) · [8. Ação secundária (secondary action)](#8-ação-secundária-secondary-action) · [9. Tempo (timing)](#9-tempo-timing) · [10. Exagero (feedback exagerado)](#10-exagero-feedback-exagerado) · [11. Volume e forma (solid drawing)](#11-volume-e-forma-solid-drawing) · [12. Carisma (appeal)](#12-carisma-appeal)

---

## Hover e clique

Respostas ao mouse, ao toque e ao clique. A maioria é só CSS com :hover, :active e transition.

### Elevação com sombra

O cartão sobe alguns pixels e a sombra cresce, dando sensação de profundidade.

- **Quando usar:** Cartões clicáveis, itens de lista, projetos de portfólio.
- **Atenção:** Anime só transform e box-shadow. Mexer em top ou margin causa recálculo de layout e trava.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-lift">Passe o mouse</div>
```

```css
.fx-lift {
  padding: 28px 36px;
  border-radius: 14px;
  background: #1f2937;
  color: #f9fafb;
  font-weight: 600;
  box-shadow: 0 1px 2px rgb(0 0 0 / .3);
  transition: transform .25s ease, box-shadow .25s ease;
}
.fx-lift:hover {
  transform: translateY(-6px);
  box-shadow: 0 14px 30px -8px rgb(0 0 0 / .6);
}
```

### Sublinhado animado

Uma linha cresce da esquerda para a direita embaixo do link.

- **Quando usar:** Links de menu e links dentro de texto.
- **Atenção:** Para crescer a partir do centro, troque a posição para 50% 100%. Funciona em textos de várias linhas, ao contrário da versão com ::after.
- **Suporte:** Todos os navegadores.

```html
<a class="fx-underline" href="#">Link com sublinhado</a>
```

```css
.fx-underline {
  color: #f9fafb;
  font-size: 22px;
  text-decoration: none;
  background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat;
  transition: background-size .3s ease;
}
.fx-underline:hover,
.fx-underline:focus-visible {
  background-size: 100% 2px;
}
```

### Botão com preenchimento

A cor entra deslizando por dentro do botão contornado e sai pelo outro lado.

- **Quando usar:** Botões secundários e chamadas para ação.
- **Atenção:** O isolation: isolate mantém o ::before atrás do texto sem precisar mexer no z-index de mais nada.
- **Suporte:** Todos os navegadores.

```html
<button class="fx-fill">Enviar mensagem</button>
```

```css
.fx-fill {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 14px 32px;
  border: 2px solid #22d3ee;
  border-radius: 999px;
  background: none;
  color: #22d3ee;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: color .3s;
}
.fx-fill::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: #22d3ee;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform .35s ease;
}
.fx-fill:hover { color: #0b0b0b; }
.fx-fill:hover::before {
  transform: scaleX(1);
  transform-origin: left;
}
```

### Reflexo que atravessa

Uma faixa de luz inclinada cruza o botão quando o mouse passa.

- **Quando usar:** Botão principal, selo de plano "Pro", banners.
- **Atenção:** Use em um ou dois elementos por tela. Repetido em tudo, vira ruído.
- **Suporte:** Todos os navegadores.

```html
<button class="fx-shine">Assinar agora</button>
```

```css
.fx-shine {
  position: relative;
  overflow: hidden;
  padding: 14px 32px;
  border: 0;
  border-radius: 12px;
  background: #2563eb;
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.fx-shine::after {
  content: "";
  position: absolute;
  top: 0;
  left: -75%;
  width: 50%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgb(255 255 255 / .45), transparent);
  transform: skewX(-20deg);
  transition: left .6s ease;
}
.fx-shine:hover::after { left: 125%; }
```

### Zoom na imagem com legenda

A imagem aumenta dentro da moldura e a legenda sobe por baixo.

- **Quando usar:** Galerias, capas de projetos, cards de produto.
- **Atenção:** No seu projeto, troque a div .fx-zoom-img por <img> com object-fit: cover. A moldura precisa de overflow: hidden.
- **Suporte:** Todos os navegadores.

```html
<figure class="fx-zoom">
  <div class="fx-zoom-img"></div>
  <figcaption>Pôr do sol</figcaption>
</figure>
```

```css
.fx-zoom {
  position: relative;
  margin: 0;
  width: 220px;
  aspect-ratio: 4 / 3;
  border-radius: 16px;
  overflow: hidden;
}
.fx-zoom-img {
  width: 100%;
  height: 100%;
  background: linear-gradient(160deg, #fde68a, #fb923c 40%, #7c2d12 75%, #1c1917);
  transition: transform .5s cubic-bezier(.2, .8, .2, 1);
}
.fx-zoom figcaption {
  position: absolute;
  inset: auto 0 0;
  padding: 12px 14px;
  color: #fff;
  font-weight: 600;
  background: linear-gradient(transparent, rgb(0 0 0 / .65));
  transform: translateY(100%);
  transition: transform .35s ease;
}
.fx-zoom:hover .fx-zoom-img { transform: scale(1.12); }
.fx-zoom:hover figcaption { transform: none; }
```

### Borda que acende

A borda muda de cor e ganha um halo luminoso.

- **Quando usar:** Cartões em tema escuro, campos em foco, planos de preço.
- **Atenção:** O halo some em fundo claro. Em tema claro, prefira uma sombra colorida mais escura.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-glow">Cartão com brilho</div>
```

```css
.fx-glow {
  padding: 28px 36px;
  border: 1px solid #374151;
  border-radius: 14px;
  background: #111827;
  color: #e5e7eb;
  transition: border-color .3s, box-shadow .3s;
}
.fx-glow:hover {
  border-color: #22d3ee;
  box-shadow: 0 0 0 1px #22d3ee, 0 0 24px rgb(34 211 238 / .45);
}
```

### Inclinação 3D (tilt)

O cartão gira em 3D seguindo a posição do mouse, e o texto flutua à frente.

- **Quando usar:** Cartão de destaque, capa de projeto, cartão de crédito em landing page.
- **Atenção:** Limite o ângulo (aqui, 10° para cada lado). Em celular não há mouse, então o cartão fica parado, o que é aceitável.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-tilt"><span>Inclinação 3D</span></div>
```

```css
.fx-tilt {
  display: grid;
  place-items: center;
  width: 220px;
  height: 140px;
  border-radius: 16px;
  background: linear-gradient(135deg, #0ea5e9, #6366f1);
  color: #fff;
  font-weight: 700;
  font-size: 20px;
  transform-style: preserve-3d;
  transform: perspective(700px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .15s ease-out;
  box-shadow: 0 20px 40px -15px rgb(0 0 0 / .6);
}
.fx-tilt span { transform: translateZ(40px); }
```

```js
document.querySelectorAll('.fx-tilt').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', x * 20 + 'deg');
    el.style.setProperty('--rx', -y * 20 + 'deg');
  });
  el.addEventListener('pointerleave', () => {
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  });
});
```

### Holofote que segue o cursor

Uma luz suave acompanha o mouse por dentro do cartão.

- **Quando usar:** Grades de cartões em tema escuro (estilo landing page de produto).
- **Atenção:** O JS só atualiza duas variáveis CSS; o desenho fica todo no CSS. Para aplicar em vários cartões ao mesmo tempo, escute o pointermove no contêiner.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-spot">
  <h4>Holofote</h4>
  <p>Mova o mouse sobre o cartão.</p>
</div>
```

```css
.fx-spot {
  width: 240px;
  padding: 24px;
  border: 1px solid #27272a;
  border-radius: 16px;
  color: #e4e4e7;
  background:
    radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), rgb(250 204 21 / .18), transparent 60%),
    #0f0f10;
}
.fx-spot h4 { margin: 0 0 6px; font-size: 18px; }
.fx-spot p { margin: 0; color: #a1a1aa; }
```

```js
document.querySelectorAll('.fx-spot').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', e.clientX - r.left + 'px');
    el.style.setProperty('--y', e.clientY - r.top + 'px');
  });
});
```

### Botão magnético

O botão é puxado na direção do cursor e volta com suavidade.

- **Quando usar:** Um único botão de destaque (contato, "começar").
- **Atenção:** Mantenha a força baixa (0.3 a 0.4). Mais que isso, o botão foge do clique.
- **Suporte:** Todos os navegadores.

```html
<button class="fx-magnet">Magnético</button>
```

```css
.fx-magnet {
  padding: 16px 36px;
  border: 0;
  border-radius: 999px;
  background: #f472b6;
  color: #1f0a14;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: transform .2s ease-out;
}
```

```js
document.querySelectorAll('.fx-magnet').forEach((el) => {
  const forca = 0.35;
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = 'translate(' + x * forca + 'px, ' + y * forca + 'px)';
  });
  el.addEventListener('pointerleave', () => {
    el.style.transform = '';
  });
});
```

### Ondulação no clique (ripple)

Uma onda circular nasce no ponto exato do clique.

- **Quando usar:** Botões e itens de lista, estilo Material Design.
- **Atenção:** O span criado é removido depois de 600 ms para não acumular elementos.
- **Suporte:** Todos os navegadores.

```html
<button class="fx-ripple">Clique aqui</button>
```

```css
.fx-ripple {
  position: relative;
  overflow: hidden;
  padding: 16px 36px;
  border: 0;
  border-radius: 12px;
  background: #4f46e5;
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.fx-ripple span {
  position: absolute;
  border-radius: 50%;
  background: rgb(255 255 255 / .5);
  transform: scale(0);
  animation: fx-ripple .6s linear;
  pointer-events: none;
}
@keyframes fx-ripple {
  to { transform: scale(4); opacity: 0; }
}
```

```js
document.querySelectorAll('.fx-ripple').forEach((btn) => {
  btn.addEventListener('pointerdown', (e) => {
    const r = btn.getBoundingClientRect();
    const tamanho = Math.max(r.width, r.height);
    const onda = document.createElement('span');
    onda.style.width = onda.style.height = tamanho + 'px';
    onda.style.left = e.clientX - r.left - tamanho / 2 + 'px';
    onda.style.top = e.clientY - r.top - tamanho / 2 + 'px';
    btn.appendChild(onda);
    setTimeout(() => onda.remove(), 600);
  });
});
```

### Botão que afunda

O botão tem uma "base" sólida e desce até ela quando é pressionado.

- **Quando usar:** Jogos, interfaces divertidas, botões de ação física.
- **Atenção:** A transição curta (80 ms) é proposital: clique precisa de resposta imediata.
- **Suporte:** Todos os navegadores.

```html
<button class="fx-press">Pressione</button>
```

```css
.fx-press {
  padding: 14px 32px;
  border: 0;
  border-radius: 12px;
  background: #facc15;
  color: #1c1917;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 0 #a16207;
  transition: transform .08s, box-shadow .08s;
}
.fx-press:active {
  transform: translateY(6px);
  box-shadow: 0 0 0 #a16207;
}
```

### Seta que desliza

O ícone ao lado do texto avança um pouco no hover, indicando direção.

- **Quando usar:** Links "ver mais", "ver projeto", botões de próximo passo.
- **Atenção:** A seta tem aria-hidden para o leitor de tela não ler "seta para a direita".
- **Suporte:** Todos os navegadores.

```html
<a class="fx-arrow" href="#">Ver projeto <span aria-hidden="true">→</span></a>
```

```css
.fx-arrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #a3e635;
  font-size: 20px;
  font-weight: 600;
  text-decoration: none;
}
.fx-arrow span { transition: transform .25s ease; }
.fx-arrow:hover span,
.fx-arrow:focus-visible span { transform: translateX(6px); }
```

---

## Vidro e superfícies

Glassmorphism, liquid glass, neumorfismo e outras texturas de material.

### Glassmorphism

Painel semitransparente que desfoca o que está atrás dele.

- **Quando usar:** Cartões e menus sobre fundos coloridos ou fotos.
- **Atenção:** Só funciona se houver algo colorido atrás; sobre fundo liso parece um cinza qualquer. backdrop-filter pesa na GPU: evite dezenas de painéis na mesma tela e nunca anime o blur.
- **Suporte:** Todos os navegadores atuais (Safari precisa do prefixo -webkit-, já incluído).

```html
<div class="fx-glass-bg">
  <div class="fx-glass">
    <strong>Glassmorphism</strong>
    <span>backdrop-filter: blur()</span>
  </div>
</div>
```

```css
.fx-glass-bg {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background:
    radial-gradient(circle at 28% 32%, #f472b6 0 18%, transparent 19%),
    radial-gradient(circle at 72% 68%, #22d3ee 0 22%, transparent 23%),
    #0f172a;
}
.fx-glass {
  display: grid;
  gap: 4px;
  padding: 24px 32px;
  border: 1px solid rgb(255 255 255 / .18);
  border-radius: 20px;
  color: #fff;
  background: rgb(255 255 255 / .08);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  backdrop-filter: blur(14px) saturate(160%);
  box-shadow: 0 8px 32px rgb(0 0 0 / .35);
}
.fx-glass span { font-size: 13px; opacity: .75; }
```

### Liquid glass

Vidro que entorta o fundo como uma lente de água, com reflexo nas bordas. Usa um filtro SVG de distorção dentro do backdrop-filter.

- **Quando usar:** Botões flutuantes, barras de navegação e controles sobre imagens, no estilo do visual "Liquid Glass" da Apple.
- **Atenção:** A distorção só aparece no Chrome e no Edge. No Safari e no Firefox o url() do backdrop-filter não é aplicado e sobra um vidro simples com reflexo, o que é uma degradação aceitável. Mude scale no feDisplacementMap para mais ou menos distorção.
- **Suporte:** Distorção: Chrome e Edge. Vidro simples: demais navegadores.

```html
<div class="fx-liquid-bg">
  <div class="fx-liquid">Liquid glass</div>
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <filter id="fx-liquid-filtro" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="ruido" />
      <feGaussianBlur in="ruido" stdDeviation="2" result="suave" />
      <feDisplacementMap in="SourceGraphic" in2="suave" scale="70" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </svg>
</div>
```

```css
.fx-liquid-bg {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: repeating-linear-gradient(45deg, #f59e0b 0 14px, #0f172a 14px 28px);
}
.fx-liquid {
  padding: 28px 44px;
  border-radius: 999px;
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  text-shadow: 0 1px 3px rgb(0 0 0 / .6);
  background: rgb(255 255 255 / .06);
  -webkit-backdrop-filter: blur(2px) saturate(180%);
  backdrop-filter: url(#fx-liquid-filtro) blur(2px) saturate(180%);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .7),
    inset 0 -1px 0 rgb(255 255 255 / .2),
    inset 0 0 22px rgb(255 255 255 / .18),
    0 10px 30px rgb(0 0 0 / .4);
}
```

### Barra fixa de vidro

Cabeçalho grudado no topo que desfoca o conteúdo que passa por baixo ao rolar.

- **Quando usar:** Navbar de sites e apps. Role a caixa para ver.
- **Atenção:** Em página normal, troque a caixa com rolagem pela própria página: o position: sticky continua igual.
- **Suporte:** Todos os navegadores atuais.

```html
<div class="fx-nav-box">
  <header class="fx-nav">Marca <span>Menu</span></header>
  <div class="fx-nav-conteudo">
    <p>Role esta caixa</p>
    <div></div><div></div><div></div><div></div><div></div>
  </div>
</div>
```

```css
.fx-nav-box {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  background: #0a0a0a;
}
.fx-nav {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  color: #fff;
  font-weight: 700;
  background: rgb(10 10 10 / .45);
  border-bottom: 1px solid rgb(255 255 255 / .12);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  backdrop-filter: blur(12px) saturate(180%);
}
.fx-nav span { font-weight: 400; opacity: .8; }
.fx-nav-conteudo { display: grid; gap: 10px; padding: 12px; }
.fx-nav-conteudo p { margin: 0; color: #a1a1aa; }
.fx-nav-conteudo div { height: 64px; border-radius: 10px; background: #f472b6; }
.fx-nav-conteudo div:nth-of-type(2n) { background: #22d3ee; }
.fx-nav-conteudo div:nth-of-type(3n) { background: #facc15; }
```

### Vidro fosco com grão

Vidro mais opaco, com uma textura de ruído que imita vidro jateado.

- **Quando usar:** Quando o glassmorphism comum parece "limpo" demais ou o texto perde contraste.
- **Atenção:** O ruído é um SVG em data URI, sem baixar imagem. O grão também esconde as faixas (banding) que aparecem em degradês desfocados.
- **Suporte:** Todos os navegadores atuais.

```html
<div class="fx-frost-bg">
  <div class="fx-frost">Vidro fosco</div>
</div>
```

```css
.fx-frost-bg {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: conic-gradient(from 90deg at 40% 50%, #f43f5e, #f59e0b, #10b981, #3b82f6, #f43f5e);
}
.fx-frost {
  padding: 28px 44px;
  border: 1px solid rgb(255 255 255 / .3);
  border-radius: 18px;
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"), rgb(255 255 255 / .14);
  background-blend-mode: overlay;
  -webkit-backdrop-filter: blur(24px);
  backdrop-filter: blur(24px);
}
```

### Neumorfismo

O botão parece moldado no próprio fundo, com uma sombra clara e uma escura. Ao clicar, afunda.

- **Quando usar:** Controles de app de música, painéis de casa inteligente, calculadoras.
- **Atenção:** Contraste baixo por natureza: ruim para botões importantes e para quem enxerga pouco. O fundo do botão precisa ser igual ao da página.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-neu-bg">
  <button class="fx-neu">Neumorfismo</button>
</div>
```

```css
.fx-neu-bg {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: #e0e5ec;
}
.fx-neu {
  padding: 18px 34px;
  border: 0;
  border-radius: 16px;
  background: #e0e5ec;
  color: #4b5563;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 8px 8px 16px #b8bec7, -8px -8px 16px #ffffff;
  transition: box-shadow .2s;
}
.fx-neu:active {
  box-shadow: inset 6px 6px 12px #b8bec7, inset -6px -6px 12px #ffffff;
}
```

### Claymorphism

Aparência de massinha: cantos bem redondos, sombras internas e uma sombra externa macia.

- **Quando usar:** Interfaces lúdicas, apps infantis, ilustrações 3D.
- **Atenção:** Funciona melhor com cores pastel e bordas grandes (24px ou mais).
- **Suporte:** Todos os navegadores.

```html
<div class="fx-clay-bg">
  <div class="fx-clay">Claymorphism</div>
</div>
```

```css
.fx-clay-bg {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: #ffe4e6;
}
.fx-clay {
  padding: 26px 36px;
  border-radius: 28px;
  background: #fda4af;
  color: #4c0519;
  font-weight: 800;
  box-shadow:
    inset -8px -8px 16px rgb(0 0 0 / .14),
    inset 8px 8px 16px rgb(255 255 255 / .55),
    0 16px 30px rgb(76 5 25 / .3);
}
```

---

## Bordas e sombras

Bordas em degradê, animadas, neon e sombras realistas.

### Borda em degradê

Borda com degradê e cantos arredondados, usando duas camadas de fundo.

- **Quando usar:** Cartões de destaque, plano recomendado, avatar.
- **Atenção:** border-image não respeita border-radius; por isso a técnica usa padding-box e border-box. O primeiro fundo precisa ser opaco.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-gborder">Borda em degradê</div>
```

```css
.fx-gborder {
  padding: 24px 36px;
  border: 2px solid transparent;
  border-radius: 16px;
  color: #f4f4f5;
  font-weight: 600;
  background:
    linear-gradient(#111, #111) padding-box,
    linear-gradient(135deg, #f472b6, #facc15, #22d3ee) border-box;
}
```

### Borda girando

Um degradê cônico gira em volta do cartão. O @property permite animar o ângulo.

- **Quando usar:** Item selecionado, cartão "novo", carregamento de algo importante.
- **Atenção:** Sem @property o navegador não sabe interpolar o ângulo e a borda fica parada (cai bem como reserva).
- **Suporte:** Todos os navegadores atuais (@property chegou ao Firefox na versão 128).

```html
<div class="fx-spin">Borda animada</div>
```

```css
@property --fx-angulo {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.fx-spin {
  padding: 24px 36px;
  border: 2px solid transparent;
  border-radius: 16px;
  color: #f4f4f5;
  font-weight: 600;
  background:
    linear-gradient(#111, #111) padding-box,
    conic-gradient(from var(--fx-angulo), #22d3ee, #a3e635, #facc15, #f472b6, #22d3ee) border-box;
  animation: fx-spin 4s linear infinite;
}
@keyframes fx-spin {
  to { --fx-angulo: 360deg; }
}
```

### Sombra em camadas

Cinco sombras pequenas somadas, mais naturais que uma sombra grande e borrada.

- **Quando usar:** Cartões, modais e menus em tema claro.
- **Atenção:** Dobre o deslocamento e o desfoque a cada camada (1, 2, 4, 8, 16). Para sombras coloridas, use a cor do fundo escurecida em vez de preto.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-layers-bg">
  <div class="fx-layers">Sombra em camadas</div>
</div>
```

```css
.fx-layers-bg {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: #e4e4e7;
}
.fx-layers {
  padding: 28px 40px;
  border-radius: 14px;
  background: #fafafa;
  color: #18181b;
  font-weight: 600;
  box-shadow:
    0 1px 1px rgb(0 0 0 / .11),
    0 2px 2px rgb(0 0 0 / .11),
    0 4px 4px rgb(0 0 0 / .11),
    0 8px 8px rgb(0 0 0 / .11),
    0 16px 16px rgb(0 0 0 / .11);
}
```

### Neon

Várias sombras da mesma cor, de perto e de longe, simulando um tubo de neon.

- **Quando usar:** Temas retrô, jogos, eventos noturnos.
- **Atenção:** Precisa de fundo escuro. Use uma cor só; neon de várias cores vira carnaval.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-neon">NEON</div>
```

```css
.fx-neon {
  padding: 18px 34px;
  border: 2px solid #f0abfc;
  border-radius: 12px;
  color: #fdf4ff;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: .1em;
  text-shadow: 0 0 4px #fff, 0 0 12px #e879f9, 0 0 24px #d946ef;
  box-shadow: 0 0 6px #f0abfc, 0 0 18px #d946ef, inset 0 0 12px #d946ef;
}
```

### Borda tracejada animada

Tracejado que corre em volta do elemento ("formigas marchando").

- **Quando usar:** Área de soltar arquivos, seleção ativa, elemento sendo editado.
- **Atenção:** Feita com quatro degradês, um para cada lado. Não acompanha border-radius.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-ants">Solte o arquivo aqui</div>
```

```css
.fx-ants {
  padding: 30px 40px;
  color: #d4d4d8;
  background:
    linear-gradient(90deg, #a3e635 50%, transparent 0) repeat-x 0 0 / 16px 2px,
    linear-gradient(90deg, #a3e635 50%, transparent 0) repeat-x 0 100% / 16px 2px,
    linear-gradient(0deg, #a3e635 50%, transparent 0) repeat-y 0 0 / 2px 16px,
    linear-gradient(0deg, #a3e635 50%, transparent 0) repeat-y 100% 0 / 2px 16px;
  animation: fx-ants .6s linear infinite;
}
@keyframes fx-ants {
  to { background-position: 16px 0, -16px 100%, 0 -16px, 100% 16px; }
}
```

### Sombra colorida

Uma cópia desfocada do próprio fundo fica atrás do elemento, como um brilho da mesma cor.

- **Quando usar:** Botões e cartões com degradê, capas de álbum.
- **Atenção:** O pai precisa de isolation: isolate (o .fx-cshadow-wrap), senão o z-index: -1 joga o brilho para trás do fundo da página.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-cshadow-wrap">
  <div class="fx-cshadow">Sombra colorida</div>
</div>
```

```css
.fx-cshadow-wrap { isolation: isolate; }
.fx-cshadow {
  position: relative;
  padding: 28px 40px;
  border-radius: 16px;
  background: linear-gradient(135deg, #fb923c, #f472b6);
  color: #fff;
  font-weight: 700;
}
.fx-cshadow::before {
  content: "";
  position: absolute;
  inset: 14px 10px -12px;
  z-index: -1;
  border-radius: inherit;
  background: inherit;
  filter: blur(18px);
  opacity: .8;
}
```

### Relevo sutil (luz no topo)

Uma linha clara de 1px no topo e uma escura embaixo, como luz batendo de cima.

- **Quando usar:** Cartões e botões em tema escuro. É o detalhe que faz interfaces escuras parecerem caras.
- **Atenção:** Mantenha a opacidade baixa (.08 a .15). Forte demais parece borda.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-inner">Cartão com relevo</div>
```

```css
.fx-inner {
  padding: 26px 36px;
  border-radius: 14px;
  background: linear-gradient(#27272a, #18181b);
  color: #e4e4e7;
  font-weight: 600;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .12),
    inset 0 -1px 0 rgb(0 0 0 / .4),
    0 10px 24px -10px rgb(0 0 0 / .8);
}
```

---

## Texto

Degradê, brilho, máquina de escrever, glitch e revelações.

### Texto em degradê

O degradê do fundo aparece só dentro das letras.

- **Quando usar:** Títulos de destaque, números grandes.
- **Atenção:** Ao selecionar o texto ou sem suporte a background-clip, ele pode sumir. Teste o contraste da cor mais clara do degradê.
- **Suporte:** Todos os navegadores (prefixo -webkit- incluído).

```html
<h3 class="fx-gtext">Texto em degradê</h3>
```

```css
.fx-gtext {
  margin: 0;
  font-size: 34px;
  font-weight: 800;
  line-height: 1.1;
  text-align: center;
  background: linear-gradient(90deg, #facc15, #fb923c, #f472b6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

### Brilho passando no texto

Uma faixa de luz atravessa as letras sem parar.

- **Quando usar:** Indicação de "carregando" em texto, "deslize para desbloquear".
- **Atenção:** Animação contínua chama atenção: use só onde o usuário está esperando algo.
- **Suporte:** Todos os navegadores.

```html
<p class="fx-shimmer">Carregando conteúdo</p>
```

```css
.fx-shimmer {
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  background: linear-gradient(90deg, #52525b 0 40%, #fafafa 50%, #52525b 60% 100%) 0 0 / 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: fx-shimmer 2s linear infinite;
}
@keyframes fx-shimmer {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}
```

### Máquina de escrever

O texto aparece letra por letra, com cursor piscando, e depois apaga.

- **Quando usar:** Frase de apresentação no topo de um portfólio.
- **Atenção:** Só CSS: exige fonte monoespaçada e o número de steps() igual ao de caracteres (aqui, 16). Para textos variáveis, use JS.
- **Suporte:** Todos os navegadores.

```html
<p class="fx-type">Olá, eu sou dev.</p>
```

```css
.fx-type {
  margin: 0;
  width: 16ch;
  overflow: hidden;
  white-space: nowrap;
  border-right: 3px solid;
  color: #a3e635;
  font: 600 22px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  animation:
    fx-type 2.5s steps(16) infinite alternate,
    fx-caret .7s step-end infinite;
}
@keyframes fx-type { from { width: 0; } }
@keyframes fx-caret { 50% { border-color: transparent; } }
```

### Glitch

Duas cópias coloridas do texto, recortadas em fatias que pulam, imitando sinal com defeito.

- **Quando usar:** Temas tecnológicos, jogos, páginas de erro 404.
- **Atenção:** O texto precisa estar repetido em data-text. Pisca bastante: evite em textos longos e respeite prefers-reduced-motion.
- **Suporte:** Todos os navegadores.

```html
<p class="fx-glitch" data-text="GLITCH">GLITCH</p>
```

```css
.fx-glitch {
  position: relative;
  margin: 0;
  color: #fafafa;
  font-size: 52px;
  font-weight: 900;
  letter-spacing: .05em;
}
.fx-glitch::before,
.fx-glitch::after {
  content: attr(data-text);
  position: absolute;
  inset: 0;
}
.fx-glitch::before {
  color: #22d3ee;
  transform: translateX(-3px);
  clip-path: inset(10% 0 60% 0);
  animation: fx-glitch 2s steps(2) infinite;
}
.fx-glitch::after {
  color: #f43f5e;
  transform: translateX(3px);
  clip-path: inset(60% 0 10% 0);
  animation: fx-glitch 2.4s steps(2) infinite reverse;
}
@keyframes fx-glitch {
  0% { clip-path: inset(10% 0 60% 0); }
  20% { clip-path: inset(70% 0 5% 0); }
  40% { clip-path: inset(30% 0 40% 0); }
  60% { clip-path: inset(5% 0 80% 0); }
  80% { clip-path: inset(50% 0 20% 0); }
  100% { clip-path: inset(20% 0 55% 0); }
}
```

### Texto vazado que enche

Só o contorno das letras aparece; no hover, a cor preenche da esquerda para a direita.

- **Quando usar:** Títulos grandes de seção, números decorativos.
- **Atenção:** Contorno fino em texto pequeno fica ilegível. Use a partir de uns 40px.
- **Suporte:** Todos os navegadores (-webkit-text-stroke é aceito por todos).

```html
<p class="fx-stroke">Contorno</p>
```

```css
.fx-stroke {
  margin: 0;
  color: transparent;
  font-size: 52px;
  font-weight: 900;
  -webkit-text-stroke: 1.5px #facc15;
  background: linear-gradient(#facc15, #facc15) 0 0 / 0 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  transition: background-size .5s ease;
  cursor: default;
}
.fx-stroke:hover { background-size: 100% 100%; }
```

### Palavras que sobem

Cada palavra sai de baixo de uma máscara, uma após a outra.

- **Quando usar:** Título principal de landing page, abertura de seção.
- **Atenção:** Aqui roda em loop para a demonstração; no site, rode uma vez (sem infinite) quando a seção aparecer.
- **Suporte:** Todos os navegadores.

```html
<p class="fx-rise">
  <span><span>Texto</span></span>
  <span><span>que</span></span>
  <span><span>sobe</span></span>
</p>
```

```css
.fx-rise {
  margin: 0;
  color: #fafafa;
  font-size: 34px;
  font-weight: 800;
}
.fx-rise > span {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
}
.fx-rise > span > span {
  display: inline-block;
  animation: fx-rise 3s cubic-bezier(.2, .8, .2, 1) infinite;
}
.fx-rise > span:nth-child(2) > span { animation-delay: .1s; }
.fx-rise > span:nth-child(3) > span { animation-delay: .2s; }
@keyframes fx-rise {
  0% { transform: translateY(110%); }
  25%, 80% { transform: none; }
  100% { transform: translateY(-110%); }
}
```

### Marca-texto animado

Um traço de marca-texto passa por baixo de uma frase quando o mouse entra.

- **Quando usar:** Destacar a frase principal de um parágrafo, citações.
- **Atenção:** Funciona em frases que quebram em várias linhas, porque é um fundo e não um pseudo-elemento.
- **Suporte:** Todos os navegadores.

```html
<p class="fx-mark">Passe o mouse para <mark>destacar a frase importante</mark> do parágrafo.</p>
```

```css
.fx-mark {
  margin: 0;
  max-width: 260px;
  color: #e4e4e7;
  font-size: 20px;
  line-height: 1.5;
}
.fx-mark mark {
  color: inherit;
  background: linear-gradient(rgb(250 204 21 / .5), rgb(250 204 21 / .5)) 0 90% / 0 40% no-repeat;
  transition: background-size .5s ease;
}
.fx-mark:hover mark { background-size: 100% 40%; }
```

### Letreiro neon piscando

Texto com brilho de neon que falha de vez em quando, como letreiro velho.

- **Quando usar:** Temas noturnos, bares, eventos, jogos.
- **Atenção:** Piscadas rápidas podem incomodar pessoas fotossensíveis. Mantenha poucas falhas e desligue com prefers-reduced-motion.
- **Suporte:** Todos os navegadores.

```html
<p class="fx-flicker">Aberto</p>
```

```css
.fx-flicker {
  margin: 0;
  color: #fef3c7;
  font-size: 46px;
  font-weight: 700;
  text-shadow: 0 0 6px #fbbf24, 0 0 18px #f59e0b, 0 0 36px #d97706;
  animation: fx-flicker 3s infinite;
}
@keyframes fx-flicker {
  0%, 18%, 22%, 25%, 53%, 57%, 100% { opacity: 1; }
  20%, 24%, 55% { opacity: .35; text-shadow: none; }
}
```

### Texto embaralhado

As letras viram caracteres aleatórios e vão se acertando da esquerda para a direita.

- **Quando usar:** Menus de tema hacker/tecnológico, títulos que reagem ao hover.
- **Atenção:** O aria-label guarda o texto real para leitores de tela, que não devem ler a bagunça.
- **Suporte:** Todos os navegadores.

```html
<p class="fx-scramble" data-text="Passe o mouse" aria-label="Passe o mouse">Passe o mouse</p>
```

```css
.fx-scramble {
  margin: 0;
  color: #22d3ee;
  font: 700 24px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  cursor: default;
}
```

```js
const fxLetras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';
document.querySelectorAll('.fx-scramble').forEach((el) => {
  const final = el.dataset.text;
  let timer;
  el.addEventListener('pointerenter', () => {
    let quadro = 0;
    clearInterval(timer);
    timer = setInterval(() => {
      el.textContent = final.split('').map((letra, i) => {
        if (letra === ' ' || i < quadro / 2) return letra;
        return fxLetras[Math.floor(Math.random() * fxLetras.length)];
      }).join('');
      quadro++;
      if (quadro / 2 > final.length) {
        clearInterval(timer);
        el.textContent = final;
      }
    }, 30);
  });
});
```

---

## Fundos e formas

Mesh gradient, aurora, grade, grão e formas orgânicas.

### Mesh gradient

Vários degradês radiais sobrepostos formam manchas de cor que se misturam.

- **Quando usar:** Fundo de hero, capas, fundo atrás de painéis de vidro.
- **Atenção:** Gere combinações em sites como csshero.org/mesher ou ajuste as posições (at X% Y%) à mão.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-mesh"></div>
```

```css
.fx-mesh {
  width: 100%;
  height: 100%;
  background:
    radial-gradient(at 20% 20%, #f472b6 0, transparent 50%),
    radial-gradient(at 80% 10%, #facc15 0, transparent 45%),
    radial-gradient(at 70% 80%, #22d3ee 0, transparent 50%),
    radial-gradient(at 10% 90%, #a3e635 0, transparent 45%),
    #0f172a;
}
```

### Degradê animado

Um degradê maior que o elemento desliza devagar, trocando as cores.

- **Quando usar:** Fundo de hero, botões chamativos, telas de login.
- **Atenção:** Animar background-position repinta a área a cada quadro. Em áreas grandes, prefira mover um elemento com transform.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-agrad">Degradê animado</div>
```

```css
.fx-agrad {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: #fff;
  font-size: 24px;
  font-weight: 800;
  background: linear-gradient(120deg, #f43f5e, #f59e0b, #10b981, #3b82f6, #f43f5e) 0 50% / 300% 300%;
  animation: fx-agrad 8s ease infinite;
}
@keyframes fx-agrad {
  50% { background-position: 100% 50%; }
}
```

### Aurora

Manchas de luz que flutuam devagar, como aurora boreal.

- **Quando usar:** Fundo de hero e de páginas de produto em tema escuro.
- **Atenção:** As manchas são degradês radiais, sem filter: blur(). Animar elementos com blur trava celulares; mover degradês com transform não.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-aurora"><span></span><span></span><span></span></div>
```

```css
.fx-aurora {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #020617;
}
.fx-aurora span {
  position: absolute;
  width: 70%;
  aspect-ratio: 1;
  border-radius: 50%;
  opacity: .7;
  animation: fx-aurora 12s ease-in-out infinite alternate;
}
.fx-aurora span:nth-child(1) {
  left: -15%; top: -30%;
  background: radial-gradient(closest-side, #22d3ee, transparent);
}
.fx-aurora span:nth-child(2) {
  right: -20%; top: -10%;
  background: radial-gradient(closest-side, #a3e635, transparent);
  animation-duration: 15s;
}
.fx-aurora span:nth-child(3) {
  left: 20%; bottom: -50%;
  background: radial-gradient(closest-side, #f472b6, transparent);
  animation-duration: 18s;
}
@keyframes fx-aurora {
  to { transform: translate(20%, 15%) scale(1.2); }
}
```

### Grade e pontos

Padrões de linhas e pontos feitos só com degradê, com as bordas sumindo por uma máscara.

- **Quando usar:** Fundo de hero técnico, área de canvas, páginas de documentação.
- **Atenção:** Mude o tamanho do tile (24px, 18px) para adensar. A máscara radial evita que o padrão termine com corte seco.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-pattern">
  <div class="fx-grid"></div>
  <div class="fx-dots"></div>
</div>
```

```css
.fx-pattern {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  height: 100%;
  background: #09090b;
}
.fx-grid {
  background:
    linear-gradient(rgb(255 255 255 / .12) 1px, transparent 1px) 0 0 / 24px 24px,
    linear-gradient(90deg, rgb(255 255 255 / .12) 1px, transparent 1px) 0 0 / 24px 24px;
  -webkit-mask: radial-gradient(ellipse at center, #000 30%, transparent 75%);
  mask: radial-gradient(ellipse at center, #000 30%, transparent 75%);
}
.fx-dots {
  background: radial-gradient(rgb(255 255 255 / .35) 1.2px, transparent 1.6px) 0 0 / 18px 18px;
  -webkit-mask: radial-gradient(ellipse at center, #000 30%, transparent 75%);
  mask: radial-gradient(ellipse at center, #000 30%, transparent 75%);
}
```

### Textura de grão

Ruído fino por cima de um degradê, dando aspecto de papel ou filme.

- **Quando usar:** Fundos com degradê, capas, cartões ilustrativos.
- **Atenção:** O ruído é um SVG em data URI (sem arquivo extra). O pointer-events: none deixa clicar no que está embaixo.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-grain">Textura de grão</div>
```

```css
.fx-grain {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  background: linear-gradient(135deg, #ea580c, #7c2d12);
}
.fx-grain::after {
  content: "";
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: .4;
  mix-blend-mode: overlay;
  pointer-events: none;
}
```

### Forma orgânica (blob)

Uma forma que muda de contorno devagar, animando os oito raios do border-radius.

- **Quando usar:** Decoração atrás de foto de perfil, ilustração de hero.
- **Atenção:** Use a sintaxe com barra (a b c d / e f g h) para formas assimétricas. Gere valores em 9elements.github.io/fancy-border-radius.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-blob"></div>
```

```css
.fx-blob {
  width: 150px;
  aspect-ratio: 1;
  background: linear-gradient(135deg, #f472b6, #fb923c);
  border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%;
  animation: fx-blob 8s ease-in-out infinite;
}
@keyframes fx-blob {
  33% { border-radius: 70% 30% 46% 54% / 30% 29% 71% 70%; }
  66% { border-radius: 28% 72% 40% 60% / 62% 35% 65% 38%; }
}
```

---

## Rolagem e entrada

Elementos que surgem ao rolar, barra de progresso e carrossel.

### Surge ao rolar

Cada item aparece subindo quando entra na área visível. Usa IntersectionObserver.

- **Quando usar:** Seções de portfólio, listas de projetos, cartões. Role a caixa para ver.
- **Atenção:** Na demonstração, root é a caixa com rolagem; numa página normal, use root: null. Para animar só uma vez, troque o toggle por add e chame io.unobserve. Sem JS o conteúdo ficaria invisível: aplique o opacity: 0 só quando o JS carregar (por exemplo, com uma classe .js no html).
- **Suporte:** Todos os navegadores.

```html
<div class="fx-io-box">
  <p class="fx-io">Item 1</p>
  <p class="fx-io">Item 2</p>
  <p class="fx-io">Item 3</p>
  <p class="fx-io">Item 4</p>
  <p class="fx-io">Item 5</p>
  <p class="fx-io">Item 6</p>
</div>
```

```css
.fx-io-box {
  display: grid;
  align-content: start;
  gap: 12px;
  width: 100%;
  height: 100%;
  padding: 16px;
  overflow-y: auto;
}
.fx-io {
  margin: 0;
  padding: 18px;
  border-radius: 12px;
  background: #1f2937;
  color: #e5e7eb;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity .5s ease, transform .5s ease;
}
.fx-io.is-visible {
  opacity: 1;
  transform: none;
}
```

```js
document.querySelectorAll('.fx-io-box').forEach((caixa) => {
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => e.target.classList.toggle('is-visible', e.isIntersecting));
  }, { root: caixa, threshold: 0.2 }); // numa página normal: root: null
  caixa.querySelectorAll('.fx-io').forEach((el) => io.observe(el));
});
```

### Animação ligada à rolagem

O progresso da animação acompanha a posição de rolagem, sem nenhuma linha de JS (animation-timeline: view()).

- **Quando usar:** Revelar cartões, efeito parallax, imagens que crescem ao rolar. Role a caixa para ver.
- **Atenção:** O animation-timeline precisa vir depois do atalho animation, que o zera. O @supports desliga a animação onde não há suporte, deixando os itens visíveis.
- **Suporte:** Chrome, Edge e Safari 26+. Firefox ainda não (os itens aparecem parados).

```html
<div class="fx-view-box">
  <div class="fx-view">A</div>
  <div class="fx-view">B</div>
  <div class="fx-view">C</div>
  <div class="fx-view">D</div>
  <div class="fx-view">E</div>
  <div class="fx-view">F</div>
</div>
```

```css
.fx-view-box {
  display: grid;
  align-content: start;
  gap: 14px;
  width: 100%;
  height: 100%;
  padding: 16px;
  overflow-y: auto;
}
.fx-view {
  padding: 20px;
  border-radius: 12px;
  background: #0e7490;
  color: #ecfeff;
  font-weight: 700;
  animation: fx-view linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 40%;
}
@keyframes fx-view {
  from { opacity: 0; transform: scale(.85) translateY(30px); }
}
@supports not (animation-timeline: view()) {
  .fx-view { animation: none; }
}
```

### Barra de progresso da leitura

Uma barra no topo cresce conforme a rolagem, só com CSS (animation-timeline: scroll()).

- **Quando usar:** Artigos, posts de blog, documentação longa. Role a caixa para ver.
- **Atenção:** Numa página normal, use scroll(root) e position: fixed. Onde não há suporte, a barra aparece cheia: se preferir escondê-la, use @supports.
- **Suporte:** Chrome, Edge e Safari 26+. Firefox ainda não.

```html
<div class="fx-prog-box">
  <div class="fx-prog"></div>
  <p>Role este texto para ver a barra amarela crescer no topo.</p>
  <p>A barra usa uma linha do tempo de rolagem: o início da animação corresponde ao topo e o fim, ao final da caixa.</p>
  <p>Nenhum evento de scroll é escutado em JavaScript, então não há custo de desempenho.</p>
  <p>O mesmo princípio serve para girar um ícone, mudar a cor do cabeçalho ou mover camadas de parallax.</p>
</div>
```

```css
.fx-prog-box {
  width: 100%;
  height: 100%;
  padding: 0 16px 16px;
  overflow-y: auto;
  color: #d4d4d8;
  line-height: 1.6;
}
.fx-prog {
  position: sticky;
  top: 0;
  height: 5px;
  margin: 0 -16px;
  background: #facc15;
  transform-origin: left;
  animation: fx-prog linear both;
  animation-timeline: scroll();
}
@keyframes fx-prog {
  from { transform: scaleX(0); }
}
```

### Entrada escalonada

Os itens entram um depois do outro, com atraso calculado pela variável --i.

- **Quando usar:** Listas, menus que abrem, grades de cartões na primeira carga.
- **Atenção:** Atraso de 50 a 120 ms por item. Mais que isso, a lista parece lenta. Aqui roda em loop só para a demonstração.
- **Suporte:** Todos os navegadores.

```html
<ul class="fx-stagger">
  <li style="--i: 0; width: 90%"></li>
  <li style="--i: 1; width: 70%"></li>
  <li style="--i: 2; width: 80%"></li>
  <li style="--i: 3; width: 55%"></li>
</ul>
```

```css
.fx-stagger {
  display: grid;
  gap: 10px;
  width: 220px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.fx-stagger li {
  height: 24px;
  border-radius: 8px;
  background: #f472b6;
  animation: fx-stagger 3s cubic-bezier(.2, .8, .2, 1) infinite;
  animation-delay: calc(var(--i) * .12s);
}
@keyframes fx-stagger {
  0% { opacity: 0; transform: translateX(-24px); }
  20%, 80% { opacity: 1; transform: none; }
  100% { opacity: 0; }
}
```

### Carrossel com scroll-snap

Rolagem lateral que sempre para com um cartão centralizado, sem biblioteca.

- **Quando usar:** Galerias, depoimentos, cartões no celular. Arraste para o lado.
- **Atenção:** No computador, inclua botões Anterior/Próximo que chamem scrollIntoView; nem todo mundo rola na horizontal com o mouse.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-snap">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>
</div>
```

```css
.fx-snap {
  display: flex;
  gap: 12px;
  width: 100%;
  padding: 0 16px 8px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}
.fx-snap div {
  flex: 0 0 70%;
  display: grid;
  place-items: center;
  height: 130px;
  border-radius: 14px;
  background: #a3e635;
  color: #0b0b0b;
  font-size: 32px;
  font-weight: 800;
  scroll-snap-align: center;
}
.fx-snap div:nth-child(2n) { background: #22d3ee; }
```

---

## Carregamento

Spinners, skeleton e barras de progresso.

### Spinner em anel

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

### Três pontos pulando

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

### Skeleton com brilho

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

### Pulso "ao vivo"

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

### Barra indeterminada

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

### Barra listrada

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

---

## Componentes

Switch, cartão que vira, accordion, tooltip, abas e modal.

### Switch (liga/desliga)

Checkbox nativo redesenhado como interruptor, com uma bolinha que quica ao mudar.

- **Quando usar:** Configurações, tema claro/escuro, ativar notificações.
- **Atenção:** Por ser um input de verdade, já funciona com teclado (espaço) e com leitor de tela. role="switch" faz o leitor dizer "ligado/desligado".
- **Suporte:** Todos os navegadores.

```html
<label class="fx-switch">
  <input type="checkbox" role="switch" checked> Notificações
</label>
```

```css
.fx-switch {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #e4e4e7;
  font-weight: 600;
  cursor: pointer;
}
.fx-switch input {
  position: relative;
  appearance: none;
  width: 52px;
  height: 30px;
  margin: 0;
  border-radius: 999px;
  background: #3f3f46;
  cursor: pointer;
  transition: background .25s;
}
.fx-switch input::before {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 4px rgb(0 0 0 / .3);
  transition: transform .25s cubic-bezier(.3, 1.4, .6, 1);
}
.fx-switch input:checked { background: #22c55e; }
.fx-switch input:checked::before { transform: translateX(22px); }
.fx-switch input:focus-visible { outline: 2px solid #22d3ee; outline-offset: 3px; }
```

### Cartão que vira (flip 3D)

Frente e verso; o cartão gira 180° no hover ou no foco do teclado.

- **Quando usar:** Flashcards, cartões de equipe (foto na frente, bio atrás), jogos da memória.
- **Atenção:** Em celular não há hover: troque por uma classe adicionada no clique. Com centenas de cartões, o 3D pesa no iPhone.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-flip" tabindex="0">
  <div class="fx-flip-in">
    <div class="fx-flip-frente">Frente</div>
    <div class="fx-flip-verso">Verso</div>
  </div>
</div>
```

```css
.fx-flip {
  width: 200px;
  height: 130px;
  perspective: 800px;
}
.fx-flip-in {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform .6s;
}
.fx-flip:hover .fx-flip-in,
.fx-flip:focus .fx-flip-in { transform: rotateY(180deg); }
.fx-flip-frente,
.fx-flip-verso {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 14px;
  font-size: 20px;
  font-weight: 800;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
}
.fx-flip-frente { background: #facc15; color: #1c1917; }
.fx-flip-verso { background: #0ea5e9; color: #fff; transform: rotateY(180deg); }
```

### Accordion com altura animada

O <details> nativo abre e fecha com transição de altura, sem JavaScript.

- **Quando usar:** FAQ, filtros, seções recolhíveis.
- **Atenção:** interpolate-size: allow-keywords é o que permite animar até height: auto. Onde não há suporte, abre sem animação, mas funciona.
- **Suporte:** Animação: Chrome e Edge 131+. Abrir/fechar: todos.

```html
<details class="fx-acc">
  <summary>Como funciona?</summary>
  <p>O conteúdo abre com transição de altura usando só CSS e o elemento details nativo.</p>
</details>
```

```css
.fx-acc {
  width: 260px;
  border-radius: 12px;
  background: #1f2937;
  color: #e5e7eb;
  interpolate-size: allow-keywords;
}
.fx-acc summary {
  display: flex;
  justify-content: space-between;
  padding: 14px 16px;
  font-weight: 700;
  list-style: none;
  cursor: pointer;
}
.fx-acc summary::-webkit-details-marker { display: none; }
.fx-acc summary::after { content: "+"; transition: transform .3s; }
.fx-acc[open] summary::after { transform: rotate(45deg); }
.fx-acc::details-content {
  block-size: 0;
  overflow: hidden;
  transition: block-size .35s ease, content-visibility .35s allow-discrete;
}
.fx-acc[open]::details-content { block-size: auto; }
.fx-acc p { margin: 0; padding: 0 16px 16px; color: #9ca3af; }
```

### Tooltip só com CSS

Dica que aparece acima do botão no hover e no foco, lida de um atributo data-tip.

- **Quando usar:** Botões só com ícone, atalhos, explicações curtas.
- **Atenção:** Texto em content: nem sempre é lido por leitores de tela. Em produção, duplique a dica num aria-label ou aria-describedby.
- **Suporte:** Todos os navegadores.

```html
<button class="fx-tip" data-tip="Copiado para a área de transferência">Copiar</button>
```

```css
.fx-tip {
  position: relative;
  padding: 12px 24px;
  border: 1px solid #3f3f46;
  border-radius: 10px;
  background: #18181b;
  color: #e4e4e7;
  font: inherit;
  cursor: pointer;
}
.fx-tip::after {
  content: attr(data-tip);
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  width: max-content;
  max-width: 200px;
  padding: 6px 10px;
  border-radius: 8px;
  background: #fafafa;
  color: #18181b;
  font-size: 13px;
  opacity: 0;
  translate: -50% 4px;
  pointer-events: none;
  transition: opacity .2s, translate .2s;
}
.fx-tip:hover::after,
.fx-tip:focus-visible::after {
  opacity: 1;
  translate: -50% 0;
}
```

### Faixa infinita (marquee)

Itens passando sem parar, com as pontas esmaecidas. Para no hover.

- **Quando usar:** Logos de clientes, tecnologias que você usa, avisos.
- **Atenção:** O conteúdo é repetido duas vezes e a faixa anda exatamente metade (mais meio gap). A cópia tem aria-hidden para não ser lida duas vezes.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-marquee">
  <div class="fx-marquee-trilho">
    <span>React</span><span>CSS</span><span>Node</span><span>Figma</span><span>Git</span>
    <span aria-hidden="true">React</span><span aria-hidden="true">CSS</span><span aria-hidden="true">Node</span><span aria-hidden="true">Figma</span><span aria-hidden="true">Git</span>
  </div>
</div>
```

```css
.fx-marquee {
  width: 100%;
  overflow: hidden;
  -webkit-mask: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
  mask: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
}
.fx-marquee-trilho {
  display: flex;
  gap: 12px;
  width: max-content;
  animation: fx-marquee 12s linear infinite;
}
.fx-marquee span {
  padding: 10px 18px;
  border-radius: 999px;
  background: #27272a;
  color: #e4e4e7;
  font-weight: 600;
}
.fx-marquee:hover .fx-marquee-trilho { animation-play-state: paused; }
@keyframes fx-marquee {
  to { transform: translateX(calc(-50% - 6px)); }
}
```

### Abas com indicador deslizante

O fundo branco desliza até a aba escolhida. Usa rádios e o seletor :has(), sem JS.

- **Quando usar:** Alternar entre visões (mensal/anual, lista/grade), filtros.
- **Atenção:** Os rádios ficam invisíveis mas funcionam com as setas do teclado. Para conteúdo em painéis, use :has() também para mostrar o painel certo.
- **Suporte:** Todos os navegadores atuais (:has() chegou ao Firefox na versão 121).

```html
<div class="fx-tabs">
  <label><input type="radio" name="fx-aba" checked> Mensal</label>
  <label><input type="radio" name="fx-aba"> Anual</label>
  <label><input type="radio" name="fx-aba"> Vitalício</label>
</div>
```

```css
.fx-tabs {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 280px;
  padding: 4px;
  border-radius: 12px;
  background: #27272a;
}
.fx-tabs::before {
  content: "";
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc((100% - 8px) / 3);
  border-radius: 9px;
  background: #fafafa;
  transition: transform .3s cubic-bezier(.3, 1.3, .6, 1);
}
.fx-tabs:has(label:nth-child(2) input:checked)::before { transform: translateX(100%); }
.fx-tabs:has(label:nth-child(3) input:checked)::before { transform: translateX(200%); }
.fx-tabs label {
  position: relative;
  padding: 10px 0;
  border-radius: 9px;
  color: #a1a1aa;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
  transition: color .3s;
}
.fx-tabs label:has(input:checked) { color: #18181b; }
.fx-tabs label:has(input:focus-visible) { outline: 2px solid #22d3ee; }
.fx-tabs input { position: absolute; opacity: 0; pointer-events: none; }
```

### Modal com entrada suave

O <dialog> nativo abre com zoom e esmaecimento, e o fundo da página fica desfocado.

- **Quando usar:** Confirmações, formulários curtos, detalhes de um item.
- **Atenção:** @starting-style define o estado de onde a animação de entrada parte. O dialog nativo já prende o foco e fecha com Esc.
- **Suporte:** Todos os navegadores atuais. A animação de saída só no Chrome e Edge.

```html
<button class="fx-dlg-abrir">Abrir modal</button>
<dialog class="fx-dlg">
  <p>Modal nativo com fundo desfocado. Feche com o botão ou com Esc.</p>
  <button class="fx-dlg-fechar">Fechar</button>
</dialog>
```

```css
.fx-dlg-abrir,
.fx-dlg-fechar {
  padding: 12px 24px;
  border: 0;
  border-radius: 10px;
  background: #22d3ee;
  color: #083344;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.fx-dlg {
  max-width: 300px;
  padding: 24px;
  border: 0;
  border-radius: 16px;
  background: #18181b;
  color: #e4e4e7;
  opacity: 0;
  transform: scale(.95);
  transition: opacity .25s, transform .25s, overlay .25s allow-discrete, display .25s allow-discrete;
}
.fx-dlg[open] { opacity: 1; transform: none; }
@starting-style {
  .fx-dlg[open] { opacity: 0; transform: scale(.95); }
}
.fx-dlg::backdrop {
  background: rgb(0 0 0 / .4);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}
.fx-dlg p { margin: 0 0 16px; }
```

```js
document.querySelectorAll('.fx-dlg-abrir').forEach((btn) => {
  const dlg = btn.nextElementSibling;
  btn.addEventListener('click', () => dlg.showModal());
  dlg.querySelector('.fx-dlg-fechar').addEventListener('click', () => dlg.close());
});
```

---

## CSS moderno

Recursos novos da plataforma: View Transitions, container queries, color-mix, clip-path.

### View Transitions

O navegador anima sozinho os elementos de uma posição para outra quando o DOM muda.

- **Quando usar:** Reordenar listas, filtrar grades, trocar de página em SPA, expandir um cartão.
- **Atenção:** Cada elemento animado precisa de um view-transition-name único na página. Sem suporte, a mudança acontece sem animação (o if cobre isso).
- **Suporte:** Chrome, Edge, Safari 18+ e Firefox 144+.

```html
<div class="fx-vt">
  <div class="fx-vt-grade">
    <span style="view-transition-name: fx-vt-1; background: #a3e635">1</span>
    <span style="view-transition-name: fx-vt-2; background: #22d3ee">2</span>
    <span style="view-transition-name: fx-vt-3; background: #facc15">3</span>
    <span style="view-transition-name: fx-vt-4; background: #f472b6">4</span>
  </div>
  <button class="fx-vt-btn">Embaralhar</button>
</div>
```

```css
.fx-vt {
  display: grid;
  justify-items: center;
  gap: 16px;
}
.fx-vt-grade {
  display: grid;
  grid-template-columns: repeat(4, 48px);
  gap: 8px;
}
.fx-vt-grade span {
  display: grid;
  place-items: center;
  height: 48px;
  border-radius: 10px;
  color: #0b0b0b;
  font-weight: 800;
}
.fx-vt-btn {
  padding: 10px 22px;
  border: 1px solid #3f3f46;
  border-radius: 10px;
  background: #18181b;
  color: #e4e4e7;
  font: inherit;
  cursor: pointer;
}
```

```js
document.querySelectorAll('.fx-vt').forEach((vt) => {
  const grade = vt.querySelector('.fx-vt-grade');
  const embaralhar = () => {
    const itens = [...grade.children].sort(() => Math.random() - 0.5);
    grade.append(...itens);
  };
  vt.querySelector('.fx-vt-btn').addEventListener('click', () => {
    if (!document.startViewTransition) return embaralhar();
    document.startViewTransition(embaralhar);
  });
});
```

### Container queries

O cartão muda de layout conforme a largura do contêiner, não da tela. Arraste o canto inferior direito.

- **Quando usar:** Componentes reaproveitados em lugares de larguras diferentes (barra lateral, grade, modal).
- **Atenção:** Um elemento não consulta a si mesmo: o container-type fica no pai (.fx-cq-wrap) e as regras, nos filhos.
- **Suporte:** Todos os navegadores atuais.

```html
<div class="fx-cq-wrap">
  <div class="fx-cq">
    <div class="fx-cq-img"></div>
    <div>
      <strong>Cartão adaptável</strong>
      <p>Arraste o canto para redimensionar.</p>
    </div>
  </div>
</div>
```

```css
.fx-cq-wrap {
  container-type: inline-size;
  width: 200px;
  min-width: 150px;
  max-width: 100%;
  padding: 10px;
  overflow: hidden;
  resize: horizontal;
  border: 1px dashed #52525b;
  border-radius: 12px;
}
.fx-cq { display: grid; gap: 10px; color: #e4e4e7; }
.fx-cq-img {
  height: 56px;
  border-radius: 10px;
  background: linear-gradient(135deg, #22d3ee, #a3e635);
}
.fx-cq p { margin: 4px 0 0; color: #a1a1aa; font-size: 13px; }
@container (min-width: 250px) {
  .fx-cq { grid-template-columns: 80px 1fr; align-items: center; }
  .fx-cq-img { height: 80px; }
}
```

### Revelação com clip-path

Uma segunda camada é revelada por um círculo que cresce a partir do centro.

- **Quando usar:** Troca de imagem antes/depois, botões, transição de tema claro/escuro.
- **Atenção:** clip-path só anima entre formas do mesmo tipo (circle para circle, polygon com o mesmo número de pontos).
- **Suporte:** Todos os navegadores.

```html
<div class="fx-clip">
  <span>Passe o mouse</span>
  <span class="fx-clip-topo" aria-hidden="true">Revelado!</span>
</div>
```

```css
.fx-clip {
  display: grid;
  width: 240px;
  height: 130px;
  overflow: hidden;
  border-radius: 16px;
  font-size: 22px;
  font-weight: 800;
}
.fx-clip span {
  grid-area: 1 / 1;
  display: grid;
  place-items: center;
}
.fx-clip span:first-child { background: #27272a; color: #e4e4e7; }
.fx-clip-topo {
  background: #facc15;
  color: #1c1917;
  clip-path: circle(0% at 50% 50%);
  transition: clip-path .5s cubic-bezier(.2, .8, .2, 1);
}
.fx-clip:hover .fx-clip-topo { clip-path: circle(75% at 50% 50%); }
```

### Inversão com mix-blend-mode

Um círculo branco em modo difference inverte as cores do que passa por baixo. Passe o mouse para movê-lo.

- **Quando usar:** Cursores personalizados, títulos sobre imagens, efeitos de portfólio criativo.
- **Atenção:** isolation: isolate limita a mistura ao contêiner. Animar elementos com blend o tempo todo pesa no celular: aqui ele só se move no hover.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-blend">
  <p>Mistura</p>
  <span class="fx-blend-bola"></span>
</div>
```

```css
.fx-blend {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background: #fafafa;
}
.fx-blend p {
  margin: 0;
  color: #0a0a0a;
  font-size: 48px;
  font-weight: 900;
}
.fx-blend-bola {
  position: absolute;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: #fafafa;
  mix-blend-mode: difference;
  transform: translateX(-110px);
  transition: transform 1.2s cubic-bezier(.6, 0, .2, 1);
}
.fx-blend:hover .fx-blend-bola { transform: translateX(110px); }
```

### Paleta com color-mix()

Cinco tons gerados a partir de uma única cor. Escolha outra cor no seletor.

- **Quando usar:** Temas personalizáveis, estados de hover/ativo derivados da cor da marca.
- **Atenção:** Misturar em oklch dá tons mais uniformes que em srgb. Um tema inteiro pode depender de uma só variável --c.
- **Suporte:** Todos os navegadores atuais.

```html
<div class="fx-mix">
  <input type="color" value="#0ea5e9" aria-label="Cor base">
  <div class="fx-mix-tons"><span></span><span></span><span></span><span></span><span></span></div>
</div>
```

```css
.fx-mix {
  --c: #0ea5e9;
  display: grid;
  justify-items: center;
  gap: 14px;
}
.fx-mix input {
  width: 64px;
  height: 40px;
  border: 0;
  background: none;
  cursor: pointer;
}
.fx-mix-tons { display: flex; gap: 6px; }
.fx-mix-tons span { width: 40px; height: 40px; border-radius: 8px; }
.fx-mix-tons span:nth-child(1) { background: color-mix(in oklch, var(--c), white 70%); }
.fx-mix-tons span:nth-child(2) { background: color-mix(in oklch, var(--c), white 35%); }
.fx-mix-tons span:nth-child(3) { background: var(--c); }
.fx-mix-tons span:nth-child(4) { background: color-mix(in oklch, var(--c), black 30%); }
.fx-mix-tons span:nth-child(5) { background: color-mix(in oklch, var(--c), black 60%); }
```

```js
document.querySelectorAll('.fx-mix input').forEach((input) => {
  input.addEventListener('input', () => {
    input.closest('.fx-mix').style.setProperty('--c', input.value);
  });
});
```

### Cursor que segue com atraso

Um anel substitui o cursor e o persegue suavemente (interpolação a cada quadro).

- **Quando usar:** Portfólios criativos, áreas de destaque. Use numa área, não no site todo.
- **Atenção:** O requestAnimationFrame para quando o anel alcança o mouse, para não gastar bateria. Em telas de toque não há cursor: o efeito simplesmente não aparece.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-cursor-area">
  <span class="fx-cursor"></span>
  Mova o mouse aqui
</div>
```

```css
.fx-cursor-area {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  color: #71717a;
  cursor: none;
}
.fx-cursor {
  position: absolute;
  top: 0;
  left: 0;
  width: 32px;
  height: 32px;
  margin: -16px 0 0 -16px;
  border: 2px solid #facc15;
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  transition: opacity .2s;
}
```

```js
document.querySelectorAll('.fx-cursor-area').forEach((area) => {
  const anel = area.querySelector('.fx-cursor');
  let x = 0, y = 0, alvoX = 0, alvoY = 0, quadro = 0;
  const seguir = () => {
    x += (alvoX - x) * 0.18;
    y += (alvoY - y) * 0.18;
    anel.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    const longe = Math.abs(alvoX - x) + Math.abs(alvoY - y) > 0.1;
    quadro = longe ? requestAnimationFrame(seguir) : 0;
  };
  area.addEventListener('pointermove', (e) => {
    const r = area.getBoundingClientRect();
    alvoX = e.clientX - r.left;
    alvoY = e.clientY - r.top;
    anel.style.opacity = 1;
    if (!quadro) quadro = requestAnimationFrame(seguir);
  });
  area.addEventListener('pointerleave', () => { anel.style.opacity = 0; });
});
```

---

## Princípios de animação

Os 12 princípios de Frank Thomas e Ollie Johnston (The Illusion of Life, 1981), adaptados para interface.

### 1. Comprimir e esticar (squash and stretch)

A bola estica enquanto cai rápido e achata ao bater no chão. A deformação dá peso e elasticidade.

- **Quando usar:** Botões e ícones que "quicam" ao serem clicados, bolinhas de carregamento, mascotes. Em UI, use deformação pequena (5% a 15%).
- **Atenção:** Conserve o volume: se aumenta a largura, diminui a altura na mesma proporção. O transform-origin na base mantém a bola encostada no chão ao achatar.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-squash">
  <span class="fx-squash-bola"></span>
  <span class="fx-squash-chao"></span>
</div>
```

```css
.fx-squash {
  position: relative;
  width: 160px;
  height: 170px;
}
.fx-squash-bola {
  position: absolute;
  top: 0;
  left: 50%;
  width: 44px;
  height: 44px;
  margin-left: -22px;
  border-radius: 50%;
  background: #f472b6;
  transform-origin: 50% 100%;
  animation: fx-squash 1s infinite;
}
.fx-squash-chao {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: #3f3f46;
}
@keyframes fx-squash {
  0% {
    transform: translateY(0) scale(1, 1);
    animation-timing-function: cubic-bezier(.5, 0, 1, .5); /* acelera caindo */
  }
  45% { transform: translateY(120px) scale(.85, 1.15); }  /* estica */
  50% { transform: translateY(124px) scale(1.35, .65); }  /* achata no chão */
  55% {
    transform: translateY(120px) scale(.85, 1.15);
    animation-timing-function: cubic-bezier(0, .5, .5, 1); /* desacelera subindo */
  }
  100% { transform: translateY(0) scale(1, 1); }
}
```

### 2. Antecipação (anticipation)

Antes de disparar, o bloco recua e se encolhe, como quem toma impulso. No botão, a seta recua antes de avançar.

- **Quando usar:** Botões de enviar, ícones de "próximo", transições de saída. Prepara o olho para o movimento principal.
- **Atenção:** Em UI, a antecipação precisa ser curta (menos de 150 ms) e só no hover. Atrasar a resposta a um clique para "antecipar" deixa o app lento.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-antecipa">
  <div class="fx-antecipa-pista"><span></span></div>
  <button class="fx-antecipa-btn">Enviar <span aria-hidden="true">→</span></button>
</div>
```

```css
.fx-antecipa {
  display: grid;
  justify-items: center;
  gap: 24px;
}
.fx-antecipa-pista {
  position: relative;
  width: 240px;
  height: 40px;
}
.fx-antecipa-pista span {
  position: absolute;
  top: 0;
  left: 20px;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #facc15;
  animation: fx-antecipa 2.4s infinite;
}
@keyframes fx-antecipa {
  0%, 10% { transform: translateX(0) scaleX(1); animation-timing-function: ease-out; }
  30% { transform: translateX(-16px) scaleX(.8); animation-timing-function: cubic-bezier(.7, 0, .3, 1); } /* recua */
  45% { transform: translateX(170px) scaleX(1.15); }                                                    /* dispara */
  52% { transform: translateX(170px) scaleX(1); }
  70% { transform: translateX(170px); opacity: 1; }
  80% { transform: translateX(170px); opacity: 0; }
  81%, 100% { transform: translateX(0); opacity: 0; }
}
.fx-antecipa-btn {
  padding: 12px 26px;
  border: 0;
  border-radius: 10px;
  background: #facc15;
  color: #1c1917;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.fx-antecipa-btn span { display: inline-block; }
.fx-antecipa-btn:hover span,
.fx-antecipa-btn:focus-visible span { animation: fx-antecipa-seta .45s forwards; }
@keyframes fx-antecipa-seta {
  30% { transform: translateX(-5px); }
  100% { transform: translateX(8px); }
}
```

### 3. Encenação (staging)

Ao passar o mouse num cartão, os outros recuam e esmaecem: o olho vai para uma coisa só.

- **Quando usar:** Grades de produtos e projetos, menus, destacar o passo atual de um formulário, modais (o fundo escurece).
- **Atenção:** Usa :has() para reagir ao item em hover sem JS. Não esmaeça demais (fique acima de 0.3 de opacidade): o resto ainda precisa ser legível.
- **Suporte:** Todos os navegadores atuais (:has() no Firefox desde a versão 121).

```html
<div class="fx-palco">
  <span>A</span><span>B</span><span>C</span>
  <span>D</span><span>E</span><span>F</span>
</div>
```

```css
.fx-palco {
  display: grid;
  grid-template-columns: repeat(3, 64px);
  gap: 10px;
}
.fx-palco span {
  display: grid;
  place-items: center;
  height: 64px;
  border-radius: 12px;
  background: #22d3ee;
  color: #083344;
  font-size: 22px;
  font-weight: 800;
  cursor: pointer;
  transition: opacity .3s, transform .3s;
}
.fx-palco:has(span:hover) span:not(:hover) {
  opacity: .3;
  transform: scale(.92);
}
.fx-palco span:hover { transform: scale(1.08); }
```

### 4. Direto e pose a pose

À esquerda, pose a pose: você define as poses-chave em @keyframes e o navegador desenha o meio. À direita, direto (straight ahead): o JS calcula cada quadro a partir do anterior, com gravidade.

- **Quando usar:** Pose a pose para quase tudo em UI (previsível e fácil de ajustar). Direto para física, partículas e movimentos que dependem do que aconteceu antes.
- **Atenção:** A animação direta roda em requestAnimationFrame e não para sozinha. Pare quando o elemento sair da tela e não rode com prefers-reduced-motion (o código já verifica isso).
- **Suporte:** Todos os navegadores.

```html
<div class="fx-poses">
  <figure>
    <div class="fx-poses-palco"><span class="fx-pose"></span></div>
    <figcaption>Pose a pose</figcaption>
  </figure>
  <figure>
    <div class="fx-poses-palco"><span class="fx-direto"></span></div>
    <figcaption>Direto (JS)</figcaption>
  </figure>
</div>
```

```css
.fx-poses {
  display: flex;
  gap: 24px;
}
.fx-poses figure { margin: 0; text-align: center; }
.fx-poses figcaption { margin-top: 8px; color: #a1a1aa; font-size: 13px; }
.fx-poses-palco {
  position: relative;
  width: 110px;
  height: 140px;
  border-bottom: 2px solid #3f3f46;
}
.fx-pose,
.fx-direto {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 32px;
  height: 32px;
  margin-left: -16px;
  border-radius: 8px;
}
.fx-pose {
  background: #a3e635;
  transform-origin: 50% 100%;
  animation: fx-pose 1.6s ease-in-out infinite;
}
/* Cada porcentagem é uma pose-chave; o navegador faz os intermediários */
@keyframes fx-pose {
  0%, 100% { transform: translateY(0) scale(1, 1) rotate(0); }
  15% { transform: translateY(0) scale(1.3, .7) rotate(0); }          /* agacha */
  45% { transform: translateY(-96px) scale(.9, 1.1) rotate(180deg); } /* no alto, girando */
  75% { transform: translateY(0) scale(1.2, .8) rotate(360deg); }     /* pousa */
}
.fx-direto { background: #f472b6; }
```

```js
document.querySelectorAll('.fx-direto').forEach((el) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const chao = 0, gravidade = 0.5;
  let y = -100, vy = 0; // y negativo = acima do chão
  const quadro = () => {
    vy += gravidade;      // cada quadro nasce do anterior
    y += vy;
    if (y > chao) {
      y = chao;
      vy *= -0.72;        // perde energia a cada quique
      if (Math.abs(vy) < 1.2) { y = -100; vy = 0; } // recomeça
    }
    el.style.transform = 'translateY(' + y + 'px)';
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
});
```

### 5. Continuidade e sobreposição (follow through)

As linhas chegam com pequenos atrasos e passam um pouco do ponto antes de assentar, como cabelo e roupa que continuam se mexendo quando o corpo para.

- **Quando usar:** Entrada de cartões e listas, gavetas laterais, menus que abrem. Faz a interface parecer feita de partes com peso.
- **Atenção:** O "passar do ponto" vem da curva cubic-bezier(.34, 1.56, .64, 1), cujo valor acima de 1 cria o excesso. A sobreposição vem do animation-delay crescente.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-follow">
  <i></i><i></i><i></i>
</div>
```

```css
.fx-follow {
  display: grid;
  gap: 8px;
  width: 200px;
}
.fx-follow i {
  display: block;
  height: 22px;
  border-radius: 6px;
  background: #22d3ee;
  animation: fx-follow 2.4s cubic-bezier(.34, 1.56, .64, 1) infinite;
}
.fx-follow i:nth-child(2) { width: 80%; animation-delay: .07s; }
.fx-follow i:nth-child(3) { width: 60%; animation-delay: .14s; }
@keyframes fx-follow {
  0% { transform: translateX(-160px); opacity: 0; }
  35%, 75% { transform: none; opacity: 1; }
  100% { transform: translateX(160px); opacity: 0; }
}
```

### 6. Aceleração e desaceleração (slow in, slow out)

A mesma viagem com quatro curvas de tempo. Nada no mundo real começa ou para de uma vez, como faz o linear.

- **Quando usar:** ease-out para o que entra na tela (chega rápido e assenta), ease-in para o que sai, ease-in-out para o que muda de lugar. linear só para rotação contínua e barras de progresso.
- **Atenção:** O ease padrão do CSS é fraco. Curvas mais marcadas, como cubic-bezier(.2, .8, .2, 1), dão um ar mais profissional. Teste curvas em cubic-bezier.com.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-easing">
  <div style="--e: linear"><small>linear</small><span></span></div>
  <div style="--e: ease-in"><small>ease-in</small><span></span></div>
  <div style="--e: ease-out"><small>ease-out</small><span></span></div>
  <div style="--e: ease-in-out"><small>ease-in-out</small><span></span></div>
</div>
```

```css
.fx-easing {
  display: grid;
  gap: 12px;
  width: 260px;
}
.fx-easing div {
  display: grid;
  grid-template-columns: 84px 1fr;
  align-items: center;
  border-bottom: 1px solid #27272a;
}
.fx-easing small { color: #a1a1aa; font-size: 13px; }
.fx-easing span {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #a3e635;
  animation: fx-easing 1.6s var(--e) infinite alternate;
}
@keyframes fx-easing {
  to { transform: translateX(150px); }
}
```

### 7. Arcos (arcs)

O objeto viaja por uma curva, não em linha reta, como tudo que é lançado ou movido por um braço.

- **Quando usar:** Item indo para o carrinho, ícone voando para uma pasta, notificação entrando de lado, cartas sendo distribuídas.
- **Atenção:** offset-path com path() usa coordenadas em pixels do contêiner. O SVG tracejado é só para mostrar o caminho; tire no seu projeto.
- **Suporte:** Todos os navegadores atuais (offset-path no Safari desde a versão 16).

```html
<div class="fx-arco">
  <svg viewBox="0 0 220 120" aria-hidden="true"><path d="M 15 105 Q 110 -25 205 105" /></svg>
  <span></span>
</div>
```

```css
.fx-arco {
  position: relative;
  width: 220px;
  height: 120px;
}
.fx-arco svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke: #3f3f46;
  stroke-width: 2;
  stroke-dasharray: 4 6;
}
.fx-arco span {
  position: absolute;
  top: 0;
  left: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fb923c;
  offset-path: path("M 15 105 Q 110 -25 205 105");
  offset-rotate: 0deg;
  animation: fx-arco 1.8s ease-in-out infinite alternate;
}
@keyframes fx-arco {
  from { offset-distance: 0%; }
  to { offset-distance: 100%; }
}
```

### 8. Ação secundária (secondary action)

Clique no sino: a ação principal é o número que salta; o sino balançando é a ação secundária, que reforça a primeira sem competir com ela.

- **Quando usar:** Notificações, curtidas, adicionar ao carrinho (o número sobe e o ícone do carrinho chacoalha), envio de mensagem.
- **Atenção:** A secundária precisa ser mais fraca que a principal. Se as duas gritam, o usuário não sabe para onde olhar. O JS remove e devolve a classe para a animação repetir a cada clique.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-sino-wrap">
  <button class="fx-sino" aria-label="Notificações">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.5L4 16h16l-2-3.5V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0" /></svg>
    <span class="fx-sino-num" aria-live="polite">3</span>
  </button>
  <small>Clique no sino</small>
</div>
```

```css
.fx-sino-wrap {
  display: grid;
  justify-items: center;
  gap: 10px;
  color: #a1a1aa;
}
.fx-sino {
  position: relative;
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border: 0;
  border-radius: 50%;
  background: #27272a;
  color: #facc15;
  cursor: pointer;
}
.fx-sino svg {
  width: 32px;
  height: 32px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linejoin: round;
  transform-origin: 50% 12%;
}
.fx-sino-num {
  position: absolute;
  top: 10px;
  right: 8px;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: #ef4444;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  line-height: 22px;
}
.fx-sino.tocou .fx-sino-num { animation: fx-sino-num .4s cubic-bezier(.3, 1.8, .6, 1); }
.fx-sino.tocou svg { animation: fx-sino .8s ease-in-out .05s; }
@keyframes fx-sino-num {
  from { transform: scale(.3); }
}
@keyframes fx-sino {
  20% { transform: rotate(16deg); }
  40% { transform: rotate(-12deg); }
  60% { transform: rotate(8deg); }
  80% { transform: rotate(-4deg); }
}
```

```js
document.querySelectorAll('.fx-sino').forEach((btn) => {
  const num = btn.querySelector('.fx-sino-num');
  btn.addEventListener('click', () => {
    num.textContent = Number(num.textContent) + 1;
    btn.classList.remove('tocou');
    void btn.offsetWidth; // reinicia a animação
    btn.classList.add('tocou');
  });
});
```

### 9. Tempo (timing)

O mesmo movimento com três durações. Passe o mouse: o rápido parece leve, o lento parece pesado.

- **Quando usar:** Microinterações (hover, toggle): 100 a 200 ms. Elementos que entram ou saem: 200 a 400 ms. Mudanças grandes de tela: 400 a 600 ms. Acima disso, o usuário espera.
- **Atenção:** Coisas maiores e mais "pesadas" pedem mais tempo; coisas pequenas, menos. Na dúvida, mais rápido: animação lenta demais é a reclamação mais comum.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-tempo">
  <div><small>150 ms</small><span style="--t: 150ms"></span></div>
  <div><small>400 ms</small><span style="--t: 400ms"></span></div>
  <div><small>1000 ms</small><span style="--t: 1000ms"></span></div>
  <p>Passe o mouse aqui</p>
</div>
```

```css
.fx-tempo {
  display: grid;
  gap: 12px;
  width: 260px;
  padding: 12px;
  border: 1px dashed #3f3f46;
  border-radius: 12px;
}
.fx-tempo div {
  display: grid;
  grid-template-columns: 64px 1fr;
  align-items: center;
}
.fx-tempo small { color: #a1a1aa; font-size: 13px; }
.fx-tempo span {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: #22d3ee;
  transition: transform var(--t) cubic-bezier(.2, .8, .2, 1);
}
.fx-tempo:hover span { transform: translateX(140px); }
.fx-tempo p { margin: 0; color: #71717a; font-size: 13px; text-align: center; }
```

### 10. Exagero (feedback exagerado)

Clique em Entrar: o campo treme como alguém balançando a cabeça. Um simples contorno vermelho passaria despercebido; o exagero faz o erro ser sentido.

- **Quando usar:** Senha errada, código inválido, ação bloqueada; no lado positivo, curtida que "estoura" e confete de conquista.
- **Atenção:** Exagere no movimento, não na duração (menos de 0.5 s). A mensagem de erro em texto continua obrigatória: o tremor não é lido por leitores de tela e some com prefers-reduced-motion.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-erro">
  <div class="fx-erro-linha">
    <input type="password" placeholder="Senha" aria-label="Senha" aria-describedby="fx-erro-msg">
    <button>Entrar</button>
  </div>
  <p id="fx-erro-msg" class="fx-erro-msg" aria-live="polite"></p>
</div>
```

```css
.fx-erro { display: grid; gap: 8px; }
.fx-erro-linha { display: flex; gap: 8px; }
.fx-erro input {
  width: 150px;
  padding: 12px;
  border: 2px solid #3f3f46;
  border-radius: 10px;
  background: #18181b;
  color: #e4e4e7;
  font: inherit;
}
.fx-erro button {
  padding: 12px 18px;
  border: 0;
  border-radius: 10px;
  background: #e4e4e7;
  color: #18181b;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.fx-erro.errou input {
  border-color: #ef4444;
  animation: fx-tremor .45s cubic-bezier(.36, .07, .19, .97);
}
.fx-erro-msg { min-height: 1.5em; margin: 0; color: #f87171; font-size: 14px; }
@keyframes fx-tremor {
  10%, 90% { transform: translateX(-2px); }
  20%, 80% { transform: translateX(4px); }
  30%, 50%, 70% { transform: translateX(-8px); }
  40%, 60% { transform: translateX(8px); }
}
```

```js
document.querySelectorAll('.fx-erro').forEach((caixa) => {
  const msg = caixa.querySelector('.fx-erro-msg');
  caixa.querySelector('button').addEventListener('click', () => {
    caixa.classList.remove('errou');
    void caixa.offsetWidth; // reinicia a animação
    caixa.classList.add('errou');
    msg.textContent = 'Senha incorreta. Tente de novo.';
  });
});
```

### 11. Volume e forma (solid drawing)

Um cubo com luz vindo de cima: o topo é o lado mais claro, a frente é média e as laterais escuras, e a sombra no chão confirma a posição.

- **Quando usar:** Ícones e ilustrações 3D, cartões com inclinação, botões com relevo. Em UI, o princípio vira consistência: uma direção de luz só para todas as sombras da tela.
- **Atenção:** As cores das faces são fixas, então o giro é pequeno (20° a 60°); numa volta inteira, a luz pareceria girar junto com o cubo. É o mais distante dos 12 da realidade de interface.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-cubo">
  <div class="fx-cubo-in">
    <i class="fx-cubo-frente"></i><i class="fx-cubo-tras"></i>
    <i class="fx-cubo-dir"></i><i class="fx-cubo-esq"></i>
    <i class="fx-cubo-topo"></i><i class="fx-cubo-base"></i>
  </div>
  <span class="fx-cubo-sombra"></span>
</div>
```

```css
.fx-cubo {
  display: grid;
  justify-items: center;
  gap: 34px;
  perspective: 600px;
}
.fx-cubo-in {
  position: relative;
  width: 80px;
  height: 80px;
  transform-style: preserve-3d;
  animation: fx-cubo 4s ease-in-out infinite alternate;
}
.fx-cubo-in i {
  position: absolute;
  inset: 0;
  border: 1px solid rgb(0 0 0 / .12);
}
.fx-cubo-frente { background: #f59e0b; transform: translateZ(40px); }
.fx-cubo-tras { background: #b45309; transform: rotateY(180deg) translateZ(40px); }
.fx-cubo-dir { background: #d97706; transform: rotateY(90deg) translateZ(40px); }
.fx-cubo-esq { background: #d97706; transform: rotateY(-90deg) translateZ(40px); }
.fx-cubo-topo { background: #fcd34d; transform: rotateX(90deg) translateZ(40px); }
.fx-cubo-base { background: #78350f; transform: rotateX(-90deg) translateZ(40px); }
.fx-cubo-sombra {
  width: 110px;
  height: 18px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(0 0 0 / .7), transparent);
}
@keyframes fx-cubo {
  from { transform: rotateX(-24deg) rotateY(20deg); }
  to { transform: rotateX(-24deg) rotateY(60deg); }
}
```

### 12. Carisma (appeal)

Formas redondas, proporções simples, um piscar de olhos e olhos que seguem o mouse. Pouca coisa, mas dá vontade de olhar.

- **Quando usar:** Estados vazios, telas de erro, onboarding, mascote do produto, avatar de assistente.
- **Atenção:** Carisma não é enfeite em tudo: guarde para momentos sem tarefa urgente (página vazia, carregamento longo). Numa tela de pagamento, atrapalha.
- **Suporte:** Todos os navegadores.

```html
<div class="fx-carisma">
  <div class="fx-carisma-rosto">
    <span class="fx-olho"><i></i></span>
    <span class="fx-olho"><i></i></span>
    <span class="fx-boca"></span>
  </div>
</div>
```

```css
.fx-carisma {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}
.fx-carisma-rosto {
  position: relative;
  width: 124px;
  height: 112px;
  border-radius: 50% 50% 46% 46%;
  background: #a3e635;
  box-shadow: inset -10px -12px 0 rgb(0 0 0 / .12);
}
.fx-olho {
  position: absolute;
  top: 32px;
  width: 28px;
  height: 32px;
  overflow: hidden;
  border-radius: 50%;
  background: #fff;
  animation: fx-piscar 4s infinite;
}
.fx-olho:nth-child(1) { left: 28px; }
.fx-olho:nth-child(2) { right: 28px; }
.fx-olho i {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 13px;
  height: 13px;
  margin: -6.5px 0 0 -6.5px;
  border-radius: 50%;
  background: #18181b;
  transform: translate(var(--ox, 0px), var(--oy, 0px));
  transition: transform .1s;
}
.fx-boca {
  position: absolute;
  bottom: 22px;
  left: 50%;
  width: 32px;
  height: 14px;
  margin-left: -16px;
  border: 4px solid #18181b;
  border-top: 0;
  border-radius: 0 0 32px 32px;
}
@keyframes fx-piscar {
  0%, 45%, 49%, 100% { transform: scaleY(1); }
  47% { transform: scaleY(.1); }
}
```

```js
document.querySelectorAll('.fx-carisma').forEach((area) => {
  const rosto = area.querySelector('.fx-carisma-rosto');
  area.addEventListener('pointermove', (e) => {
    const r = rosto.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy) || 1;
    const alcance = Math.min(7, dist / 12); // a pupila anda no máximo 7px
    rosto.style.setProperty('--ox', (dx / dist) * alcance + 'px');
    rosto.style.setProperty('--oy', (dy / dist) * alcance + 'px');
  });
  area.addEventListener('pointerleave', () => {
    rosto.style.setProperty('--ox', '0px');
    rosto.style.setProperty('--oy', '0px');
  });
});
```

---

## Onde achar mais

- **MDN Web Docs** (developer.mozilla.org): referência de cada propriedade citada aqui.
- **caniuse.com**: suporte de cada recurso por navegador.
- **web.dev** e **developer.chrome.com/docs/css-ui**: guias de scroll-driven animations, View Transitions e @starting-style.
- **uiverse.io** e **css-tricks.com**: coleções de botões, loaders e efeitos feitos pela comunidade.
- **easings.net** e **cubic-bezier.com**: curvas de animação para trocar o `ease` padrão.
