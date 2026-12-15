import { principios } from './principios.mjs';
// Fonte única dos efeitos. O build gera a galeria (index.html) e o ESTILOS.md a partir daqui.
// Cada efeito usa classes com prefixo próprio (fx-...) para não colidir com os outros.

const RUIDO = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

export const categorias = [
  ['hover', 'Hover e clique', 'Respostas ao mouse, ao toque e ao clique. A maioria é só CSS com :hover, :active e transition.'],
  ['vidro', 'Vidro e superfícies', 'Glassmorphism, liquid glass, neumorfismo e outras texturas de material.'],
  ['bordas', 'Bordas e sombras', 'Bordas em degradê, animadas, neon e sombras realistas.'],
  ['texto', 'Texto', 'Degradê, brilho, máquina de escrever, glitch e revelações.'],
  ['fundos', 'Fundos e formas', 'Mesh gradient, aurora, grade, grão e formas orgânicas.'],
  ['rolagem', 'Rolagem e entrada', 'Elementos que surgem ao rolar, barra de progresso e carrossel.'],
  ['carregando', 'Carregamento', 'Spinners, skeleton e barras de progresso.'],
  ['componentes', 'Componentes', 'Switch, cartão que vira, accordion, tooltip, abas e modal.'],
  ['moderno', 'CSS moderno', 'Recursos novos da plataforma: View Transitions, container queries, color-mix, clip-path.'],
  ['principios', 'Princípios de animação', 'Os 12 princípios de Frank Thomas e Ollie Johnston (The Illusion of Life, 1981), adaptados para interface.'],
];

export const efeitos = [
  // ───────────── HOVER ─────────────
  {
    id: 'elevacao', cat: 'hover', nome: 'Elevação com sombra',
    desc: 'O cartão sobe alguns pixels e a sombra cresce, dando sensação de profundidade.',
    uso: 'Cartões clicáveis, itens de lista, projetos de portfólio.',
    cuidado: 'Anime só transform e box-shadow. Mexer em top ou margin causa recálculo de layout e trava.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-lift">Passe o mouse</div>`,
    css: `.fx-lift {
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
}`,
  },
  {
    id: 'sublinhado', cat: 'hover', nome: 'Sublinhado animado',
    desc: 'Uma linha cresce da esquerda para a direita embaixo do link.',
    uso: 'Links de menu e links dentro de texto.',
    cuidado: 'Para crescer a partir do centro, troque a posição para 50% 100%. Funciona em textos de várias linhas, ao contrário da versão com ::after.',
    suporte: 'Todos os navegadores.',
    html: `<a class="fx-underline" href="#">Link com sublinhado</a>`,
    css: `.fx-underline {
  color: #f9fafb;
  font-size: 22px;
  text-decoration: none;
  background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat;
  transition: background-size .3s ease;
}
.fx-underline:hover,
.fx-underline:focus-visible {
  background-size: 100% 2px;
}`,
  },
  {
    id: 'preenchimento', cat: 'hover', nome: 'Botão com preenchimento',
    desc: 'A cor entra deslizando por dentro do botão contornado e sai pelo outro lado.',
    uso: 'Botões secundários e chamadas para ação.',
    cuidado: 'O isolation: isolate mantém o ::before atrás do texto sem precisar mexer no z-index de mais nada.',
    suporte: 'Todos os navegadores.',
    html: `<button class="fx-fill">Enviar mensagem</button>`,
    css: `.fx-fill {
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
}`,
  },
  {
    id: 'reflexo', cat: 'hover', nome: 'Reflexo que atravessa',
    desc: 'Uma faixa de luz inclinada cruza o botão quando o mouse passa.',
    uso: 'Botão principal, selo de plano "Pro", banners.',
    cuidado: 'Use em um ou dois elementos por tela. Repetido em tudo, vira ruído.',
    suporte: 'Todos os navegadores.',
    html: `<button class="fx-shine">Assinar agora</button>`,
    css: `.fx-shine {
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
.fx-shine:hover::after { left: 125%; }`,
  },
  {
    id: 'zoom-imagem', cat: 'hover', nome: 'Zoom na imagem com legenda',
    desc: 'A imagem aumenta dentro da moldura e a legenda sobe por baixo.',
    uso: 'Galerias, capas de projetos, cards de produto.',
    cuidado: 'No seu projeto, troque a div .fx-zoom-img por <img> com object-fit: cover. A moldura precisa de overflow: hidden.',
    suporte: 'Todos os navegadores.',
    html: `<figure class="fx-zoom">
  <div class="fx-zoom-img"></div>
  <figcaption>Pôr do sol</figcaption>
</figure>`,
    css: `.fx-zoom {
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
.fx-zoom:hover figcaption { transform: none; }`,
  },
  {
    id: 'borda-brilhante', cat: 'hover', nome: 'Borda que acende',
    desc: 'A borda muda de cor e ganha um halo luminoso.',
    uso: 'Cartões em tema escuro, campos em foco, planos de preço.',
    cuidado: 'O halo some em fundo claro. Em tema claro, prefira uma sombra colorida mais escura.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-glow">Cartão com brilho</div>`,
    css: `.fx-glow {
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
}`,
  },
  {
    id: 'inclinacao-3d', cat: 'hover', nome: 'Inclinação 3D (tilt)',
    desc: 'O cartão gira em 3D seguindo a posição do mouse, e o texto flutua à frente.',
    uso: 'Cartão de destaque, capa de projeto, cartão de crédito em landing page.',
    cuidado: 'Limite o ângulo (aqui, 10° para cada lado). Em celular não há mouse, então o cartão fica parado, o que é aceitável.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-tilt"><span>Inclinação 3D</span></div>`,
    css: `.fx-tilt {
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
.fx-tilt span { transform: translateZ(40px); }`,
    js: `document.querySelectorAll('.fx-tilt').forEach((el) => {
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
});`,
  },
  {
    id: 'holofote', cat: 'hover', nome: 'Holofote que segue o cursor',
    desc: 'Uma luz suave acompanha o mouse por dentro do cartão.',
    uso: 'Grades de cartões em tema escuro (estilo landing page de produto).',
    cuidado: 'O JS só atualiza duas variáveis CSS; o desenho fica todo no CSS. Para aplicar em vários cartões ao mesmo tempo, escute o pointermove no contêiner.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-spot">
  <h4>Holofote</h4>
  <p>Mova o mouse sobre o cartão.</p>
</div>`,
    css: `.fx-spot {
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
.fx-spot p { margin: 0; color: #a1a1aa; }`,
    js: `document.querySelectorAll('.fx-spot').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', e.clientX - r.left + 'px');
    el.style.setProperty('--y', e.clientY - r.top + 'px');
  });
});`,
  },
  {
    id: 'magnetico', cat: 'hover', nome: 'Botão magnético',
    desc: 'O botão é puxado na direção do cursor e volta com suavidade.',
    uso: 'Um único botão de destaque (contato, "começar").',
    cuidado: 'Mantenha a força baixa (0.3 a 0.4). Mais que isso, o botão foge do clique.',
    suporte: 'Todos os navegadores.',
    html: `<button class="fx-magnet">Magnético</button>`,
    css: `.fx-magnet {
  padding: 16px 36px;
  border: 0;
  border-radius: 999px;
  background: #f472b6;
  color: #1f0a14;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: transform .2s ease-out;
}`,
    js: `document.querySelectorAll('.fx-magnet').forEach((el) => {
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
});`,
  },
  {
    id: 'ondulacao', cat: 'hover', nome: 'Ondulação no clique (ripple)',
    desc: 'Uma onda circular nasce no ponto exato do clique.',
    uso: 'Botões e itens de lista, estilo Material Design.',
    cuidado: 'O span criado é removido depois de 600 ms para não acumular elementos.',
    suporte: 'Todos os navegadores.',
    html: `<button class="fx-ripple">Clique aqui</button>`,
    css: `.fx-ripple {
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
}`,
    js: `document.querySelectorAll('.fx-ripple').forEach((btn) => {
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
});`,
  },
  {
    id: 'botao-pressionado', cat: 'hover', nome: 'Botão que afunda',
    desc: 'O botão tem uma "base" sólida e desce até ela quando é pressionado.',
    uso: 'Jogos, interfaces divertidas, botões de ação física.',
    cuidado: 'A transição curta (80 ms) é proposital: clique precisa de resposta imediata.',
    suporte: 'Todos os navegadores.',
    html: `<button class="fx-press">Pressione</button>`,
    css: `.fx-press {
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
}`,
  },
  {
    id: 'seta-desliza', cat: 'hover', nome: 'Seta que desliza',
    desc: 'O ícone ao lado do texto avança um pouco no hover, indicando direção.',
    uso: 'Links "ver mais", "ver projeto", botões de próximo passo.',
    cuidado: 'A seta tem aria-hidden para o leitor de tela não ler "seta para a direita".',
    suporte: 'Todos os navegadores.',
    html: `<a class="fx-arrow" href="#">Ver projeto <span aria-hidden="true">→</span></a>`,
    css: `.fx-arrow {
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
.fx-arrow:focus-visible span { transform: translateX(6px); }`,
  },

  // ───────────── VIDRO ─────────────
  {
    id: 'glassmorphism', cat: 'vidro', nome: 'Glassmorphism',
    desc: 'Painel semitransparente que desfoca o que está atrás dele.',
    uso: 'Cartões e menus sobre fundos coloridos ou fotos.',
    cuidado: 'Só funciona se houver algo colorido atrás; sobre fundo liso parece um cinza qualquer. backdrop-filter pesa na GPU: evite dezenas de painéis na mesma tela e nunca anime o blur.',
    suporte: 'Todos os navegadores atuais (Safari precisa do prefixo -webkit-, já incluído).',
    html: `<div class="fx-glass-bg">
  <div class="fx-glass">
    <strong>Glassmorphism</strong>
    <span>backdrop-filter: blur()</span>
  </div>
</div>`,
    css: `.fx-glass-bg {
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
.fx-glass span { font-size: 13px; opacity: .75; }`,
  },
  {
    id: 'liquid-glass', cat: 'vidro', nome: 'Liquid glass',
    desc: 'Vidro que entorta o fundo como uma lente de água, com reflexo nas bordas. Usa um filtro SVG de distorção dentro do backdrop-filter.',
    uso: 'Botões flutuantes, barras de navegação e controles sobre imagens, no estilo do visual "Liquid Glass" da Apple.',
    cuidado: 'A distorção só aparece no Chrome e no Edge. No Safari e no Firefox o url() do backdrop-filter não é aplicado e sobra um vidro simples com reflexo, o que é uma degradação aceitável. Mude scale no feDisplacementMap para mais ou menos distorção.',
    suporte: 'Distorção: Chrome e Edge. Vidro simples: demais navegadores.',
    html: `<div class="fx-liquid-bg">
  <div class="fx-liquid">Liquid glass</div>
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <filter id="fx-liquid-filtro" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="ruido" />
      <feGaussianBlur in="ruido" stdDeviation="2" result="suave" />
      <feDisplacementMap in="SourceGraphic" in2="suave" scale="70" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </svg>
</div>`,
    css: `.fx-liquid-bg {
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
}`,
  },
  {
    id: 'barra-vidro', cat: 'vidro', nome: 'Barra fixa de vidro',
    desc: 'Cabeçalho grudado no topo que desfoca o conteúdo que passa por baixo ao rolar.',
    uso: 'Navbar de sites e apps. Role a caixa para ver.',
    cuidado: 'Em página normal, troque a caixa com rolagem pela própria página: o position: sticky continua igual.',
    suporte: 'Todos os navegadores atuais.',
    html: `<div class="fx-nav-box">
  <header class="fx-nav">Marca <span>Menu</span></header>
  <div class="fx-nav-conteudo">
    <p>Role esta caixa</p>
    <div></div><div></div><div></div><div></div><div></div>
  </div>
</div>`,
    css: `.fx-nav-box {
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
.fx-nav-conteudo div:nth-of-type(3n) { background: #facc15; }`,
  },
  {
    id: 'vidro-fosco', cat: 'vidro', nome: 'Vidro fosco com grão',
    desc: 'Vidro mais opaco, com uma textura de ruído que imita vidro jateado.',
    uso: 'Quando o glassmorphism comum parece "limpo" demais ou o texto perde contraste.',
    cuidado: 'O ruído é um SVG em data URI, sem baixar imagem. O grão também esconde as faixas (banding) que aparecem em degradês desfocados.',
    suporte: 'Todos os navegadores atuais.',
    html: `<div class="fx-frost-bg">
  <div class="fx-frost">Vidro fosco</div>
</div>`,
    css: `.fx-frost-bg {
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
  background: url("${RUIDO}"), rgb(255 255 255 / .14);
  background-blend-mode: overlay;
  -webkit-backdrop-filter: blur(24px);
  backdrop-filter: blur(24px);
}`,
  },
  {
    id: 'neumorfismo', cat: 'vidro', nome: 'Neumorfismo',
    desc: 'O botão parece moldado no próprio fundo, com uma sombra clara e uma escura. Ao clicar, afunda.',
    uso: 'Controles de app de música, painéis de casa inteligente, calculadoras.',
    cuidado: 'Contraste baixo por natureza: ruim para botões importantes e para quem enxerga pouco. O fundo do botão precisa ser igual ao da página.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-neu-bg">
  <button class="fx-neu">Neumorfismo</button>
</div>`,
    css: `.fx-neu-bg {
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
}`,
  },
  {
    id: 'claymorphism', cat: 'vidro', nome: 'Claymorphism',
    desc: 'Aparência de massinha: cantos bem redondos, sombras internas e uma sombra externa macia.',
    uso: 'Interfaces lúdicas, apps infantis, ilustrações 3D.',
    cuidado: 'Funciona melhor com cores pastel e bordas grandes (24px ou mais).',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-clay-bg">
  <div class="fx-clay">Claymorphism</div>
</div>`,
    css: `.fx-clay-bg {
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
}`,
  },

  // ───────────── BORDAS ─────────────
  {
    id: 'borda-degrade', cat: 'bordas', nome: 'Borda em degradê',
    desc: 'Borda com degradê e cantos arredondados, usando duas camadas de fundo.',
    uso: 'Cartões de destaque, plano recomendado, avatar.',
    cuidado: 'border-image não respeita border-radius; por isso a técnica usa padding-box e border-box. O primeiro fundo precisa ser opaco.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-gborder">Borda em degradê</div>`,
    css: `.fx-gborder {
  padding: 24px 36px;
  border: 2px solid transparent;
  border-radius: 16px;
  color: #f4f4f5;
  font-weight: 600;
  background:
    linear-gradient(#111, #111) padding-box,
    linear-gradient(135deg, #f472b6, #facc15, #22d3ee) border-box;
}`,
  },
  {
    id: 'borda-girando', cat: 'bordas', nome: 'Borda girando',
    desc: 'Um degradê cônico gira em volta do cartão. O @property permite animar o ângulo.',
    uso: 'Item selecionado, cartão "novo", carregamento de algo importante.',
    cuidado: 'Sem @property o navegador não sabe interpolar o ângulo e a borda fica parada (cai bem como reserva).',
    suporte: 'Todos os navegadores atuais (@property chegou ao Firefox na versão 128).',
    html: `<div class="fx-spin">Borda animada</div>`,
    css: `@property --fx-angulo {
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
}`,
  },
  {
    id: 'sombra-camadas', cat: 'bordas', nome: 'Sombra em camadas',
    desc: 'Cinco sombras pequenas somadas, mais naturais que uma sombra grande e borrada.',
    uso: 'Cartões, modais e menus em tema claro.',
    cuidado: 'Dobre o deslocamento e o desfoque a cada camada (1, 2, 4, 8, 16). Para sombras coloridas, use a cor do fundo escurecida em vez de preto.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-layers-bg">
  <div class="fx-layers">Sombra em camadas</div>
</div>`,
    css: `.fx-layers-bg {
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
}`,
  },
  {
    id: 'neon', cat: 'bordas', nome: 'Neon',
    desc: 'Várias sombras da mesma cor, de perto e de longe, simulando um tubo de neon.',
    uso: 'Temas retrô, jogos, eventos noturnos.',
    cuidado: 'Precisa de fundo escuro. Use uma cor só; neon de várias cores vira carnaval.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-neon">NEON</div>`,
    css: `.fx-neon {
  padding: 18px 34px;
  border: 2px solid #f0abfc;
  border-radius: 12px;
  color: #fdf4ff;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: .1em;
  text-shadow: 0 0 4px #fff, 0 0 12px #e879f9, 0 0 24px #d946ef;
  box-shadow: 0 0 6px #f0abfc, 0 0 18px #d946ef, inset 0 0 12px #d946ef;
}`,
  },
  {
    id: 'borda-tracejada', cat: 'bordas', nome: 'Borda tracejada animada',
    desc: 'Tracejado que corre em volta do elemento ("formigas marchando").',
    uso: 'Área de soltar arquivos, seleção ativa, elemento sendo editado.',
    cuidado: 'Feita com quatro degradês, um para cada lado. Não acompanha border-radius.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-ants">Solte o arquivo aqui</div>`,
    css: `.fx-ants {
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
}`,
  },
  {
    id: 'sombra-colorida', cat: 'bordas', nome: 'Sombra colorida',
    desc: 'Uma cópia desfocada do próprio fundo fica atrás do elemento, como um brilho da mesma cor.',
    uso: 'Botões e cartões com degradê, capas de álbum.',
    cuidado: 'O pai precisa de isolation: isolate (o .fx-cshadow-wrap), senão o z-index: -1 joga o brilho para trás do fundo da página.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-cshadow-wrap">
  <div class="fx-cshadow">Sombra colorida</div>
</div>`,
    css: `.fx-cshadow-wrap { isolation: isolate; }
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
}`,
  },
  {
    id: 'relevo-sutil', cat: 'bordas', nome: 'Relevo sutil (luz no topo)',
    desc: 'Uma linha clara de 1px no topo e uma escura embaixo, como luz batendo de cima.',
    uso: 'Cartões e botões em tema escuro. É o detalhe que faz interfaces escuras parecerem caras.',
    cuidado: 'Mantenha a opacidade baixa (.08 a .15). Forte demais parece borda.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-inner">Cartão com relevo</div>`,
    css: `.fx-inner {
  padding: 26px 36px;
  border-radius: 14px;
  background: linear-gradient(#27272a, #18181b);
  color: #e4e4e7;
  font-weight: 600;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .12),
    inset 0 -1px 0 rgb(0 0 0 / .4),
    0 10px 24px -10px rgb(0 0 0 / .8);
}`,
  },

  // ───────────── TEXTO ─────────────
  {
    id: 'texto-degrade', cat: 'texto', nome: 'Texto em degradê',
    desc: 'O degradê do fundo aparece só dentro das letras.',
    uso: 'Títulos de destaque, números grandes.',
    cuidado: 'Ao selecionar o texto ou sem suporte a background-clip, ele pode sumir. Teste o contraste da cor mais clara do degradê.',
    suporte: 'Todos os navegadores (prefixo -webkit- incluído).',
    html: `<h3 class="fx-gtext">Texto em degradê</h3>`,
    css: `.fx-gtext {
  margin: 0;
  font-size: 34px;
  font-weight: 800;
  line-height: 1.1;
  text-align: center;
  background: linear-gradient(90deg, #facc15, #fb923c, #f472b6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`,
  },
  {
    id: 'texto-brilho', cat: 'texto', nome: 'Brilho passando no texto',
    desc: 'Uma faixa de luz atravessa as letras sem parar.',
    uso: 'Indicação de "carregando" em texto, "deslize para desbloquear".',
    cuidado: 'Animação contínua chama atenção: use só onde o usuário está esperando algo.',
    suporte: 'Todos os navegadores.',
    html: `<p class="fx-shimmer">Carregando conteúdo</p>`,
    css: `.fx-shimmer {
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
}`,
  },
  {
    id: 'maquina-escrever', cat: 'texto', nome: 'Máquina de escrever',
    desc: 'O texto aparece letra por letra, com cursor piscando, e depois apaga.',
    uso: 'Frase de apresentação no topo de um portfólio.',
    cuidado: 'Só CSS: exige fonte monoespaçada e o número de steps() igual ao de caracteres (aqui, 16). Para textos variáveis, use JS.',
    suporte: 'Todos os navegadores.',
    html: `<p class="fx-type">Olá, eu sou dev.</p>`,
    css: `.fx-type {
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
@keyframes fx-caret { 50% { border-color: transparent; } }`,
  },
  {
    id: 'glitch', cat: 'texto', nome: 'Glitch',
    desc: 'Duas cópias coloridas do texto, recortadas em fatias que pulam, imitando sinal com defeito.',
    uso: 'Temas tecnológicos, jogos, páginas de erro 404.',
    cuidado: 'O texto precisa estar repetido em data-text. Pisca bastante: evite em textos longos e respeite prefers-reduced-motion.',
    suporte: 'Todos os navegadores.',
    html: `<p class="fx-glitch" data-text="GLITCH">GLITCH</p>`,
    css: `.fx-glitch {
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
}`,
  },
  {
    id: 'texto-contorno', cat: 'texto', nome: 'Texto vazado que enche',
    desc: 'Só o contorno das letras aparece; no hover, a cor preenche da esquerda para a direita.',
    uso: 'Títulos grandes de seção, números decorativos.',
    cuidado: 'Contorno fino em texto pequeno fica ilegível. Use a partir de uns 40px.',
    suporte: 'Todos os navegadores (-webkit-text-stroke é aceito por todos).',
    html: `<p class="fx-stroke">Contorno</p>`,
    css: `.fx-stroke {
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
.fx-stroke:hover { background-size: 100% 100%; }`,
  },
  {
    id: 'texto-sobe', cat: 'texto', nome: 'Palavras que sobem',
    desc: 'Cada palavra sai de baixo de uma máscara, uma após a outra.',
    uso: 'Título principal de landing page, abertura de seção.',
    cuidado: 'Aqui roda em loop para a demonstração; no site, rode uma vez (sem infinite) quando a seção aparecer.',
    suporte: 'Todos os navegadores.',
    html: `<p class="fx-rise">
  <span><span>Texto</span></span>
  <span><span>que</span></span>
  <span><span>sobe</span></span>
</p>`,
    css: `.fx-rise {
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
}`,
  },
  {
    id: 'marca-texto', cat: 'texto', nome: 'Marca-texto animado',
    desc: 'Um traço de marca-texto passa por baixo de uma frase quando o mouse entra.',
    uso: 'Destacar a frase principal de um parágrafo, citações.',
    cuidado: 'Funciona em frases que quebram em várias linhas, porque é um fundo e não um pseudo-elemento.',
    suporte: 'Todos os navegadores.',
    html: `<p class="fx-mark">Passe o mouse para <mark>destacar a frase importante</mark> do parágrafo.</p>`,
    css: `.fx-mark {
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
.fx-mark:hover mark { background-size: 100% 40%; }`,
  },
  {
    id: 'letreiro-neon', cat: 'texto', nome: 'Letreiro neon piscando',
    desc: 'Texto com brilho de neon que falha de vez em quando, como letreiro velho.',
    uso: 'Temas noturnos, bares, eventos, jogos.',
    cuidado: 'Piscadas rápidas podem incomodar pessoas fotossensíveis. Mantenha poucas falhas e desligue com prefers-reduced-motion.',
    suporte: 'Todos os navegadores.',
    html: `<p class="fx-flicker">Aberto</p>`,
    css: `.fx-flicker {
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
}`,
  },
  {
    id: 'texto-embaralhado', cat: 'texto', nome: 'Texto embaralhado',
    desc: 'As letras viram caracteres aleatórios e vão se acertando da esquerda para a direita.',
    uso: 'Menus de tema hacker/tecnológico, títulos que reagem ao hover.',
    cuidado: 'O aria-label guarda o texto real para leitores de tela, que não devem ler a bagunça.',
    suporte: 'Todos os navegadores.',
    html: `<p class="fx-scramble" data-text="Passe o mouse" aria-label="Passe o mouse">Passe o mouse</p>`,
    css: `.fx-scramble {
  margin: 0;
  color: #22d3ee;
  font: 700 24px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  cursor: default;
}`,
    js: `const fxLetras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';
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
});`,
  },

  // ───────────── FUNDOS ─────────────
  {
    id: 'mesh-gradient', cat: 'fundos', nome: 'Mesh gradient',
    desc: 'Vários degradês radiais sobrepostos formam manchas de cor que se misturam.',
    uso: 'Fundo de hero, capas, fundo atrás de painéis de vidro.',
    cuidado: 'Gere combinações em sites como csshero.org/mesher ou ajuste as posições (at X% Y%) à mão.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-mesh"></div>`,
    css: `.fx-mesh {
  width: 100%;
  height: 100%;
  background:
    radial-gradient(at 20% 20%, #f472b6 0, transparent 50%),
    radial-gradient(at 80% 10%, #facc15 0, transparent 45%),
    radial-gradient(at 70% 80%, #22d3ee 0, transparent 50%),
    radial-gradient(at 10% 90%, #a3e635 0, transparent 45%),
    #0f172a;
}`,
  },
  {
    id: 'degrade-animado', cat: 'fundos', nome: 'Degradê animado',
    desc: 'Um degradê maior que o elemento desliza devagar, trocando as cores.',
    uso: 'Fundo de hero, botões chamativos, telas de login.',
    cuidado: 'Animar background-position repinta a área a cada quadro. Em áreas grandes, prefira mover um elemento com transform.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-agrad">Degradê animado</div>`,
    css: `.fx-agrad {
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
}`,
  },
  {
    id: 'aurora', cat: 'fundos', nome: 'Aurora',
    desc: 'Manchas de luz que flutuam devagar, como aurora boreal.',
    uso: 'Fundo de hero e de páginas de produto em tema escuro.',
    cuidado: 'As manchas são degradês radiais, sem filter: blur(). Animar elementos com blur trava celulares; mover degradês com transform não.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-aurora"><span></span><span></span><span></span></div>`,
    css: `.fx-aurora {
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
}`,
  },
  {
    id: 'grade-pontos', cat: 'fundos', nome: 'Grade e pontos',
    desc: 'Padrões de linhas e pontos feitos só com degradê, com as bordas sumindo por uma máscara.',
    uso: 'Fundo de hero técnico, área de canvas, páginas de documentação.',
    cuidado: 'Mude o tamanho do tile (24px, 18px) para adensar. A máscara radial evita que o padrão termine com corte seco.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-pattern">
  <div class="fx-grid"></div>
  <div class="fx-dots"></div>
</div>`,
    css: `.fx-pattern {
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
}`,
  },
  {
    id: 'grao', cat: 'fundos', nome: 'Textura de grão',
    desc: 'Ruído fino por cima de um degradê, dando aspecto de papel ou filme.',
    uso: 'Fundos com degradê, capas, cartões ilustrativos.',
    cuidado: 'O ruído é um SVG em data URI (sem arquivo extra). O pointer-events: none deixa clicar no que está embaixo.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-grain">Textura de grão</div>`,
    css: `.fx-grain {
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
  background: url("${RUIDO}");
  opacity: .4;
  mix-blend-mode: overlay;
  pointer-events: none;
}`,
  },
  {
    id: 'blob', cat: 'fundos', nome: 'Forma orgânica (blob)',
    desc: 'Uma forma que muda de contorno devagar, animando os oito raios do border-radius.',
    uso: 'Decoração atrás de foto de perfil, ilustração de hero.',
    cuidado: 'Use a sintaxe com barra (a b c d / e f g h) para formas assimétricas. Gere valores em 9elements.github.io/fancy-border-radius.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-blob"></div>`,
    css: `.fx-blob {
  width: 150px;
  aspect-ratio: 1;
  background: linear-gradient(135deg, #f472b6, #fb923c);
  border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%;
  animation: fx-blob 8s ease-in-out infinite;
}
@keyframes fx-blob {
  33% { border-radius: 70% 30% 46% 54% / 30% 29% 71% 70%; }
  66% { border-radius: 28% 72% 40% 60% / 62% 35% 65% 38%; }
}`,
  },

  // ───────────── ROLAGEM ─────────────
  {
    id: 'surge-ao-rolar', cat: 'rolagem', nome: 'Surge ao rolar',
    desc: 'Cada item aparece subindo quando entra na área visível. Usa IntersectionObserver.',
    uso: 'Seções de portfólio, listas de projetos, cartões. Role a caixa para ver.',
    cuidado: 'Na demonstração, root é a caixa com rolagem; numa página normal, use root: null. Para animar só uma vez, troque o toggle por add e chame io.unobserve. Sem JS o conteúdo ficaria invisível: aplique o opacity: 0 só quando o JS carregar (por exemplo, com uma classe .js no html).',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-io-box">
  <p class="fx-io">Item 1</p>
  <p class="fx-io">Item 2</p>
  <p class="fx-io">Item 3</p>
  <p class="fx-io">Item 4</p>
  <p class="fx-io">Item 5</p>
  <p class="fx-io">Item 6</p>
</div>`,
    css: `.fx-io-box {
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
}`,
    js: `document.querySelectorAll('.fx-io-box').forEach((caixa) => {
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => e.target.classList.toggle('is-visible', e.isIntersecting));
  }, { root: caixa, threshold: 0.2 }); // numa página normal: root: null
  caixa.querySelectorAll('.fx-io').forEach((el) => io.observe(el));
});`,
  },
  {
    id: 'animacao-rolagem', cat: 'rolagem', nome: 'Animação ligada à rolagem',
    desc: 'O progresso da animação acompanha a posição de rolagem, sem nenhuma linha de JS (animation-timeline: view()).',
    uso: 'Revelar cartões, efeito parallax, imagens que crescem ao rolar. Role a caixa para ver.',
    cuidado: 'O animation-timeline precisa vir depois do atalho animation, que o zera. O @supports desliga a animação onde não há suporte, deixando os itens visíveis.',
    suporte: 'Chrome, Edge e Safari 26+. Firefox ainda não (os itens aparecem parados).',
    html: `<div class="fx-view-box">
  <div class="fx-view">A</div>
  <div class="fx-view">B</div>
  <div class="fx-view">C</div>
  <div class="fx-view">D</div>
  <div class="fx-view">E</div>
  <div class="fx-view">F</div>
</div>`,
    css: `.fx-view-box {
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
}`,
  },
  {
    id: 'progresso-leitura', cat: 'rolagem', nome: 'Barra de progresso da leitura',
    desc: 'Uma barra no topo cresce conforme a rolagem, só com CSS (animation-timeline: scroll()).',
    uso: 'Artigos, posts de blog, documentação longa. Role a caixa para ver.',
    cuidado: 'Numa página normal, use scroll(root) e position: fixed. Onde não há suporte, a barra aparece cheia: se preferir escondê-la, use @supports.',
    suporte: 'Chrome, Edge e Safari 26+. Firefox ainda não.',
    html: `<div class="fx-prog-box">
  <div class="fx-prog"></div>
  <p>Role este texto para ver a barra amarela crescer no topo.</p>
  <p>A barra usa uma linha do tempo de rolagem: o início da animação corresponde ao topo e o fim, ao final da caixa.</p>
  <p>Nenhum evento de scroll é escutado em JavaScript, então não há custo de desempenho.</p>
  <p>O mesmo princípio serve para girar um ícone, mudar a cor do cabeçalho ou mover camadas de parallax.</p>
</div>`,
    css: `.fx-prog-box {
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
}`,
  },
  {
    id: 'entrada-escalonada', cat: 'rolagem', nome: 'Entrada escalonada',
    desc: 'Os itens entram um depois do outro, com atraso calculado pela variável --i.',
    uso: 'Listas, menus que abrem, grades de cartões na primeira carga.',
    cuidado: 'Atraso de 50 a 120 ms por item. Mais que isso, a lista parece lenta. Aqui roda em loop só para a demonstração.',
    suporte: 'Todos os navegadores.',
    html: `<ul class="fx-stagger">
  <li style="--i: 0; width: 90%"></li>
  <li style="--i: 1; width: 70%"></li>
  <li style="--i: 2; width: 80%"></li>
  <li style="--i: 3; width: 55%"></li>
</ul>`,
    css: `.fx-stagger {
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
}`,
  },
  {
    id: 'carrossel-snap', cat: 'rolagem', nome: 'Carrossel com scroll-snap',
    desc: 'Rolagem lateral que sempre para com um cartão centralizado, sem biblioteca.',
    uso: 'Galerias, depoimentos, cartões no celular. Arraste para o lado.',
    cuidado: 'No computador, inclua botões Anterior/Próximo que chamem scrollIntoView; nem todo mundo rola na horizontal com o mouse.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-snap">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>
</div>`,
    css: `.fx-snap {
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
.fx-snap div:nth-child(2n) { background: #22d3ee; }`,
  },

  // ───────────── CARREGAMENTO ─────────────
  {
    id: 'spinner', cat: 'carregando', nome: 'Spinner em anel',
    desc: 'Anel com cauda em degradê, feito com conic-gradient e uma máscara que fura o centro.',
    uso: 'Carregamento de botão, de página ou de seção.',
    cuidado: 'role="status" e aria-label avisam leitores de tela. Mude 7px/6px na máscara para engrossar o anel.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-spinner" role="status" aria-label="Carregando"></div>`,
    css: `.fx-spinner {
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
}`,
  },
  {
    id: 'tres-pontos', cat: 'carregando', nome: 'Três pontos pulando',
    desc: 'Três bolinhas que pulam em sequência.',
    uso: '"Digitando..." em chat, carregamento curto.',
    cuidado: 'O atraso de cada ponto é que cria a onda; mantenha os três com a mesma duração.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-dots3" role="status" aria-label="Carregando">
  <span></span><span></span><span></span>
</div>`,
    css: `.fx-dots3 { display: flex; gap: 8px; }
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
}`,
  },
  {
    id: 'skeleton', cat: 'carregando', nome: 'Skeleton com brilho',
    desc: 'Blocos cinza no formato do conteúdo que vai chegar, com um brilho passando.',
    uso: 'Listas, perfis e cartões carregando dados de uma API.',
    cuidado: 'Faça o esqueleto com o mesmo tamanho do conteúdo real, para a página não pular quando os dados chegarem.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-skel" aria-busy="true">
  <div class="fx-skel-avatar"></div>
  <div class="fx-skel-linhas"><i></i><i></i><i></i></div>
</div>`,
    css: `.fx-skel { display: flex; gap: 14px; width: 260px; }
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
}`,
  },
  {
    id: 'pulso', cat: 'carregando', nome: 'Pulso "ao vivo"',
    desc: 'Um ponto com uma onda que se expande e some, como radar.',
    uso: 'Indicador "ao vivo", "online", notificação nova.',
    cuidado: 'A onda é um ::after com a mesma cor do ponto (background: inherit).',
    suporte: 'Todos os navegadores.',
    html: `<span class="fx-live"><span class="fx-pulse"></span> Ao vivo</span>`,
    css: `.fx-live {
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
}`,
  },
  {
    id: 'barra-indeterminada', cat: 'carregando', nome: 'Barra indeterminada',
    desc: 'Um trecho de cor corre de um lado para o outro quando não se sabe quanto falta.',
    uso: 'Carregamento no topo da página, envio de formulário.',
    cuidado: 'Quando souber a porcentagem, troque por uma barra real (<progress> ou largura em %).',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-indet" role="progressbar" aria-label="Carregando"></div>`,
    css: `.fx-indet {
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
}`,
  },
  {
    id: 'barra-listrada', cat: 'carregando', nome: 'Barra listrada',
    desc: 'Barra de progresso com listras diagonais que andam.',
    uso: 'Upload, download, etapas em andamento.',
    cuidado: 'O deslocamento de 28.28px é o período da listra a 45° (20px ÷ seno de 45°); outro valor faz a listra "pular".',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-stripes"><div style="width: 65%"></div></div>`,
    css: `.fx-stripes {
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
}`,
  },

  // ───────────── COMPONENTES ─────────────
  {
    id: 'switch', cat: 'componentes', nome: 'Switch (liga/desliga)',
    desc: 'Checkbox nativo redesenhado como interruptor, com uma bolinha que quica ao mudar.',
    uso: 'Configurações, tema claro/escuro, ativar notificações.',
    cuidado: 'Por ser um input de verdade, já funciona com teclado (espaço) e com leitor de tela. role="switch" faz o leitor dizer "ligado/desligado".',
    suporte: 'Todos os navegadores.',
    html: `<label class="fx-switch">
  <input type="checkbox" role="switch" checked> Notificações
</label>`,
    css: `.fx-switch {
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
.fx-switch input:focus-visible { outline: 2px solid #22d3ee; outline-offset: 3px; }`,
  },
  {
    id: 'cartao-vira', cat: 'componentes', nome: 'Cartão que vira (flip 3D)',
    desc: 'Frente e verso; o cartão gira 180° no hover ou no foco do teclado.',
    uso: 'Flashcards, cartões de equipe (foto na frente, bio atrás), jogos da memória.',
    cuidado: 'Em celular não há hover: troque por uma classe adicionada no clique. Com centenas de cartões, o 3D pesa no iPhone.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-flip" tabindex="0">
  <div class="fx-flip-in">
    <div class="fx-flip-frente">Frente</div>
    <div class="fx-flip-verso">Verso</div>
  </div>
</div>`,
    css: `.fx-flip {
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
.fx-flip-verso { background: #0ea5e9; color: #fff; transform: rotateY(180deg); }`,
  },
  {
    id: 'accordion', cat: 'componentes', nome: 'Accordion com altura animada',
    desc: 'O <details> nativo abre e fecha com transição de altura, sem JavaScript.',
    uso: 'FAQ, filtros, seções recolhíveis.',
    cuidado: 'interpolate-size: allow-keywords é o que permite animar até height: auto. Onde não há suporte, abre sem animação, mas funciona.',
    suporte: 'Animação: Chrome e Edge 131+. Abrir/fechar: todos.',
    html: `<details class="fx-acc">
  <summary>Como funciona?</summary>
  <p>O conteúdo abre com transição de altura usando só CSS e o elemento details nativo.</p>
</details>`,
    css: `.fx-acc {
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
.fx-acc p { margin: 0; padding: 0 16px 16px; color: #9ca3af; }`,
  },
  {
    id: 'tooltip', cat: 'componentes', nome: 'Tooltip só com CSS',
    desc: 'Dica que aparece acima do botão no hover e no foco, lida de um atributo data-tip.',
    uso: 'Botões só com ícone, atalhos, explicações curtas.',
    cuidado: 'Texto em content: nem sempre é lido por leitores de tela. Em produção, duplique a dica num aria-label ou aria-describedby.',
    suporte: 'Todos os navegadores.',
    html: `<button class="fx-tip" data-tip="Copiado para a área de transferência">Copiar</button>`,
    css: `.fx-tip {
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
}`,
  },
  {
    id: 'faixa-infinita', cat: 'componentes', nome: 'Faixa infinita (marquee)',
    desc: 'Itens passando sem parar, com as pontas esmaecidas. Para no hover.',
    uso: 'Logos de clientes, tecnologias que você usa, avisos.',
    cuidado: 'O conteúdo é repetido duas vezes e a faixa anda exatamente metade (mais meio gap). A cópia tem aria-hidden para não ser lida duas vezes.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-marquee">
  <div class="fx-marquee-trilho">
    <span>React</span><span>CSS</span><span>Node</span><span>Figma</span><span>Git</span>
    <span aria-hidden="true">React</span><span aria-hidden="true">CSS</span><span aria-hidden="true">Node</span><span aria-hidden="true">Figma</span><span aria-hidden="true">Git</span>
  </div>
</div>`,
    css: `.fx-marquee {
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
}`,
  },
  {
    id: 'abas-has', cat: 'componentes', nome: 'Abas com indicador deslizante',
    desc: 'O fundo branco desliza até a aba escolhida. Usa rádios e o seletor :has(), sem JS.',
    uso: 'Alternar entre visões (mensal/anual, lista/grade), filtros.',
    cuidado: 'Os rádios ficam invisíveis mas funcionam com as setas do teclado. Para conteúdo em painéis, use :has() também para mostrar o painel certo.',
    suporte: 'Todos os navegadores atuais (:has() chegou ao Firefox na versão 121).',
    html: `<div class="fx-tabs">
  <label><input type="radio" name="fx-aba" checked> Mensal</label>
  <label><input type="radio" name="fx-aba"> Anual</label>
  <label><input type="radio" name="fx-aba"> Vitalício</label>
</div>`,
    css: `.fx-tabs {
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
.fx-tabs input { position: absolute; opacity: 0; pointer-events: none; }`,
  },
  {
    id: 'modal-nativo', cat: 'componentes', nome: 'Modal com entrada suave',
    desc: 'O <dialog> nativo abre com zoom e esmaecimento, e o fundo da página fica desfocado.',
    uso: 'Confirmações, formulários curtos, detalhes de um item.',
    cuidado: '@starting-style define o estado de onde a animação de entrada parte. O dialog nativo já prende o foco e fecha com Esc.',
    suporte: 'Todos os navegadores atuais. A animação de saída só no Chrome e Edge.',
    html: `<button class="fx-dlg-abrir">Abrir modal</button>
<dialog class="fx-dlg">
  <p>Modal nativo com fundo desfocado. Feche com o botão ou com Esc.</p>
  <button class="fx-dlg-fechar">Fechar</button>
</dialog>`,
    css: `.fx-dlg-abrir,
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
.fx-dlg p { margin: 0 0 16px; }`,
    js: `document.querySelectorAll('.fx-dlg-abrir').forEach((btn) => {
  const dlg = btn.nextElementSibling;
  btn.addEventListener('click', () => dlg.showModal());
  dlg.querySelector('.fx-dlg-fechar').addEventListener('click', () => dlg.close());
});`,
  },

  // ───────────── MODERNO ─────────────
  {
    id: 'view-transitions', cat: 'moderno', nome: 'View Transitions',
    desc: 'O navegador anima sozinho os elementos de uma posição para outra quando o DOM muda.',
    uso: 'Reordenar listas, filtrar grades, trocar de página em SPA, expandir um cartão.',
    cuidado: 'Cada elemento animado precisa de um view-transition-name único na página. Sem suporte, a mudança acontece sem animação (o if cobre isso).',
    suporte: 'Chrome, Edge, Safari 18+ e Firefox 144+.',
    html: `<div class="fx-vt">
  <div class="fx-vt-grade">
    <span style="view-transition-name: fx-vt-1; background: #a3e635">1</span>
    <span style="view-transition-name: fx-vt-2; background: #22d3ee">2</span>
    <span style="view-transition-name: fx-vt-3; background: #facc15">3</span>
    <span style="view-transition-name: fx-vt-4; background: #f472b6">4</span>
  </div>
  <button class="fx-vt-btn">Embaralhar</button>
</div>`,
    css: `.fx-vt {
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
}`,
    js: `document.querySelectorAll('.fx-vt').forEach((vt) => {
  const grade = vt.querySelector('.fx-vt-grade');
  const embaralhar = () => {
    const itens = [...grade.children].sort(() => Math.random() - 0.5);
    grade.append(...itens);
  };
  vt.querySelector('.fx-vt-btn').addEventListener('click', () => {
    if (!document.startViewTransition) return embaralhar();
    document.startViewTransition(embaralhar);
  });
});`,
  },
  {
    id: 'container-queries', cat: 'moderno', nome: 'Container queries',
    desc: 'O cartão muda de layout conforme a largura do contêiner, não da tela. Arraste o canto inferior direito.',
    uso: 'Componentes reaproveitados em lugares de larguras diferentes (barra lateral, grade, modal).',
    cuidado: 'Um elemento não consulta a si mesmo: o container-type fica no pai (.fx-cq-wrap) e as regras, nos filhos.',
    suporte: 'Todos os navegadores atuais.',
    html: `<div class="fx-cq-wrap">
  <div class="fx-cq">
    <div class="fx-cq-img"></div>
    <div>
      <strong>Cartão adaptável</strong>
      <p>Arraste o canto para redimensionar.</p>
    </div>
  </div>
</div>`,
    css: `.fx-cq-wrap {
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
}`,
  },
  {
    id: 'clip-path', cat: 'moderno', nome: 'Revelação com clip-path',
    desc: 'Uma segunda camada é revelada por um círculo que cresce a partir do centro.',
    uso: 'Troca de imagem antes/depois, botões, transição de tema claro/escuro.',
    cuidado: 'clip-path só anima entre formas do mesmo tipo (circle para circle, polygon com o mesmo número de pontos).',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-clip">
  <span>Passe o mouse</span>
  <span class="fx-clip-topo" aria-hidden="true">Revelado!</span>
</div>`,
    css: `.fx-clip {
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
.fx-clip:hover .fx-clip-topo { clip-path: circle(75% at 50% 50%); }`,
  },
  {
    id: 'mix-blend', cat: 'moderno', nome: 'Inversão com mix-blend-mode',
    desc: 'Um círculo branco em modo difference inverte as cores do que passa por baixo. Passe o mouse para movê-lo.',
    uso: 'Cursores personalizados, títulos sobre imagens, efeitos de portfólio criativo.',
    cuidado: 'isolation: isolate limita a mistura ao contêiner. Animar elementos com blend o tempo todo pesa no celular: aqui ele só se move no hover.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-blend">
  <p>Mistura</p>
  <span class="fx-blend-bola"></span>
</div>`,
    css: `.fx-blend {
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
.fx-blend:hover .fx-blend-bola { transform: translateX(110px); }`,
  },
  {
    id: 'color-mix', cat: 'moderno', nome: 'Paleta com color-mix()',
    desc: 'Cinco tons gerados a partir de uma única cor. Escolha outra cor no seletor.',
    uso: 'Temas personalizáveis, estados de hover/ativo derivados da cor da marca.',
    cuidado: 'Misturar em oklch dá tons mais uniformes que em srgb. Um tema inteiro pode depender de uma só variável --c.',
    suporte: 'Todos os navegadores atuais.',
    html: `<div class="fx-mix">
  <input type="color" value="#0ea5e9" aria-label="Cor base">
  <div class="fx-mix-tons"><span></span><span></span><span></span><span></span><span></span></div>
</div>`,
    css: `.fx-mix {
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
.fx-mix-tons span:nth-child(5) { background: color-mix(in oklch, var(--c), black 60%); }`,
    js: `document.querySelectorAll('.fx-mix input').forEach((input) => {
  input.addEventListener('input', () => {
    input.closest('.fx-mix').style.setProperty('--c', input.value);
  });
});`,
  },
  {
    id: 'cursor-personalizado', cat: 'moderno', nome: 'Cursor que segue com atraso',
    desc: 'Um anel substitui o cursor e o persegue suavemente (interpolação a cada quadro).',
    uso: 'Portfólios criativos, áreas de destaque. Use numa área, não no site todo.',
    cuidado: 'O requestAnimationFrame para quando o anel alcança o mouse, para não gastar bateria. Em telas de toque não há cursor: o efeito simplesmente não aparece.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-cursor-area">
  <span class="fx-cursor"></span>
  Mova o mouse aqui
</div>`,
    css: `.fx-cursor-area {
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
}`,
    js: `document.querySelectorAll('.fx-cursor-area').forEach((area) => {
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
});`,
  },
  ...principios,
];
