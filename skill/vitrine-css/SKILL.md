---
name: vitrine-css
description: >-
  Catálogo de 76 efeitos de interface prontos em HTML, CSS e JS do Gustavo Marques. Use quando o pedido envolver um efeito visual ou de movimento: hover, glassmorphism, liquid glass, neumorfismo, borda em degradê ou animada, neon, texto em degradê ou glitch, fundo aurora ou mesh, animação ao rolar, spinner ou skeleton, switch, modal, accordion, tooltip, carrossel, ou os 12 princípios da animação (squash and stretch, antecipação, follow through, exagero etc.). Também para "deixe esse botão/cartão mais bonito" ou "adicione uma animação".
---

# Vitrine CSS

Fonte: https://github.com/Dev-GustavoMarques/vitrine-css (galeria interativa e `ESTILOS.md` completo).
Os arquivos desta skill são gerados do repositório. Se um efeito parecer errado ou faltar, avise o Gustavo para atualizar o repositório e reinstalar a skill.

## Como usar

1. Ache o efeito no índice abaixo e leia **só** o arquivo da categoria em `references/`. Não leia todos.
2. Copie o HTML, o CSS e o JS do efeito e adapte ao projeto: troque o prefixo `fx-` pelo padrão de nomes do projeto, troque as cores pelas do projeto (variáveis CSS, se houver), ajuste tamanhos.
3. Em React: `class` vira `className`, `for` vira `htmlFor`, `style="--i: 0"` vira `style={{ '--i': 0 }}`, o CSS vai para o arquivo de estilos e o JS vai num `useEffect` com `ref`, que devolve a função que remove os listeners.
4. Leia o campo **Atenção** e **Suporte** do efeito e passe ao usuário o que for relevante (ex.: "a distorção do liquid glass só aparece no Chrome e no Edge"). Não omita limitações.
5. Se o projeto tiver regras próprias de estilo, elas vêm primeiro; o efeito se adapta ao projeto, não o contrário.

## Regras que valem para todos os efeitos

1. Anime `transform` e `opacity`. Animar `width`, `height`, `top`, `left` ou `margin` faz a página engasgar.
2. Nunca anime elementos com `filter: blur()` ou `backdrop-filter`. Desfoque parado pode; em movimento trava celulares.
3. Inclua sempre o bloco de movimento reduzido no CSS global do projeto, se ainda não existir:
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
4. Hover não existe no celular: o que for essencial também precisa aparecer no `:focus-visible` e no toque. Para hover só onde há mouse: `@media (hover: hover)`.
5. Contraste antes do efeito: texto normal com pelo menos 4.5:1. Vidro, neumorfismo e texto em degradê costumam falhar.
6. Use `@supports` para dar uma versão simples onde o recurso novo não existe.
7. Um ou dois efeitos marcantes por tela. Não empilhe efeitos.

## Índice

### Hover e clique  →  `references/hover.md`

Respostas ao mouse, ao toque e ao clique. A maioria é só CSS com :hover, :active e transition.

- Elevação com sombra: O cartão sobe alguns pixels e a sombra cresce, dando sensação de profundidade
- Sublinhado animado: Uma linha cresce da esquerda para a direita embaixo do link
- Botão com preenchimento: A cor entra deslizando por dentro do botão contornado e sai pelo outro lado
- Reflexo que atravessa: Uma faixa de luz inclinada cruza o botão quando o mouse passa
- Zoom na imagem com legenda: A imagem aumenta dentro da moldura e a legenda sobe por baixo
- Borda que acende: A borda muda de cor e ganha um halo luminoso
- Inclinação 3D (tilt) (usa JS): O cartão gira em 3D seguindo a posição do mouse, e o texto flutua à frente
- Holofote que segue o cursor (usa JS): Uma luz suave acompanha o mouse por dentro do cartão
- Botão magnético (usa JS): O botão é puxado na direção do cursor e volta com suavidade
- Ondulação no clique (ripple) (usa JS): Uma onda circular nasce no ponto exato do clique
- Botão que afunda: O botão tem uma "base" sólida e desce até ela quando é pressionado
- Seta que desliza: O ícone ao lado do texto avança um pouco no hover, indicando direção

### Vidro e superfícies  →  `references/vidro.md`

Glassmorphism, liquid glass, neumorfismo e outras texturas de material.

- Glassmorphism: Painel semitransparente que desfoca o que está atrás dele
- Liquid glass: Vidro que entorta o fundo como uma lente de água, com reflexo nas bordas
- Barra fixa de vidro: Cabeçalho grudado no topo que desfoca o conteúdo que passa por baixo ao rolar
- Vidro fosco com grão: Vidro mais opaco, com uma textura de ruído que imita vidro jateado
- Neumorfismo: O botão parece moldado no próprio fundo, com uma sombra clara e uma escura
- Claymorphism: Aparência de massinha: cantos bem redondos, sombras internas e uma sombra externa macia

### Bordas e sombras  →  `references/bordas.md`

Bordas em degradê, animadas, neon e sombras realistas.

- Borda em degradê: Borda com degradê e cantos arredondados, usando duas camadas de fundo
- Borda girando: Um degradê cônico gira em volta do cartão
- Sombra em camadas: Cinco sombras pequenas somadas, mais naturais que uma sombra grande e borrada
- Neon: Várias sombras da mesma cor, de perto e de longe, simulando um tubo de neon
- Borda tracejada animada: Tracejado que corre em volta do elemento ("formigas marchando")
- Sombra colorida: Uma cópia desfocada do próprio fundo fica atrás do elemento, como um brilho da mesma cor
- Relevo sutil (luz no topo): Uma linha clara de 1px no topo e uma escura embaixo, como luz batendo de cima

### Texto  →  `references/texto.md`

Degradê, brilho, máquina de escrever, glitch e revelações.

- Texto em degradê: O degradê do fundo aparece só dentro das letras
- Brilho passando no texto: Uma faixa de luz atravessa as letras sem parar
- Máquina de escrever: O texto aparece letra por letra, com cursor piscando, e depois apaga
- Glitch: Duas cópias coloridas do texto, recortadas em fatias que pulam, imitando sinal com defeito
- Texto vazado que enche: Só o contorno das letras aparece; no hover, a cor preenche da esquerda para a direita
- Palavras que sobem: Cada palavra sai de baixo de uma máscara, uma após a outra
- Marca-texto animado: Um traço de marca-texto passa por baixo de uma frase quando o mouse entra
- Letreiro neon piscando: Texto com brilho de neon que falha de vez em quando, como letreiro velho
- Texto embaralhado (usa JS): As letras viram caracteres aleatórios e vão se acertando da esquerda para a direita

### Fundos e formas  →  `references/fundos.md`

Mesh gradient, aurora, grade, grão e formas orgânicas.

- Mesh gradient: Vários degradês radiais sobrepostos formam manchas de cor que se misturam
- Degradê animado: Um degradê maior que o elemento desliza devagar, trocando as cores
- Aurora: Manchas de luz que flutuam devagar, como aurora boreal
- Grade e pontos: Padrões de linhas e pontos feitos só com degradê, com as bordas sumindo por uma máscara
- Textura de grão: Ruído fino por cima de um degradê, dando aspecto de papel ou filme
- Forma orgânica (blob): Uma forma que muda de contorno devagar, animando os oito raios do border-radius

### Rolagem e entrada  →  `references/rolagem.md`

Elementos que surgem ao rolar, barra de progresso e carrossel.

- Surge ao rolar (usa JS): Cada item aparece subindo quando entra na área visível
- Animação ligada à rolagem: O progresso da animação acompanha a posição de rolagem, sem nenhuma linha de JS (animation-timeline: view())
- Barra de progresso da leitura: Uma barra no topo cresce conforme a rolagem, só com CSS (animation-timeline: scroll())
- Entrada escalonada: Os itens entram um depois do outro, com atraso calculado pela variável --i
- Carrossel com scroll-snap: Rolagem lateral que sempre para com um cartão centralizado, sem biblioteca

### Carregamento  →  `references/carregando.md`

Spinners, skeleton e barras de progresso.

- Spinner em anel: Anel com cauda em degradê, feito com conic-gradient e uma máscara que fura o centro
- Três pontos pulando: Três bolinhas que pulam em sequência
- Skeleton com brilho: Blocos cinza no formato do conteúdo que vai chegar, com um brilho passando
- Pulso "ao vivo": Um ponto com uma onda que se expande e some, como radar
- Barra indeterminada: Um trecho de cor corre de um lado para o outro quando não se sabe quanto falta
- Barra listrada: Barra de progresso com listras diagonais que andam

### Componentes  →  `references/componentes.md`

Switch, cartão que vira, accordion, tooltip, abas e modal.

- Switch (liga/desliga): Checkbox nativo redesenhado como interruptor, com uma bolinha que quica ao mudar
- Cartão que vira (flip 3D): Frente e verso; o cartão gira 180° no hover ou no foco do teclado
- Accordion com altura animada: O <details> nativo abre e fecha com transição de altura, sem JavaScript
- Tooltip só com CSS: Dica que aparece acima do botão no hover e no foco, lida de um atributo data-tip
- Faixa infinita (marquee): Itens passando sem parar, com as pontas esmaecidas
- Abas com indicador deslizante: O fundo branco desliza até a aba escolhida
- Modal com entrada suave (usa JS): O <dialog> nativo abre com zoom e esmaecimento, e o fundo da página fica desfocado

### CSS moderno  →  `references/moderno.md`

Recursos novos da plataforma: View Transitions, container queries, color-mix, clip-path.

- View Transitions (usa JS): O navegador anima sozinho os elementos de uma posição para outra quando o DOM muda
- Container queries: O cartão muda de layout conforme a largura do contêiner, não da tela
- Revelação com clip-path: Uma segunda camada é revelada por um círculo que cresce a partir do centro
- Inversão com mix-blend-mode: Um círculo branco em modo difference inverte as cores do que passa por baixo
- Paleta com color-mix() (usa JS): Cinco tons gerados a partir de uma única cor
- Cursor que segue com atraso (usa JS): Um anel substitui o cursor e o persegue suavemente (interpolação a cada quadro)

### Princípios de animação  →  `references/principios.md`

Os 12 princípios de Frank Thomas e Ollie Johnston (The Illusion of Life, 1981), adaptados para interface.

- 1. Comprimir e esticar (squash and stretch): A bola estica enquanto cai rápido e achata ao bater no chão
- 2. Antecipação (anticipation): Antes de disparar, o bloco recua e se encolhe, como quem toma impulso
- 3. Encenação (staging): Ao passar o mouse num cartão, os outros recuam e esmaecem: o olho vai para uma coisa só
- 4. Direto e pose a pose (usa JS): À esquerda, pose a pose: você define as poses-chave em @keyframes e o navegador desenha o meio
- 5. Continuidade e sobreposição (follow through): As linhas chegam com pequenos atrasos e passam um pouco do ponto antes de assentar, como cabelo e roupa que continuam se mexendo quando o corpo para
- 6. Aceleração e desaceleração (slow in, slow out): A mesma viagem com quatro curvas de tempo
- 7. Arcos (arcs): O objeto viaja por uma curva, não em linha reta, como tudo que é lançado ou movido por um braço
- 8. Ação secundária (secondary action) (usa JS): Clique no sino: a ação principal é o número que salta; o sino balançando é a ação secundária, que reforça a primeira sem competir com ela
- 9. Tempo (timing): O mesmo movimento com três durações
- 10. Exagero (feedback exagerado) (usa JS): Clique em Entrar: o campo treme como alguém balançando a cabeça
- 11. Volume e forma (solid drawing): Um cubo com luz vindo de cima: o topo é o lado mais claro, a frente é média e as laterais escuras, e a sombra no chão confirma a posição
- 12. Carisma (appeal) (usa JS): Formas redondas, proporções simples, um piscar de olhos e olhos que seguem o mouse
