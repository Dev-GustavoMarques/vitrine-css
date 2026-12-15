// Gera a skill do Claude (skill/vitrine-css/) a partir de efeitos.mjs.
// SKILL.md fica curto (índice e regras); o código de cada categoria vai para references/.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { categorias, efeitos } from './efeitos.mjs';

const raiz = new URL('./skill/vitrine-css/', import.meta.url);
rmSync(raiz, { recursive: true, force: true });
mkdirSync(new URL('references/', raiz), { recursive: true });

const porCat = (c) => efeitos.filter((e) => e.cat === c);

// Um arquivo por categoria, lido só quando o pedido envolve aquela categoria
for (const [c, nome, desc] of categorias) {
  const md = [`# ${nome}`, '', desc, ''];
  for (const e of porCat(c)) {
    md.push(`## ${e.nome}`, '', `id: \`${e.id}\``, '', e.desc, '');
    md.push(`- **Quando usar:** ${e.uso}`, `- **Atenção:** ${e.cuidado}`, `- **Suporte:** ${e.suporte}`, '');
    md.push('```html', e.html, '```', '', '```css', e.css, '```', '');
    if (e.js) md.push('```js', e.js, '```', '');
  }
  writeFileSync(new URL(`references/${c}.md`, raiz), md.join('\n'));
}

const indice = categorias.map(([c, nome, desc]) => [
  `### ${nome}  →  \`references/${c}.md\``, '', desc, '',
  ...porCat(c).map((e) => `- ${e.nome}${e.js ? ' (usa JS)' : ''}: ${e.desc.split('. ')[0].replace(/\.$/, '')}`),
  '',
].join('\n')).join('\n');

// A descrição usa o bloco ">-" do YAML (linha seguinte com dois espaços de recuo).
// Sem isso, o ": " no meio do texto quebra a leitura do cabeçalho.
const skill = `---
name: vitrine-css
description: >-
  Catálogo de ${efeitos.length} efeitos de interface prontos em HTML, CSS e JS do Gustavo Marques. Use quando o pedido envolver um efeito visual ou de movimento: hover, glassmorphism, liquid glass, neumorfismo, borda em degradê ou animada, neon, texto em degradê ou glitch, fundo aurora ou mesh, animação ao rolar, spinner ou skeleton, switch, modal, accordion, tooltip, carrossel, ou os 12 princípios da animação (squash and stretch, antecipação, follow through, exagero etc.). Também para "deixe esse botão/cartão mais bonito" ou "adicione uma animação".
---

# Vitrine CSS

Fonte: https://github.com/Dev-GustavoMarques/vitrine-css (galeria interativa e \`ESTILOS.md\` completo).
Os arquivos desta skill são gerados do repositório. Se um efeito parecer errado ou faltar, avise o Gustavo para atualizar o repositório e reinstalar a skill.

## Como usar

1. Ache o efeito no índice abaixo e leia **só** o arquivo da categoria em \`references/\`. Não leia todos.
2. Copie o HTML, o CSS e o JS do efeito e adapte ao projeto: troque o prefixo \`fx-\` pelo padrão de nomes do projeto, troque as cores pelas do projeto (variáveis CSS, se houver), ajuste tamanhos.
3. Em React: \`class\` vira \`className\`, \`for\` vira \`htmlFor\`, \`style="--i: 0"\` vira \`style={{ '--i': 0 }}\`, o CSS vai para o arquivo de estilos e o JS vai num \`useEffect\` com \`ref\`, que devolve a função que remove os listeners.
4. Leia o campo **Atenção** e **Suporte** do efeito e passe ao usuário o que for relevante (ex.: "a distorção do liquid glass só aparece no Chrome e no Edge"). Não omita limitações.
5. Se o projeto tiver regras próprias de estilo, elas vêm primeiro; o efeito se adapta ao projeto, não o contrário.

## Regras que valem para todos os efeitos

1. Anime \`transform\` e \`opacity\`. Animar \`width\`, \`height\`, \`top\`, \`left\` ou \`margin\` faz a página engasgar.
2. Nunca anime elementos com \`filter: blur()\` ou \`backdrop-filter\`. Desfoque parado pode; em movimento trava celulares.
3. Inclua sempre o bloco de movimento reduzido no CSS global do projeto, se ainda não existir:
\`\`\`css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
\`\`\`
4. Hover não existe no celular: o que for essencial também precisa aparecer no \`:focus-visible\` e no toque. Para hover só onde há mouse: \`@media (hover: hover)\`.
5. Contraste antes do efeito: texto normal com pelo menos 4.5:1. Vidro, neumorfismo e texto em degradê costumam falhar.
6. Use \`@supports\` para dar uma versão simples onde o recurso novo não existe.
7. Um ou dois efeitos marcantes por tela. Não empilhe efeitos.

## Índice

${indice}`;

writeFileSync(new URL('SKILL.md', raiz), skill);
console.log('skill ok:', efeitos.length, 'efeitos,', categorias.length, 'arquivos de referência');
