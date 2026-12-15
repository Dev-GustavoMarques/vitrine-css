// Os 12 princípios da animação (Frank Thomas e Ollie Johnston, "The Illusion of Life", 1981)
// adaptados para interface. Entram no catálogo pela categoria 'principios'.

export const principios = [
  {
    id: 'squash-stretch', cat: 'principios', nome: '1. Comprimir e esticar (squash and stretch)',
    desc: 'A bola estica enquanto cai rápido e achata ao bater no chão. A deformação dá peso e elasticidade.',
    uso: 'Botões e ícones que "quicam" ao serem clicados, bolinhas de carregamento, mascotes. Em UI, use deformação pequena (5% a 15%).',
    cuidado: 'Conserve o volume: se aumenta a largura, diminui a altura na mesma proporção. O transform-origin na base mantém a bola encostada no chão ao achatar.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-squash">
  <span class="fx-squash-bola"></span>
  <span class="fx-squash-chao"></span>
</div>`,
    css: `.fx-squash {
  position: relative;
  width: 160px;
  height: 170px;
}
.fx-squash-bola {
  position: absolute;
  top: 0;
  left: 50%;
  width: 44px;
  height: 44px;
  margin-left: -22px;
  border-radius: 50%;
  background: #f472b6;
  transform-origin: 50% 100%;
  animation: fx-squash 1s infinite;
}
.fx-squash-chao {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: #3f3f46;
}
@keyframes fx-squash {
  0% {
    transform: translateY(0) scale(1, 1);
    animation-timing-function: cubic-bezier(.5, 0, 1, .5); /* acelera caindo */
  }
  45% { transform: translateY(120px) scale(.85, 1.15); }  /* estica */
  50% { transform: translateY(124px) scale(1.35, .65); }  /* achata no chão */
  55% {
    transform: translateY(120px) scale(.85, 1.15);
    animation-timing-function: cubic-bezier(0, .5, .5, 1); /* desacelera subindo */
  }
  100% { transform: translateY(0) scale(1, 1); }
}`,
  },
  {
    id: 'antecipacao', cat: 'principios', nome: '2. Antecipação (anticipation)',
    desc: 'Antes de disparar, o bloco recua e se encolhe, como quem toma impulso. No botão, a seta recua antes de avançar.',
    uso: 'Botões de enviar, ícones de "próximo", transições de saída. Prepara o olho para o movimento principal.',
    cuidado: 'Em UI, a antecipação precisa ser curta (menos de 150 ms) e só no hover. Atrasar a resposta a um clique para "antecipar" deixa o app lento.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-antecipa">
  <div class="fx-antecipa-pista"><span></span></div>
  <button class="fx-antecipa-btn">Enviar <span aria-hidden="true">→</span></button>
</div>`,
    css: `.fx-antecipa {
  display: grid;
  justify-items: center;
  gap: 24px;
}
.fx-antecipa-pista {
  position: relative;
  width: 240px;
  height: 40px;
}
.fx-antecipa-pista span {
  position: absolute;
  top: 0;
  left: 20px;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #facc15;
  animation: fx-antecipa 2.4s infinite;
}
@keyframes fx-antecipa {
  0%, 10% { transform: translateX(0) scaleX(1); animation-timing-function: ease-out; }
  30% { transform: translateX(-16px) scaleX(.8); animation-timing-function: cubic-bezier(.7, 0, .3, 1); } /* recua */
  45% { transform: translateX(170px) scaleX(1.15); }                                                    /* dispara */
  52% { transform: translateX(170px) scaleX(1); }
  70% { transform: translateX(170px); opacity: 1; }
  80% { transform: translateX(170px); opacity: 0; }
  81%, 100% { transform: translateX(0); opacity: 0; }
}
.fx-antecipa-btn {
  padding: 12px 26px;
  border: 0;
  border-radius: 10px;
  background: #facc15;
  color: #1c1917;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.fx-antecipa-btn span { display: inline-block; }
.fx-antecipa-btn:hover span,
.fx-antecipa-btn:focus-visible span { animation: fx-antecipa-seta .45s forwards; }
@keyframes fx-antecipa-seta {
  30% { transform: translateX(-5px); }
  100% { transform: translateX(8px); }
}`,
  },
  {
    id: 'encenacao', cat: 'principios', nome: '3. Encenação (staging)',
    desc: 'Ao passar o mouse num cartão, os outros recuam e esmaecem: o olho vai para uma coisa só.',
    uso: 'Grades de produtos e projetos, menus, destacar o passo atual de um formulário, modais (o fundo escurece).',
    cuidado: 'Usa :has() para reagir ao item em hover sem JS. Não esmaeça demais (fique acima de 0.3 de opacidade): o resto ainda precisa ser legível.',
    suporte: 'Todos os navegadores atuais (:has() no Firefox desde a versão 121).',
    html: `<div class="fx-palco">
  <span>A</span><span>B</span><span>C</span>
  <span>D</span><span>E</span><span>F</span>
</div>`,
    css: `.fx-palco {
  display: grid;
  grid-template-columns: repeat(3, 64px);
  gap: 10px;
}
.fx-palco span {
  display: grid;
  place-items: center;
  height: 64px;
  border-radius: 12px;
  background: #22d3ee;
  color: #083344;
  font-size: 22px;
  font-weight: 800;
  cursor: pointer;
  transition: opacity .3s, transform .3s;
}
.fx-palco:has(span:hover) span:not(:hover) {
  opacity: .3;
  transform: scale(.92);
}
.fx-palco span:hover { transform: scale(1.08); }`,
  },
  {
    id: 'pose-a-pose', cat: 'principios', nome: '4. Direto e pose a pose',
    desc: 'À esquerda, pose a pose: você define as poses-chave em @keyframes e o navegador desenha o meio. À direita, direto (straight ahead): o JS calcula cada quadro a partir do anterior, com gravidade.',
    uso: 'Pose a pose para quase tudo em UI (previsível e fácil de ajustar). Direto para física, partículas e movimentos que dependem do que aconteceu antes.',
    cuidado: 'A animação direta roda em requestAnimationFrame e não para sozinha. Pare quando o elemento sair da tela e não rode com prefers-reduced-motion (o código já verifica isso).',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-poses">
  <figure>
    <div class="fx-poses-palco"><span class="fx-pose"></span></div>
    <figcaption>Pose a pose</figcaption>
  </figure>
  <figure>
    <div class="fx-poses-palco"><span class="fx-direto"></span></div>
    <figcaption>Direto (JS)</figcaption>
  </figure>
</div>`,
    css: `.fx-poses {
  display: flex;
  gap: 24px;
}
.fx-poses figure { margin: 0; text-align: center; }
.fx-poses figcaption { margin-top: 8px; color: #a1a1aa; font-size: 13px; }
.fx-poses-palco {
  position: relative;
  width: 110px;
  height: 140px;
  border-bottom: 2px solid #3f3f46;
}
.fx-pose,
.fx-direto {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 32px;
  height: 32px;
  margin-left: -16px;
  border-radius: 8px;
}
.fx-pose {
  background: #a3e635;
  transform-origin: 50% 100%;
  animation: fx-pose 1.6s ease-in-out infinite;
}
/* Cada porcentagem é uma pose-chave; o navegador faz os intermediários */
@keyframes fx-pose {
  0%, 100% { transform: translateY(0) scale(1, 1) rotate(0); }
  15% { transform: translateY(0) scale(1.3, .7) rotate(0); }          /* agacha */
  45% { transform: translateY(-96px) scale(.9, 1.1) rotate(180deg); } /* no alto, girando */
  75% { transform: translateY(0) scale(1.2, .8) rotate(360deg); }     /* pousa */
}
.fx-direto { background: #f472b6; }`,
    js: `document.querySelectorAll('.fx-direto').forEach((el) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const chao = 0, gravidade = 0.5;
  let y = -100, vy = 0; // y negativo = acima do chão
  const quadro = () => {
    vy += gravidade;      // cada quadro nasce do anterior
    y += vy;
    if (y > chao) {
      y = chao;
      vy *= -0.72;        // perde energia a cada quique
      if (Math.abs(vy) < 1.2) { y = -100; vy = 0; } // recomeça
    }
    el.style.transform = 'translateY(' + y + 'px)';
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
});`,
  },
  {
    id: 'continuidade', cat: 'principios', nome: '5. Continuidade e sobreposição (follow through)',
    desc: 'As linhas chegam com pequenos atrasos e passam um pouco do ponto antes de assentar, como cabelo e roupa que continuam se mexendo quando o corpo para.',
    uso: 'Entrada de cartões e listas, gavetas laterais, menus que abrem. Faz a interface parecer feita de partes com peso.',
    cuidado: 'O "passar do ponto" vem da curva cubic-bezier(.34, 1.56, .64, 1), cujo valor acima de 1 cria o excesso. A sobreposição vem do animation-delay crescente.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-follow">
  <i></i><i></i><i></i>
</div>`,
    css: `.fx-follow {
  display: grid;
  gap: 8px;
  width: 200px;
}
.fx-follow i {
  display: block;
  height: 22px;
  border-radius: 6px;
  background: #22d3ee;
  animation: fx-follow 2.4s cubic-bezier(.34, 1.56, .64, 1) infinite;
}
.fx-follow i:nth-child(2) { width: 80%; animation-delay: .07s; }
.fx-follow i:nth-child(3) { width: 60%; animation-delay: .14s; }
@keyframes fx-follow {
  0% { transform: translateX(-160px); opacity: 0; }
  35%, 75% { transform: none; opacity: 1; }
  100% { transform: translateX(160px); opacity: 0; }
}`,
  },
  {
    id: 'aceleracao', cat: 'principios', nome: '6. Aceleração e desaceleração (slow in, slow out)',
    desc: 'A mesma viagem com quatro curvas de tempo. Nada no mundo real começa ou para de uma vez, como faz o linear.',
    uso: 'ease-out para o que entra na tela (chega rápido e assenta), ease-in para o que sai, ease-in-out para o que muda de lugar. linear só para rotação contínua e barras de progresso.',
    cuidado: 'O ease padrão do CSS é fraco. Curvas mais marcadas, como cubic-bezier(.2, .8, .2, 1), dão um ar mais profissional. Teste curvas em cubic-bezier.com.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-easing">
  <div style="--e: linear"><small>linear</small><span></span></div>
  <div style="--e: ease-in"><small>ease-in</small><span></span></div>
  <div style="--e: ease-out"><small>ease-out</small><span></span></div>
  <div style="--e: ease-in-out"><small>ease-in-out</small><span></span></div>
</div>`,
    css: `.fx-easing {
  display: grid;
  gap: 12px;
  width: 260px;
}
.fx-easing div {
  display: grid;
  grid-template-columns: 84px 1fr;
  align-items: center;
  border-bottom: 1px solid #27272a;
}
.fx-easing small { color: #a1a1aa; font-size: 13px; }
.fx-easing span {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #a3e635;
  animation: fx-easing 1.6s var(--e) infinite alternate;
}
@keyframes fx-easing {
  to { transform: translateX(150px); }
}`,
  },
  {
    id: 'arcos', cat: 'principios', nome: '7. Arcos (arcs)',
    desc: 'O objeto viaja por uma curva, não em linha reta, como tudo que é lançado ou movido por um braço.',
    uso: 'Item indo para o carrinho, ícone voando para uma pasta, notificação entrando de lado, cartas sendo distribuídas.',
    cuidado: 'offset-path com path() usa coordenadas em pixels do contêiner. O SVG tracejado é só para mostrar o caminho; tire no seu projeto.',
    suporte: 'Todos os navegadores atuais (offset-path no Safari desde a versão 16).',
    html: `<div class="fx-arco">
  <svg viewBox="0 0 220 120" aria-hidden="true"><path d="M 15 105 Q 110 -25 205 105" /></svg>
  <span></span>
</div>`,
    css: `.fx-arco {
  position: relative;
  width: 220px;
  height: 120px;
}
.fx-arco svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke: #3f3f46;
  stroke-width: 2;
  stroke-dasharray: 4 6;
}
.fx-arco span {
  position: absolute;
  top: 0;
  left: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fb923c;
  offset-path: path("M 15 105 Q 110 -25 205 105");
  offset-rotate: 0deg;
  animation: fx-arco 1.8s ease-in-out infinite alternate;
}
@keyframes fx-arco {
  from { offset-distance: 0%; }
  to { offset-distance: 100%; }
}`,
  },
  {
    id: 'acao-secundaria', cat: 'principios', nome: '8. Ação secundária (secondary action)',
    desc: 'Clique no sino: a ação principal é o número que salta; o sino balançando é a ação secundária, que reforça a primeira sem competir com ela.',
    uso: 'Notificações, curtidas, adicionar ao carrinho (o número sobe e o ícone do carrinho chacoalha), envio de mensagem.',
    cuidado: 'A secundária precisa ser mais fraca que a principal. Se as duas gritam, o usuário não sabe para onde olhar. O JS remove e devolve a classe para a animação repetir a cada clique.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-sino-wrap">
  <button class="fx-sino" aria-label="Notificações">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.5L4 16h16l-2-3.5V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0" /></svg>
    <span class="fx-sino-num" aria-live="polite">3</span>
  </button>
  <small>Clique no sino</small>
</div>`,
    css: `.fx-sino-wrap {
  display: grid;
  justify-items: center;
  gap: 10px;
  color: #a1a1aa;
}
.fx-sino {
  position: relative;
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border: 0;
  border-radius: 50%;
  background: #27272a;
  color: #facc15;
  cursor: pointer;
}
.fx-sino svg {
  width: 32px;
  height: 32px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linejoin: round;
  transform-origin: 50% 12%;
}
.fx-sino-num {
  position: absolute;
  top: 10px;
  right: 8px;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: #ef4444;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  line-height: 22px;
}
.fx-sino.tocou .fx-sino-num { animation: fx-sino-num .4s cubic-bezier(.3, 1.8, .6, 1); }
.fx-sino.tocou svg { animation: fx-sino .8s ease-in-out .05s; }
@keyframes fx-sino-num {
  from { transform: scale(.3); }
}
@keyframes fx-sino {
  20% { transform: rotate(16deg); }
  40% { transform: rotate(-12deg); }
  60% { transform: rotate(8deg); }
  80% { transform: rotate(-4deg); }
}`,
    js: `document.querySelectorAll('.fx-sino').forEach((btn) => {
  const num = btn.querySelector('.fx-sino-num');
  btn.addEventListener('click', () => {
    num.textContent = Number(num.textContent) + 1;
    btn.classList.remove('tocou');
    void btn.offsetWidth; // reinicia a animação
    btn.classList.add('tocou');
  });
});`,
  },
  {
    id: 'tempo', cat: 'principios', nome: '9. Tempo (timing)',
    desc: 'O mesmo movimento com três durações. Passe o mouse: o rápido parece leve, o lento parece pesado.',
    uso: 'Microinterações (hover, toggle): 100 a 200 ms. Elementos que entram ou saem: 200 a 400 ms. Mudanças grandes de tela: 400 a 600 ms. Acima disso, o usuário espera.',
    cuidado: 'Coisas maiores e mais "pesadas" pedem mais tempo; coisas pequenas, menos. Na dúvida, mais rápido: animação lenta demais é a reclamação mais comum.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-tempo">
  <div><small>150 ms</small><span style="--t: 150ms"></span></div>
  <div><small>400 ms</small><span style="--t: 400ms"></span></div>
  <div><small>1000 ms</small><span style="--t: 1000ms"></span></div>
  <p>Passe o mouse aqui</p>
</div>`,
    css: `.fx-tempo {
  display: grid;
  gap: 12px;
  width: 260px;
  padding: 12px;
  border: 1px dashed #3f3f46;
  border-radius: 12px;
}
.fx-tempo div {
  display: grid;
  grid-template-columns: 64px 1fr;
  align-items: center;
}
.fx-tempo small { color: #a1a1aa; font-size: 13px; }
.fx-tempo span {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: #22d3ee;
  transition: transform var(--t) cubic-bezier(.2, .8, .2, 1);
}
.fx-tempo:hover span { transform: translateX(140px); }
.fx-tempo p { margin: 0; color: #71717a; font-size: 13px; text-align: center; }`,
  },
  {
    id: 'exagero', cat: 'principios', nome: '10. Exagero (feedback exagerado)',
    desc: 'Clique em Entrar: o campo treme como alguém balançando a cabeça. Um simples contorno vermelho passaria despercebido; o exagero faz o erro ser sentido.',
    uso: 'Senha errada, código inválido, ação bloqueada; no lado positivo, curtida que "estoura" e confete de conquista.',
    cuidado: 'Exagere no movimento, não na duração (menos de 0.5 s). A mensagem de erro em texto continua obrigatória: o tremor não é lido por leitores de tela e some com prefers-reduced-motion.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-erro">
  <div class="fx-erro-linha">
    <input type="password" placeholder="Senha" aria-label="Senha" aria-describedby="fx-erro-msg">
    <button>Entrar</button>
  </div>
  <p id="fx-erro-msg" class="fx-erro-msg" aria-live="polite"></p>
</div>`,
    css: `.fx-erro { display: grid; gap: 8px; }
.fx-erro-linha { display: flex; gap: 8px; }
.fx-erro input {
  width: 150px;
  padding: 12px;
  border: 2px solid #3f3f46;
  border-radius: 10px;
  background: #18181b;
  color: #e4e4e7;
  font: inherit;
}
.fx-erro button {
  padding: 12px 18px;
  border: 0;
  border-radius: 10px;
  background: #e4e4e7;
  color: #18181b;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.fx-erro.errou input {
  border-color: #ef4444;
  animation: fx-tremor .45s cubic-bezier(.36, .07, .19, .97);
}
.fx-erro-msg { min-height: 1.5em; margin: 0; color: #f87171; font-size: 14px; }
@keyframes fx-tremor {
  10%, 90% { transform: translateX(-2px); }
  20%, 80% { transform: translateX(4px); }
  30%, 50%, 70% { transform: translateX(-8px); }
  40%, 60% { transform: translateX(8px); }
}`,
    js: `document.querySelectorAll('.fx-erro').forEach((caixa) => {
  const msg = caixa.querySelector('.fx-erro-msg');
  caixa.querySelector('button').addEventListener('click', () => {
    caixa.classList.remove('errou');
    void caixa.offsetWidth; // reinicia a animação
    caixa.classList.add('errou');
    msg.textContent = 'Senha incorreta. Tente de novo.';
  });
});`,
  },
  {
    id: 'volume', cat: 'principios', nome: '11. Volume e forma (solid drawing)',
    desc: 'Um cubo com luz vindo de cima: o topo é o lado mais claro, a frente é média e as laterais escuras, e a sombra no chão confirma a posição.',
    uso: 'Ícones e ilustrações 3D, cartões com inclinação, botões com relevo. Em UI, o princípio vira consistência: uma direção de luz só para todas as sombras da tela.',
    cuidado: 'As cores das faces são fixas, então o giro é pequeno (20° a 60°); numa volta inteira, a luz pareceria girar junto com o cubo. É o mais distante dos 12 da realidade de interface.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-cubo">
  <div class="fx-cubo-in">
    <i class="fx-cubo-frente"></i><i class="fx-cubo-tras"></i>
    <i class="fx-cubo-dir"></i><i class="fx-cubo-esq"></i>
    <i class="fx-cubo-topo"></i><i class="fx-cubo-base"></i>
  </div>
  <span class="fx-cubo-sombra"></span>
</div>`,
    css: `.fx-cubo {
  display: grid;
  justify-items: center;
  gap: 34px;
  perspective: 600px;
}
.fx-cubo-in {
  position: relative;
  width: 80px;
  height: 80px;
  transform-style: preserve-3d;
  animation: fx-cubo 4s ease-in-out infinite alternate;
}
.fx-cubo-in i {
  position: absolute;
  inset: 0;
  border: 1px solid rgb(0 0 0 / .12);
}
.fx-cubo-frente { background: #f59e0b; transform: translateZ(40px); }
.fx-cubo-tras { background: #b45309; transform: rotateY(180deg) translateZ(40px); }
.fx-cubo-dir { background: #d97706; transform: rotateY(90deg) translateZ(40px); }
.fx-cubo-esq { background: #d97706; transform: rotateY(-90deg) translateZ(40px); }
.fx-cubo-topo { background: #fcd34d; transform: rotateX(90deg) translateZ(40px); }
.fx-cubo-base { background: #78350f; transform: rotateX(-90deg) translateZ(40px); }
.fx-cubo-sombra {
  width: 110px;
  height: 18px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(0 0 0 / .7), transparent);
}
@keyframes fx-cubo {
  from { transform: rotateX(-24deg) rotateY(20deg); }
  to { transform: rotateX(-24deg) rotateY(60deg); }
}`,
  },
  {
    id: 'carisma', cat: 'principios', nome: '12. Carisma (appeal)',
    desc: 'Formas redondas, proporções simples, um piscar de olhos e olhos que seguem o mouse. Pouca coisa, mas dá vontade de olhar.',
    uso: 'Estados vazios, telas de erro, onboarding, mascote do produto, avatar de assistente.',
    cuidado: 'Carisma não é enfeite em tudo: guarde para momentos sem tarefa urgente (página vazia, carregamento longo). Numa tela de pagamento, atrapalha.',
    suporte: 'Todos os navegadores.',
    html: `<div class="fx-carisma">
  <div class="fx-carisma-rosto">
    <span class="fx-olho"><i></i></span>
    <span class="fx-olho"><i></i></span>
    <span class="fx-boca"></span>
  </div>
</div>`,
    css: `.fx-carisma {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}
.fx-carisma-rosto {
  position: relative;
  width: 124px;
  height: 112px;
  border-radius: 50% 50% 46% 46%;
  background: #a3e635;
  box-shadow: inset -10px -12px 0 rgb(0 0 0 / .12);
}
.fx-olho {
  position: absolute;
  top: 32px;
  width: 28px;
  height: 32px;
  overflow: hidden;
  border-radius: 50%;
  background: #fff;
  animation: fx-piscar 4s infinite;
}
.fx-olho:nth-child(1) { left: 28px; }
.fx-olho:nth-child(2) { right: 28px; }
.fx-olho i {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 13px;
  height: 13px;
  margin: -6.5px 0 0 -6.5px;
  border-radius: 50%;
  background: #18181b;
  transform: translate(var(--ox, 0px), var(--oy, 0px));
  transition: transform .1s;
}
.fx-boca {
  position: absolute;
  bottom: 22px;
  left: 50%;
  width: 32px;
  height: 14px;
  margin-left: -16px;
  border: 4px solid #18181b;
  border-top: 0;
  border-radius: 0 0 32px 32px;
}
@keyframes fx-piscar {
  0%, 45%, 49%, 100% { transform: scaleY(1); }
  47% { transform: scaleY(.1); }
}`,
    js: `document.querySelectorAll('.fx-carisma').forEach((area) => {
  const rosto = area.querySelector('.fx-carisma-rosto');
  area.addEventListener('pointermove', (e) => {
    const r = rosto.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy) || 1;
    const alcance = Math.min(7, dist / 12); // a pupila anda no máximo 7px
    rosto.style.setProperty('--ox', (dx / dist) * alcance + 'px');
    rosto.style.setProperty('--oy', (dy / dist) * alcance + 'px');
  });
  area.addEventListener('pointerleave', () => {
    rosto.style.setProperty('--ox', '0px');
    rosto.style.setProperty('--oy', '0px');
  });
});`,
  },
];
