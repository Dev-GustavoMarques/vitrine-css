# Componentes

Switch, cartão que vira, accordion, tooltip, abas e modal.

## Switch (liga/desliga)

id: `switch`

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

## Cartão que vira (flip 3D)

id: `cartao-vira`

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

## Accordion com altura animada

id: `accordion`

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

## Tooltip só com CSS

id: `tooltip`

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

## Faixa infinita (marquee)

id: `faixa-infinita`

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

## Abas com indicador deslizante

id: `abas-has`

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

## Modal com entrada suave

id: `modal-nativo`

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
