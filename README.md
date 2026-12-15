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
| `build.mjs` | Gera `index.html` e `ESTILOS.md` a partir dos dados |
| `index.html` | Galeria interativa (gerada, não editar à mão) |
| `ESTILOS.md` | Catálogo em texto com todo o código (gerado, não editar à mão) |

## Como usar

Abra o `index.html` no navegador. Não precisa instalar nada.

Para adicionar ou alterar um efeito, edite `efeitos.mjs` (ou `principios.mjs`) e rode:

```bash
npm run build
```

Requer Node 18 ou mais novo. O build confere se há ids repetidos e categorias inválidas.

Cada efeito usa classes com prefixo próprio (`fx-...`) para não colidir com os outros. Os exemplos
assumem fundo escuro; os que precisam de outro fundo já trazem o próprio.

## Publicação

Site estático, pensado para a Vercel: importe o repositório em vercel.com/new e mantenha as
configurações padrão. A Vercel roda `npm run build` e publica o `index.html`. Cada push na `main`
publica de novo.
