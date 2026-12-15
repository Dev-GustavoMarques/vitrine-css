# CSS moderno

Recursos novos da plataforma: View Transitions, container queries, color-mix, clip-path.

## View Transitions

id: `view-transitions`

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

## Container queries

id: `container-queries`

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

## Revelação com clip-path

id: `clip-path`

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

## Inversão com mix-blend-mode

id: `mix-blend`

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

## Paleta com color-mix()

id: `color-mix`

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

## Cursor que segue com atraso

id: `cursor-personalizado`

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
