# Texto

Degradê, brilho, máquina de escrever, glitch e revelações.

## Texto em degradê

id: `texto-degrade`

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

## Brilho passando no texto

id: `texto-brilho`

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

## Máquina de escrever

id: `maquina-escrever`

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

## Glitch

id: `glitch`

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

## Texto vazado que enche

id: `texto-contorno`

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

## Palavras que sobem

id: `texto-sobe`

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

## Marca-texto animado

id: `marca-texto`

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

## Letreiro neon piscando

id: `letreiro-neon`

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

## Texto embaralhado

id: `texto-embaralhado`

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
