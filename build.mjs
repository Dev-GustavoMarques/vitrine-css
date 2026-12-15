// Gera public/index.html (galeria) e ESTILOS.md a partir de efeitos.mjs.
// Uso: node build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { categorias, efeitos } from './efeitos.mjs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const total = efeitos.length;
const porCat = (c) => efeitos.filter((e) => e.cat === c);

// Confere ids e categorias antes de gerar
const ids = new Set();
for (const e of efeitos) {
  if (ids.has(e.id)) throw new Error('id repetido: ' + e.id);
  ids.add(e.id);
  if (!categorias.some(([c]) => c === e.cat)) throw new Error('categoria inválida: ' + e.id);
}

// ───────────── GALERIA ─────────────
const estrela = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>';

const cartao = (e) => `
<article class="card" id="${e.id}" data-busca="${esc((e.nome + ' ' + e.desc + ' ' + e.uso + ' ' + e.cat).toLowerCase())}" data-cat="${e.cat}">
<div class="stage">
${e.html}
</div>
<div class="info">
<h3>${esc(e.nome)}</h3>
<p>${esc(e.desc)}</p>
<div class="row">
<span class="tags"><span>CSS</span>${e.js ? '<span>JS</span>' : ''}</span>
<button class="ver" data-id="${e.id}">Ver código</button>
<button class="fav" data-id="${e.id}" aria-pressed="false" aria-label="Favoritar ${esc(e.nome)}">${estrela}</button>
</div>
</div>
</article>`;

const secoes = categorias.map(([c, nome, desc]) => `
<section class="sec" data-sec="${c}" aria-labelledby="t-${c}">
<div class="sec-head"><h2 id="t-${c}">${esc(nome)}</h2><p>${esc(desc)}</p></div>
<div class="grid">${porCat(c).map(cartao).join('')}
</div>
</section>`).join('');

const chips = [
  `<button class="chip" data-f="todos" aria-pressed="true">Todos <b>${total}</b></button>`,
  ...categorias.map(([c, nome]) => `<button class="chip" data-f="${c}" aria-pressed="false">${esc(nome)} <b>${porCat(c).length}</b></button>`),
  `<button class="chip" data-f="fav" aria-pressed="false">Favoritos <b id="n-fav">0</b></button>`,
].join('');

const dados = JSON.stringify(Object.fromEntries(efeitos.map((e) => [e.id, {
  nome: e.nome, desc: e.desc, uso: e.uso, cuidado: e.cuidado, suporte: e.suporte,
  html: e.html, css: e.css, js: e.js || '',
}]))).replace(/</g, '\\u003c');

const scriptsEfeitos = efeitos.filter((e) => e.js)
  .map((e) => `{ try {\n${e.js}\n} catch (err) { console.error('${e.id}', err); } }`).join('\n');

const pagina = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vitrine CSS</title>
<meta name="claude:search" content="Galeria interativa com ${total} efeitos de interface em HTML, CSS e JavaScript: hover, glassmorphism, liquid glass, neumorfismo, os 12 princípios da animação, bordas animadas, texto em degradê, glitch, aurora, skeleton, spinners, switch, modal e recursos novos do CSS. Cada efeito roda ao vivo em um cartão escuro e abre o código para copiar. Tem busca, filtro por categoria e favoritos. Parecido com um catálogo de snippets ou uma vitrine de componentes CSS.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#1a1a19);--ink:light-dark(#111,#ececea);--muted:light-dark(#55554f,#a6a6a0);--plane:light-dark(#d8d8d4,#272725);--line:light-dark(#bdbdb7,#3b3b38);--y:#ffe600;--stage:#141414}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:140px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Hanken Grotesk",system-ui,sans-serif;overflow-x:clip}
.band{padding-left:max(5vw,16px);padding-right:max(5vw,16px)}
.wrap{max-width:1240px;margin:0 auto}
button{font:inherit;color:inherit}
:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
header.top{padding-top:clamp(28px,5vw,64px);padding-bottom:20px}
h1{margin:0;font-size:clamp(34px,5vw,50px);line-height:1.05;font-weight:800;letter-spacing:-.02em}
.lead{max-width:62ch;margin:12px 0 0;color:var(--muted);font-size:17px}
.bar{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line);padding-top:12px;padding-bottom:12px}
.tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
#busca{flex:1 1 240px;height:44px;padding:0 14px;border:1px solid var(--line);border-radius:0;background:var(--bg);color:var(--ink);font:inherit;font-size:16px}
#pausa{height:44px;padding:0 16px;border:1px solid var(--line);background:none;cursor:pointer}
#pausa[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.chips{display:flex;gap:6px;margin-top:10px;overflow-x:auto;scrollbar-width:thin;padding-bottom:2px}
.chip{flex:none;height:40px;padding:0 14px;border:1px solid var(--line);background:none;cursor:pointer;white-space:nowrap}
.chip b{font-weight:500;color:var(--muted);margin-left:4px}
.chip[aria-pressed=true]{background:var(--y);border-color:var(--y);color:#111}
.chip[aria-pressed=true] b{color:#111}
main{padding-bottom:64px}
.sec{padding-top:44px}
.sec-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 20px;margin-bottom:18px}
.sec-head h2{margin:0;font-size:28px;line-height:1.1;font-weight:800}
.sec-head p{margin:0;color:var(--muted)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:20px}
.card{display:flex;flex-direction:column;background:var(--plane)}
.stage{position:relative;isolation:isolate;display:grid;place-items:center;height:230px;overflow:hidden;background:var(--stage);color:#ececec;font-family:"Hanken Grotesk",system-ui,sans-serif;text-align:left}
.info{display:flex;flex-direction:column;flex:1;padding:16px}
.info h3{margin:0;font-size:19px;line-height:1.2}
.info p{margin:6px 0 14px;color:var(--muted);font-size:15px}
.row{display:flex;align-items:center;gap:8px;margin-top:auto}
.tags{display:flex;gap:4px;margin-right:auto}
.tags span{padding:2px 8px;border:1px solid var(--line);font-size:13px;color:var(--muted)}
.ver{height:44px;padding:0 16px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);cursor:pointer;font-weight:600}
.fav{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--line);background:none;cursor:pointer}
.fav svg{fill:none;stroke:currentColor;stroke-width:1.6}
.fav[aria-pressed=true]{background:#111;border-color:#111}
.fav[aria-pressed=true] svg{fill:var(--y);stroke:var(--y)}
@media(max-width:600px){.bar{position:static}html{scroll-padding-top:16px}}
#vazio{padding:48px 0;color:var(--muted);font-size:18px}
footer{padding-top:28px;padding-bottom:40px;border-top:1px solid var(--line);color:var(--muted);font-size:15px}
footer p{margin:0;max-width:70ch}
#codigo{width:min(880px,calc(100% - 24px));max-height:calc(100% - 24px);padding:0;border:0;background:var(--bg);color:var(--ink);overflow:auto}
#codigo::backdrop{background:rgb(0 0 0/.55)}
.d-head{display:flex;gap:16px;align-items:flex-start;padding:22px 22px 0}
.d-head h2{margin:0;font-size:28px;line-height:1.1}
.d-head p{margin:6px 0 0;color:var(--muted)}
#d-fechar{flex:none;margin-left:auto;width:44px;height:44px;border:1px solid var(--line);background:none;font-size:24px;line-height:1;cursor:pointer}
.d-info{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;margin:16px 22px 0;padding:14px 16px;background:var(--plane);font-size:15px}
.d-info dt{font-weight:700}.d-info dd{margin:0}
@media(max-width:560px){.d-info{grid-template-columns:1fr}.d-info dd{margin-bottom:6px}}
.d-tabs{display:flex;gap:6px;margin:18px 22px 0}
.d-tabs button{height:40px;padding:0 16px;border:1px solid var(--line);background:none;cursor:pointer;font-weight:600}
.d-tabs button[aria-selected=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.d-tabs button[hidden]{display:none}
#codigo pre{margin:10px 22px 0;padding:16px;max-height:52vh;overflow:auto;background:#111;color:#e8e8e3;font:14px/1.6 "JetBrains Mono",ui-monospace,Menlo,Consolas,monospace;tab-size:2}
.d-acoes{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:14px 22px 22px}
.d-acoes button{height:44px;padding:0 16px;border:1px solid var(--ink);background:none;cursor:pointer;font-weight:600}
.d-acoes button:first-child{background:var(--ink);color:var(--bg)}
#d-status{color:var(--muted);font-size:15px}
html.calma .stage *,html.calma .stage *::before,html.calma .stage *::after{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
<style id="fx">
${efeitos.map((e) => `/* ${e.id} */\n${e.css}`).join('\n')}
</style>
</head>
<body>
<header class="top band"><div class="wrap">
<h1>Vitrine CSS</h1>
<p class="lead">${total} efeitos de interface feitos com HTML e CSS, alguns com um pouco de JavaScript. Mexa em cada demonstração, marque os favoritos e abra o código para copiar.</p>
</div></header>
<div class="bar band"><div class="wrap">
<div class="tools">
<input id="busca" type="search" placeholder="Buscar: vidro, botão, texto, rolagem..." aria-label="Buscar efeito" autocomplete="off">
<button id="pausa" aria-pressed="false">Pausar animações</button>
</div>
<nav class="chips" aria-label="Categorias">${chips}</nav>
</div></div>
<main class="band"><div class="wrap">
${secoes}
<p id="vazio" hidden>Nenhum efeito encontrado com esse filtro.</p>
</div></main>
<footer class="band"><div class="wrap"><p>O mesmo conteúdo, em texto, está no arquivo ESTILOS.md. As classes começam com fx- para não colidir com as do seu projeto. Os exemplos assumem fundo escuro; os que precisam de outro fundo já trazem o próprio.</p></div></footer>

<dialog id="codigo" aria-labelledby="d-nome">
<div class="d-head"><div><h2 id="d-nome"></h2><p id="d-desc"></p></div><button id="d-fechar" aria-label="Fechar">×</button></div>
<dl class="d-info"><dt>Quando usar</dt><dd id="d-uso"></dd><dt>Atenção</dt><dd id="d-cuidado"></dd><dt>Suporte</dt><dd id="d-suporte"></dd></dl>
<div class="d-tabs" role="tablist">
<button role="tab" data-aba="html" id="aba-html" aria-selected="true">HTML</button>
<button role="tab" data-aba="css" id="aba-css" aria-selected="false">CSS</button>
<button role="tab" data-aba="js" id="aba-js" aria-selected="false">JS</button>
</div>
<pre role="tabpanel"><code id="d-code"></code></pre>
<div class="d-acoes">
<button id="d-copiar">Copiar esta aba</button>
<button id="d-tudo">Copiar como página HTML completa</button>
<span id="d-status" role="status"></span>
</div>
</dialog>

<script type="application/json" id="dados">${dados}</script>
<script>
${scriptsEfeitos}
</script>
<script>
{
  const dados = JSON.parse(document.getElementById('dados').textContent);
  const raiz = document.documentElement;
  const cards = [...document.querySelectorAll('.card')];
  const secs = [...document.querySelectorAll('.sec')];
  const busca = document.getElementById('busca');
  const pausa = document.getElementById('pausa');
  const vazio = document.getElementById('vazio');
  const nFav = document.getElementById('n-fav');
  const dlg = document.getElementById('codigo');
  const code = document.getElementById('d-code');
  const status = document.getElementById('d-status');
  const abas = [...document.querySelectorAll('.d-tabs button')];
  const CHAVE = 'efeitos-favoritos';
  const CHAVE_PAUSA = 'efeitos-pausa';
  let filtro = 'todos';
  let atual = null;
  let aba = 'html';

  const ler = (k, padrao) => { try { const v = localStorage.getItem(k); return v === null ? padrao : JSON.parse(v); } catch (e) { return padrao; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let favs = new Set(ler(CHAVE, []));

  document.querySelectorAll('.stage a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));

  const aplicar = () => {
    const q = busca.value.trim().toLowerCase();
    let visiveis = 0;
    cards.forEach((c) => {
      const okCat = filtro === 'todos' || (filtro === 'fav' ? favs.has(c.id) : c.dataset.cat === filtro);
      const ok = okCat && (!q || c.dataset.busca.includes(q));
      c.hidden = !ok;
      if (ok) visiveis++;
    });
    secs.forEach((s) => { s.hidden = !s.querySelector('.card:not([hidden])'); });
    vazio.hidden = visiveis > 0;
    vazio.textContent = filtro === 'fav' && !q ? 'Nenhum favorito ainda. Marque a estrela de um efeito para guardá-lo aqui.' : 'Nenhum efeito encontrado com esse filtro.';
  };

  const pintarFavs = () => {
    document.querySelectorAll('.fav').forEach((b) => b.setAttribute('aria-pressed', favs.has(b.dataset.id)));
    nFav.textContent = favs.size;
  };

  document.querySelectorAll('.chip').forEach((ch) => ch.addEventListener('click', () => {
    filtro = ch.dataset.f;
    document.querySelectorAll('.chip').forEach((o) => o.setAttribute('aria-pressed', o === ch));
    aplicar();
  }));
  busca.addEventListener('input', aplicar);

  document.querySelectorAll('.fav').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.id;
    favs.has(id) ? favs.delete(id) : favs.add(id);
    gravar(CHAVE, [...favs]);
    pintarFavs();
    if (filtro === 'fav') aplicar();
  }));

  const setPausa = (v) => {
    raiz.classList.toggle('calma', v);
    pausa.setAttribute('aria-pressed', v);
    pausa.textContent = v ? 'Retomar animações' : 'Pausar animações';
  };
  const reduzir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  setPausa(ler(CHAVE_PAUSA, reduzir));
  pausa.addEventListener('click', () => {
    const v = !raiz.classList.contains('calma');
    setPausa(v);
    gravar(CHAVE_PAUSA, v);
  });

  const mostrarAba = (a) => {
    aba = a;
    abas.forEach((b) => b.setAttribute('aria-selected', b.dataset.aba === a));
    code.textContent = atual[a];
    status.textContent = '';
  };
  abas.forEach((b) => b.addEventListener('click', () => mostrarAba(b.dataset.aba)));

  const abrir = (id) => {
    atual = dados[id];
    if (!atual) return;
    document.getElementById('d-nome').textContent = atual.nome;
    document.getElementById('d-desc').textContent = atual.desc;
    document.getElementById('d-uso').textContent = atual.uso;
    document.getElementById('d-cuidado').textContent = atual.cuidado;
    document.getElementById('d-suporte').textContent = atual.suporte;
    document.getElementById('aba-js').hidden = !atual.js;
    mostrarAba('html');
    dlg.showModal();
  };
  document.querySelectorAll('.ver').forEach((b) => b.addEventListener('click', () => abrir(b.dataset.id)));
  document.getElementById('d-fechar').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  const paginaCompleta = (d) => [
    '<!DOCTYPE html>',
    '<html lang="pt-BR">',
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + d.nome + '</title>',
    '<style>',
    'html, body { height: 100%; }',
    'body { margin: 0; display: grid; place-items: center; background: #141414; color: #ececec; font-family: system-ui, sans-serif; }',
    d.css,
    '</style>',
    '</head>',
    '<body>',
    d.html,
    d.js ? '<script>\\n' + d.js + '\\n<\\/script>' : '',
    '</body>',
    '</html>',
  ].filter(Boolean).join('\\n');

  const copiar = async (texto, msg) => {
    try {
      await navigator.clipboard.writeText(texto);
      status.textContent = msg;
    } catch (e) {
      const sel = getSelection();
      const r = document.createRange();
      r.selectNodeContents(code);
      sel.removeAllRanges();
      sel.addRange(r);
      status.textContent = 'O navegador bloqueou a cópia. O código está selecionado: use Ctrl+C.';
    }
  };
  document.getElementById('d-copiar').addEventListener('click', () => copiar(atual[aba], aba.toUpperCase() + ' copiado.'));
  document.getElementById('d-tudo').addEventListener('click', () => {
    code.textContent = paginaCompleta(atual);
    abas.forEach((b) => b.setAttribute('aria-selected', 'false'));
    copiar(code.textContent, 'Página completa copiada. Cole num arquivo .html e abra no navegador.');
  });

  pintarFavs();
  aplicar();
}
</script>
</body>
</html>
`;

mkdirSync(new URL('./public/', import.meta.url), { recursive: true });
writeFileSync(new URL('./public/index.html', import.meta.url), pagina);

// ───────────── MARKDOWN ─────────────
const slug = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-');

const md = [];
md.push('# Vitrine CSS', '');
md.push(`${total} efeitos prontos para copiar, em HTML, CSS e, quando precisa, JavaScript. O código deste arquivo é o mesmo que roda na galeria interativa (\`public/index.html\`), gerado da mesma fonte (\`efeitos.mjs\`).`, '');
md.push('## Como usar', '');
md.push('- Copie o HTML, o CSS e o JS do efeito. As classes começam com `fx-` para não colidir com as do seu projeto; renomeie à vontade.');
md.push('- Os exemplos foram feitos para fundo escuro (`#141414`). Os que dependem de um fundo específico (vidro, neumorfismo, sombras em tema claro) já trazem um contêiner com ele.');
md.push('- Em **React**: troque `class` por `className`, `for` por `htmlFor`, `style="--i: 0"` por `style={{ \'--i\': 0 }}`, leve o CSS para o arquivo de estilos e ponha o JS dentro de um `useEffect`, usando uma `ref` no lugar de `document.querySelectorAll` (e devolva uma função que remove os listeners).');
md.push('- Para testar um efeito isolado, use o botão "Copiar como página HTML completa" da galeria: ele monta um arquivo `.html` pronto para abrir no navegador.', '');
md.push('## Regras que valem para todos', '');
md.push('1. **Anime `transform` e `opacity`.** Eles rodam na GPU sem recalcular o layout. Animar `width`, `height`, `top`, `left` ou `margin` faz a página engasgar.');
md.push('2. **Nunca anime elementos com `filter: blur()` ou `backdrop-filter`.** Desfoque parado é aceitável; desfoque em movimento trava celulares. Para luz difusa que se mexe, use `radial-gradient` (veja Aurora).');
md.push('3. **Respeite quem pediu menos movimento.** Cole isto no CSS global de todo projeto:', '');
md.push('```css', '@media (prefers-reduced-motion: reduce) {', '  *, *::before, *::after {', '    animation-duration: .01ms !important;', '    animation-iteration-count: 1 !important;', '    transition-duration: .01ms !important;', '    scroll-behavior: auto !important;', '  }', '}', '```', '');
md.push('4. **Hover não existe no celular.** Qualquer coisa essencial que aparece no `:hover` precisa aparecer também no `:focus-visible` (teclado) e no toque. Para aplicar hover só onde há mouse: `@media (hover: hover) { ... }`.');
md.push('5. **Contraste vem antes do efeito.** Vidro, neumorfismo e texto em degradê costumam derrubar o contraste. Texto normal precisa de pelo menos 4.5:1 com o fundo.');
md.push('6. **Confira o suporte.** Recursos novos (scroll-driven animations, `::details-content`, `backdrop-filter: url()`) não funcionam em todo navegador. Consulte caniuse.com e use `@supports` para dar uma versão simples a quem não tem suporte.');
md.push('7. **Menos é mais.** Um ou dois efeitos marcantes por tela. Se tudo brilha, nada se destaca.', '');
md.push('## Índice', '');
for (const [c, nome] of categorias) {
  md.push(`- [${nome}](#${slug(nome)}): ` + porCat(c).map((e) => `[${e.nome}](#${slug(e.nome)})`).join(' · '));
}
md.push('');
for (const [c, nome, desc] of categorias) {
  md.push('---', '', `## ${nome}`, '', desc, '');
  for (const e of porCat(c)) {
    md.push(`### ${e.nome}`, '', e.desc, '');
    md.push(`- **Quando usar:** ${e.uso}`);
    md.push(`- **Atenção:** ${e.cuidado}`);
    md.push(`- **Suporte:** ${e.suporte}`, '');
    md.push('```html', e.html, '```', '');
    md.push('```css', e.css, '```', '');
    if (e.js) md.push('```js', e.js, '```', '');
  }
}
md.push('---', '', '## Onde achar mais', '');
md.push('- **MDN Web Docs** (developer.mozilla.org): referência de cada propriedade citada aqui.');
md.push('- **caniuse.com**: suporte de cada recurso por navegador.');
md.push('- **web.dev** e **developer.chrome.com/docs/css-ui**: guias de scroll-driven animations, View Transitions e @starting-style.');
md.push('- **uiverse.io** e **css-tricks.com**: coleções de botões, loaders e efeitos feitos pela comunidade.');
md.push('- **easings.net** e **cubic-bezier.com**: curvas de animação para trocar o `ease` padrão.', '');

writeFileSync(new URL('./ESTILOS.md', import.meta.url), md.join('\n'));
console.log('ok:', total, 'efeitos');
