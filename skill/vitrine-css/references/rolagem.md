# Rolagem e entrada

Elementos que surgem ao rolar, barra de progresso e carrossel.

## Surge ao rolar

id: `surge-ao-rolar`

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

## Animação ligada à rolagem

id: `animacao-rolagem`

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

## Barra de progresso da leitura

id: `progresso-leitura`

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

## Entrada escalonada

id: `entrada-escalonada`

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

## Carrossel com scroll-snap

id: `carrossel-snap`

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
