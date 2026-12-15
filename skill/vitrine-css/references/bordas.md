# Bordas e sombras

Bordas em degradê, animadas, neon e sombras realistas.

## Borda em degradê

id: `borda-degrade`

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

## Borda girando

id: `borda-girando`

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

## Sombra em camadas

id: `sombra-camadas`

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

## Neon

id: `neon`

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

## Borda tracejada animada

id: `borda-tracejada`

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

## Sombra colorida

id: `sombra-colorida`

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

## Relevo sutil (luz no topo)

id: `relevo-sutil`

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
