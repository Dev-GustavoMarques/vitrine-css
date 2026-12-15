# Vidro e superfícies

Glassmorphism, liquid glass, neumorfismo e outras texturas de material.

## Glassmorphism

id: `glassmorphism`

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

## Liquid glass

id: `liquid-glass`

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

## Barra fixa de vidro

id: `barra-vidro`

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

## Vidro fosco com grão

id: `vidro-fosco`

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

## Neumorfismo

id: `neumorfismo`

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

## Claymorphism

id: `claymorphism`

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
