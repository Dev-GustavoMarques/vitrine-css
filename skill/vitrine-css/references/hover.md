# Hover e clique

Respostas ao mouse, ao toque e ao clique. A maioria é só CSS com :hover, :active e transition.

## Elevação com sombra

id: `elevacao`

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

## Sublinhado animado

id: `sublinhado`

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

## Botão com preenchimento

id: `preenchimento`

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

## Reflexo que atravessa

id: `reflexo`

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

## Zoom na imagem com legenda

id: `zoom-imagem`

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

## Borda que acende

id: `borda-brilhante`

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

## Inclinação 3D (tilt)

id: `inclinacao-3d`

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

## Holofote que segue o cursor

id: `holofote`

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

## Botão magnético

id: `magnetico`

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

## Ondulação no clique (ripple)

id: `ondulacao`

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

## Botão que afunda

id: `botao-pressionado`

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

## Seta que desliza

id: `seta-desliza`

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
