# Vitrine CSS

Catálogo de **76 efeitos de interface** em HTML, CSS e, quando precisa, JavaScript. Tem uma galeria
interativa para ver e testar cada efeito e um arquivo em Markdown para consultar e copiar o código.

## Sobre

Coleção pessoal de referência para quando eu for construir uma aplicação e precisar de um efeito
específico. Cada efeito traz quando usar, cuidados (desempenho, acessibilidade) e suporte nos navegadores.

São 10 categorias:

- Hover e clique
- Vidro e superfícies (glassmorphism, liquid glass, neumorfismo)
- Bordas e sombras
- Texto
- Fundos e formas
- Rolagem e entrada
- Carregamento
- Componentes
- CSS moderno (View Transitions, container queries, color-mix)
- Os 12 princípios da animação, adaptados para interface

## Arquivos

| Arquivo | Papel |
|---|---|
| `efeitos.mjs` | **Fonte única** dos efeitos: HTML, CSS, JS e textos de cada um |
| `principios.mjs` | Os 12 princípios da animação (importado por `efeitos.mjs`) |
| `build.mjs` | Gera `public/index.html` e `ESTILOS.md` a partir dos dados |
| `skill.mjs` | Gera a skill do Claude em `skill/vitrine-css/` a partir dos dados |
| `skill/vitrine-css/` | Skill pronta (gerada, não editar à mão): `SKILL.md` com índice e regras, `references/` com o código por categoria |
| `public/index.html` | Galeria interativa (gerada, não editar à mão) |
| `vercel.json` | Diz à Vercel qual comando rodar e que o site fica em `public/` |
| `ESTILOS.md` | Catálogo em texto com todo o código (gerado, não editar à mão) |

## Como usar

Abra o `public/index.html` no navegador. Não precisa instalar nada.

Para adicionar ou alterar um efeito, edite `efeitos.mjs` (ou `principios.mjs`) e rode:

```bash
npm run build
```

O mesmo comando regenera a skill. Requer Node 18 ou mais novo. O build confere se há ids repetidos e categorias inválidas.

Cada efeito usa classes com prefixo próprio (`fx-...`) para não colidir com os outros. Os exemplos
assumem fundo escuro; os que precisam de outro fundo já trazem o próprio.

## Skill do Claude

A skill `vitrine-css` faz o Claude usar os efeitos sozinho quando o pedido envolver um efeito visual,
lendo só a categoria necessária.

- **Claude Code:** copie `skill/vitrine-css/` para `~/.claude/skills/` (todos os projetos) ou para
  `.claude/skills/` dentro de um projeto.
- **claude.ai:** rode `npm run skill:zip` (precisa do comando `zip`), que cria `vitrine-css.zip`, e envie o
  arquivo em Configurações, Capacidades, Skills.

Depois de mudar um efeito, rode `npm run build` e reinstale a skill: ela é uma cópia e não se atualiza sozinha.

## Publicação

Site estático, pensado para a Vercel: importe o repositório em vercel.com/new. O `vercel.json` já
configura tudo: a Vercel roda `npm run build` e publica a pasta `public/`. Cada push na `main`
publica de novo.
