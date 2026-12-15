# Fundos e formas

Mesh gradient, aurora, grade, grão e formas orgânicas.

## Mesh gradient

id: `mesh-gradient`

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

## Degradê animado

id: `degrade-animado`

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

## Aurora

id: `aurora`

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

## Grade e pontos

id: `grade-pontos`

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

## Textura de grão

id: `grao`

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

## Forma orgânica (blob)

id: `blob`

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
