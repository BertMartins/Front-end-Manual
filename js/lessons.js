// Base de dados de todas as lições do site.
// Cada lição tem: id, categoria, título, nível, descrição, pontos-chave,
// o código Tailwind (code), a versão equivalente em CSS puro (plain.html/plain.css)
// e, quando fizer sentido, um "playground" com controles interativos (playground).

const CATEGORIES = [
  { id: "fundamentos", label: "Fundamentos de HTML" },
  { id: "estilo", label: "Estilo com Tailwind" },
  { id: "boxmodel", label: "Display & Box Model" },
  { id: "flexbox", label: "Flexbox" },
  { id: "grid", label: "Grid" },
  { id: "posicionamento", label: "Posicionamento" },
  { id: "responsivo", label: "Responsividade" },
  { id: "componentes", label: "Componentes de UI" },
  { id: "animacoes", label: "Transições & Animações" },
  { id: "js", label: "JavaScript & DOM" },
  { id: "avancado", label: "Tópicos Avançados" },
];

const LESSONS = [
  // ===================== FUNDAMENTOS =====================
  {
    id: "estrutura-html",
    category: "fundamentos",
    title: "Estrutura básica de um documento HTML",
    level: "Básico",
    description:
      "Todo documento HTML começa com uma estrutura padrão: a declaração <!DOCTYPE html>, a tag <html>, e dentro dela <head> (metadados, título, links de CSS/JS) e <body> (o conteúdo visível da página).",
    tips: [
      "<!DOCTYPE html> diz ao navegador para usar o modo padrão (HTML5).",
      "<head> nunca aparece na tela — é onde ficam <title>, <meta> e <link>.",
      "<body> é onde vive tudo que o usuário vê e interage.",
      "O atributo lang no <html> ajuda leitores de tela e SEO.",
    ],
    code: `<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8" />
  <title>Minha Página</title>
</head>
<body class="bg-slate-50 p-6">
  <h1 class="text-2xl font-bold text-slate-800">Olá, mundo!</h1>
  <p class="text-slate-600">Esse é o corpo da minha página.</p>
</body>
</html>`,
    plain: {
      html: `<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8" />
  <title>Minha Página</title>
  <link rel="stylesheet" href="estilos.css" />
</head>
<body>
  <h1>Olá, mundo!</h1>
  <p>Esse é o corpo da minha página.</p>
</body>
</html>`,
      css: `body {
  background-color: #f8fafc;
  padding: 1.5rem;
  font-family: sans-serif;
}

h1 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
}

p {
  color: #475569;
}`,
    },
  },
  {
    id: "divs-elementos",
    category: "fundamentos",
    title: "Divs, spans e a diferença entre bloco e inline",
    level: "Básico",
    description:
      "A <div> é o elemento genérico de bloco: ocupa a largura toda disponível e sempre começa em uma nova linha. Já o <span> é inline: só ocupa o espaço do seu conteúdo e fica na mesma linha de outros elementos.",
    tips: [
      "Use <div> para agrupar blocos de conteúdo (seções, cards, containers).",
      "Use <span> para estilizar um trecho de texto sem quebrar a linha.",
      "Elementos de bloco: div, p, h1-h6, section, ul, li...",
      "Elementos inline: span, a, strong, em, b, i...",
    ],
    code: `<div class="bg-white p-4 rounded-lg border border-slate-200">
  <p class="text-slate-700">
    Esse parágrafo tem uma palavra
    <span class="bg-yellow-200 px-1 rounded">destacada</span>
    usando span, e outra em
    <span class="font-bold text-indigo-600">negrito colorido</span>.
  </p>

  <div class="mt-3 bg-indigo-50 p-3 rounded">
    Esta div fica embaixo, pois div é um elemento de bloco.
  </div>
</div>`,
    plain: {
      html: `<div class="caixa">
  <p>
    Esse parágrafo tem uma palavra
    <span class="destaque">destacada</span>
    usando span, e outra em
    <span class="negrito-colorido">negrito colorido</span>.
  </p>

  <div class="bloco">
    Esta div fica embaixo, pois div é um elemento de bloco.
  </div>
</div>`,
      css: `.caixa {
  background-color: #ffffff;
  padding: 1rem;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
  color: #334155;
}

.destaque {
  background-color: #fef08a;
  padding: 0 0.25rem;
  border-radius: 0.25rem;
}

.negrito-colorido {
  font-weight: 700;
  color: #4f46e5;
}

.bloco {
  display: block; /* já é o padrão para div, aqui só reforçando */
  margin-top: 0.75rem;
  background-color: #eef2ff;
  padding: 0.75rem;
  border-radius: 0.25rem;
}`,
    },
  },
  {
    id: "tipografia",
    category: "fundamentos",
    title: "Textos e tipografia",
    level: "Básico",
    description:
      "Tailwind controla tamanho, peso, alinhamento e espaçamento de linha do texto através de classes utilitárias como text-xl, font-bold, text-center e leading-relaxed.",
    tips: [
      "text-{tamanho}: text-xs até text-9xl.",
      "font-{peso}: font-light, font-normal, font-medium, font-bold.",
      "text-{alinhamento}: text-left, text-center, text-right, text-justify.",
      "leading-{altura de linha}: leading-tight, leading-normal, leading-loose.",
      "tracking-{espaçamento entre letras}: tracking-tight, tracking-wide.",
    ],
    code: `<div class="space-y-4 p-4">
  <h1 class="text-4xl font-extrabold text-slate-900">Título Principal</h1>
  <h2 class="text-xl font-medium text-slate-600">Subtítulo mais leve</h2>

  <p class="text-base leading-relaxed text-slate-700 max-w-md">
    Este parágrafo usa leading-relaxed para dar mais espaço entre as
    linhas, o que melhora a leitura em textos mais longos.
  </p>

  <p class="text-center text-sm uppercase tracking-widest text-indigo-500">
    texto centralizado e espaçado
  </p>
</div>`,
    plain: {
      html: `<div class="wrapper">
  <h1>Título Principal</h1>
  <h2>Subtítulo mais leve</h2>

  <p class="paragrafo">
    Este parágrafo usa uma altura de linha maior para dar mais espaço
    entre as linhas, o que melhora a leitura em textos mais longos.
  </p>

  <p class="destaque-topo">texto centralizado e espaçado</p>
</div>`,
      css: `.wrapper > * + * {
  margin-top: 1rem; /* equivalente ao space-y-4 do Tailwind */
}

h1 {
  font-size: 2.25rem;
  font-weight: 800;
  color: #0f172a;
}

h2 {
  font-size: 1.25rem;
  font-weight: 500;
  color: #475569;
}

.paragrafo {
  font-size: 1rem;
  line-height: 1.75; /* leading-relaxed */
  color: #334155;
  max-width: 28rem;
}

.destaque-topo {
  text-align: center;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.1em; /* tracking-widest */
  color: #6366f1;
}`,
    },
  },
  {
    id: "cores-fundo",
    category: "fundamentos",
    title: "Cores, fundo e gradientes",
    level: "Básico",
    description:
      "As cores no Tailwind seguem o padrão cor-intensidade (ex: bg-blue-500). É possível aplicar cor de fundo, cor de texto, opacidade e até gradientes prontos.",
    tips: [
      "bg-{cor}-{100 a 900}: quanto maior o número, mais escura a cor.",
      "text-{cor}-{intensidade}: cor da fonte.",
      "opacity-{valor} ou bg-{cor}/50 controlam transparência.",
      "bg-gradient-to-r + from-{cor} + to-{cor} criam gradientes.",
    ],
    code: `<div class="grid grid-cols-2 gap-3 p-4">
  <div class="bg-blue-500 text-white p-4 rounded-lg text-center">bg-blue-500</div>
  <div class="bg-blue-100 text-blue-800 p-4 rounded-lg text-center">bg-blue-100</div>
  <div class="bg-emerald-600/70 text-white p-4 rounded-lg text-center">bg-emerald-600/70</div>
  <div class="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-lg text-center">
    gradiente
  </div>
</div>`,
    plain: {
      html: `<div class="grade">
  <div class="caixa azul-forte">background-color: #3b82f6</div>
  <div class="caixa azul-claro">background-color: #dbeafe</div>
  <div class="caixa verde-transp">background-color: rgba(5,150,105,.7)</div>
  <div class="caixa gradiente">gradiente</div>
</div>`,
      css: `.grade {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  padding: 1rem;
}

.caixa {
  padding: 1rem;
  border-radius: 0.5rem;
  text-align: center;
  color: white;
}

.azul-forte { background-color: #3b82f6; }
.azul-claro { background-color: #dbeafe; color: #1e40af; }
.verde-transp { background-color: rgba(5, 150, 105, 0.7); }

.gradiente {
  background-image: linear-gradient(to right, #a855f7, #ec4899);
}`,
    },
  },
  {
    id: "espacamento",
    category: "fundamentos",
    title: "Espaçamento: margin, padding e gap",
    level: "Básico",
    description:
      "Margin (m) é o espaço fora do elemento; padding (p) é o espaço dentro dele, entre a borda e o conteúdo. Gap controla o espaço entre filhos de um flex/grid.",
    tips: [
      "p-4 = padding em todos os lados. px-4 = só horizontal. pt-4 = só topo.",
      "m-4, mx-auto (centraliza horizontalmente), my-2...",
      "space-y-4 adiciona espaço vertical entre elementos filhos.",
      "gap-4 é usado dentro de containers flex ou grid.",
    ],
    code: `<div class="p-6 bg-slate-100 rounded-lg">
  <div class="bg-white p-2 rounded">padding pequeno (p-2)</div>
  <div class="bg-white p-8 rounded mt-4">padding grande (p-8) + margin-top (mt-4)</div>

  <div class="mt-6 space-y-2">
    <div class="bg-indigo-100 p-2 rounded">Item 1</div>
    <div class="bg-indigo-100 p-2 rounded">Item 2 (space-y-2 entre eles)</div>
  </div>

  <div class="mt-6 mx-auto w-40 bg-yellow-100 p-2 rounded text-center">
    centralizado com mx-auto
  </div>
</div>`,
    plain: {
      html: `<div class="container">
  <div class="caixa pequena">padding pequeno (0.5rem)</div>
  <div class="caixa grande">padding grande (2rem) + margin-top (1rem)</div>

  <div class="lista">
    <div class="item">Item 1</div>
    <div class="item">Item 2 (margem entre eles)</div>
  </div>

  <div class="centralizado">centralizado com margin: auto</div>
</div>`,
      css: `.container {
  padding: 1.5rem;
  background-color: #f1f5f9;
  border-radius: 0.5rem;
}

.caixa {
  background-color: #ffffff;
  border-radius: 0.25rem;
}
.pequena { padding: 0.5rem; }
.grande  { padding: 2rem; margin-top: 1rem; }

.lista { margin-top: 1.5rem; }
.item {
  background-color: #e0e7ff;
  padding: 0.5rem;
  border-radius: 0.25rem;
}
.item + .item { margin-top: 0.5rem; } /* equivalente a space-y-2 */

.centralizado {
  margin-top: 1.5rem;
  margin-left: auto;
  margin-right: auto;
  width: 10rem;
  background-color: #fef9c3;
  padding: 0.5rem;
  border-radius: 0.25rem;
  text-align: center;
}`,
    },
  },
  {
    id: "bordas-sombras",
    category: "fundamentos",
    title: "Bordas, cantos arredondados e sombras",
    level: "Básico",
    description:
      "border adiciona bordas, rounded controla o raio dos cantos e shadow aplica sombras — todos elementos essenciais para criar cards e componentes com profundidade visual.",
    tips: [
      "border + border-{cor}: adiciona e colore a borda.",
      "rounded, rounded-md, rounded-lg, rounded-full: raio dos cantos.",
      "shadow-sm, shadow, shadow-lg, shadow-xl: intensidade da sombra.",
      "ring-2 ring-indigo-400: cria um anel de destaque (ótimo para focus).",
    ],
    code: `<div class="grid grid-cols-2 gap-4 p-4">
  <div class="border-2 border-indigo-400 p-4 rounded-md text-center">border + rounded-md</div>
  <div class="border border-slate-300 p-4 rounded-full text-center">rounded-full</div>
  <div class="shadow-md p-4 rounded-lg bg-white text-center">shadow-md</div>
  <div class="shadow-xl p-4 rounded-lg bg-white text-center ring-2 ring-indigo-300">
    shadow-xl + ring
  </div>
</div>`,
    plain: {
      html: `<div class="grade">
  <div class="caixa borda">border + rounded-md</div>
  <div class="caixa pilula">rounded-full</div>
  <div class="caixa sombra-media">shadow-md</div>
  <div class="caixa sombra-grande anel">shadow-xl + ring</div>
</div>`,
      css: `.grade {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  padding: 1rem;
}
.caixa {
  padding: 1rem;
  text-align: center;
  background-color: #ffffff;
}

.borda {
  border: 2px solid #818cf8;
  border-radius: 0.375rem;
}
.pilula {
  border: 1px solid #cbd5e1;
  border-radius: 9999px;
}
.sombra-media {
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
}
.sombra-grande {
  border-radius: 0.5rem;
  box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
}
.anel {
  outline: 2px solid #a5b4fc;
  outline-offset: 2px;
}`,
    },
  },

  // ===================== BOX MODEL / DISPLAY =====================
  {
    id: "box-model",
    category: "boxmodel",
    title: "Box Model: content, padding, border e margin",
    level: "Básico",
    description:
      "Todo elemento HTML é uma caixa composta por quatro camadas: o conteúdo, o padding (respiro interno), a border (borda) e a margin (espaço externo). Entender isso é essencial para controlar tamanhos e espaçamentos.",
    tips: [
      "box-sizing: border-box (padrão do Tailwind) inclui padding e border na largura total.",
      "w-64 define a largura do conteúdo + padding + border quando border-box está ativo.",
      "Sem border-box, padding e border aumentariam o tamanho final do elemento.",
      "Use o playground abaixo para ver a caixa mudar de tamanho em tempo real.",
    ],
    code: `<div class="p-8 bg-slate-100">
  <div class="w-64 border-8 border-indigo-300 p-6 bg-white mx-auto">
    <div class="bg-indigo-500 text-white text-center p-2 rounded">
      conteúdo
    </div>
  </div>
</div>`,
    plain: {
      html: `<div class="fundo">
  <div class="caixa">
    <div class="conteudo">conteúdo</div>
  </div>
</div>`,
      css: `.fundo {
  padding: 2rem;
  background-color: #f1f5f9;
}

.caixa {
  box-sizing: border-box; /* padding e border contam dentro da largura total */
  width: 16rem;
  border: 8px solid #a5b4fc;
  padding: 1.5rem;
  background-color: #ffffff;
  margin: 0 auto;
}

.conteudo {
  background-color: #6366f1;
  color: white;
  text-align: center;
  padding: 0.5rem;
  border-radius: 0.25rem;
}`,
    },
    playground: {
      kind: "box",
      intro:
        "Mexa no padding, na margem e na borda e veja a caixa mudar de tamanho — exatamente o que acontece por trás de qualquer classe p-*, m-* ou border-* do Tailwind.",
      controls: [
        { key: "padding", label: "padding", type: "range", min: 0, max: 48, step: 4, default: 24, unit: "px" },
        { key: "margin", label: "margin", type: "range", min: 0, max: 48, step: 4, default: 16, unit: "px" },
        { key: "borderWidth", label: "border-width", type: "range", min: 0, max: 16, step: 2, default: 6, unit: "px" },
        { key: "borderRadius", label: "border-radius", type: "range", min: 0, max: 48, step: 4, default: 8, unit: "px" },
        {
          key: "boxSizing",
          label: "box-sizing",
          type: "select",
          options: ["border-box", "content-box"],
          default: "border-box",
        },
      ],
      buildCss(v) {
        return `.caixa {
  box-sizing: ${v.boxSizing};
  width: 200px;
  padding: ${v.padding}px;
  margin: ${v.margin}px;
  border: ${v.borderWidth}px solid #6366f1;
  border-radius: ${v.borderRadius}px;
  background-color: #eef2ff;
}`;
      },
      buildHtml() {
        return `<div class="area">
  <div class="caixa">
    <div class="conteudo">conteúdo (width: 200px)</div>
  </div>
</div>`;
      },
      extraCss: `.area {
  background: repeating-linear-gradient(45deg, #f8fafc, #f8fafc 10px, #f1f5f9 10px, #f1f5f9 20px);
  padding: 12px;
}
.conteudo {
  background-color: #6366f1;
  color: white;
  padding: 8px;
  text-align: center;
  border-radius: 4px;
}`,
    },
  },
  {
    id: "display",
    category: "boxmodel",
    title: "Display: block, inline, inline-block, none e hidden",
    level: "Básico",
    description:
      "A propriedade display define como um elemento se comporta no layout: se ocupa a linha toda, se fica lado a lado, ou se some completamente.",
    tips: [
      "block: ocupa a linha toda (div, p, h1...).",
      "inline: só o espaço do conteúdo, não aceita width/height (span, a...).",
      "inline-block: fica lado a lado como inline, mas aceita width/height/margin.",
      "hidden: display:none — remove o elemento do layout, ele some completamente.",
    ],
    code: `<div class="p-4 space-y-4">
  <div>
    <span class="inline bg-blue-100 p-2">inline 1</span>
    <span class="inline bg-blue-100 p-2">inline 2 (mesma linha)</span>
  </div>

  <div>
    <span class="inline-block w-32 h-12 bg-emerald-100 p-2">inline-block A</span>
    <span class="inline-block w-32 h-12 bg-emerald-100 p-2">inline-block B</span>
  </div>

  <div class="block bg-purple-100 p-2">Bloco ocupa a linha toda</div>

  <div class="hidden bg-red-100 p-2">Você nunca vai ver essa div (hidden)</div>
</div>`,
    plain: {
      html: `<div class="wrapper">
  <div>
    <span class="caixa exibir-inline">inline 1</span>
    <span class="caixa exibir-inline">inline 2 (mesma linha)</span>
  </div>

  <div>
    <span class="caixa exibir-inline-block">inline-block A</span>
    <span class="caixa exibir-inline-block">inline-block B</span>
  </div>

  <div class="caixa exibir-bloco">Bloco ocupa a linha toda</div>

  <div class="caixa escondido">Você nunca vai ver essa div</div>
</div>`,
      css: `.wrapper > * + * { margin-top: 1rem; }
.caixa { padding: 0.5rem; }

.exibir-inline {
  display: inline;
  background-color: #dbeafe;
}

.exibir-inline-block {
  display: inline-block;
  width: 8rem;
  height: 3rem;
  background-color: #d1fae5;
}

.exibir-bloco {
  display: block;
  background-color: #f3e8ff;
}

.escondido {
  display: none; /* remove completamente do layout */
  background-color: #fee2e2;
}`,
    },
  },

  // ===================== FLEXBOX =====================
  {
    id: "flex-basico",
    category: "flexbox",
    title: "Flexbox: conceitos básicos (flex, direção, alinhamento)",
    level: "Básico",
    description:
      "Flexbox organiza elementos em uma linha (row) ou coluna (col). justify-content alinha no eixo principal e items-* alinha no eixo cruzado. Use o playground para testar cada combinação.",
    tips: [
      "flex: transforma o container em flexbox.",
      "flex-row (padrão) ou flex-col: direção dos itens.",
      "justify-{start|center|end|between|around|evenly}: eixo principal.",
      "items-{start|center|end|stretch}: eixo cruzado (perpendicular).",
    ],
    code: `<div class="flex justify-between items-center bg-slate-100 p-4 rounded-lg h-24">
  <div class="bg-indigo-500 text-white p-3 rounded">Item 1</div>
  <div class="bg-indigo-500 text-white p-3 rounded">Item 2</div>
  <div class="bg-indigo-500 text-white p-3 rounded">Item 3</div>
</div>`,
    plain: {
      html: `<div class="container-flex">
  <div class="item">Item 1</div>
  <div class="item">Item 2</div>
  <div class="item">Item 3</div>
</div>`,
      css: `.container-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f1f5f9;
  padding: 1rem;
  border-radius: 0.5rem;
  height: 6rem;
}

.item {
  background-color: #6366f1;
  color: white;
  padding: 0.75rem;
  border-radius: 0.25rem;
}`,
    },
    playground: {
      kind: "flex",
      intro:
        "Troque a direção, o alinhamento e o espaçamento e observe os itens se reorganizarem em tempo real — o código CSS ao lado muda junto.",
      controls: [
        {
          key: "flexDirection",
          label: "flex-direction",
          type: "select",
          options: ["row", "row-reverse", "column", "column-reverse"],
          default: "row",
        },
        {
          key: "justifyContent",
          label: "justify-content",
          type: "select",
          options: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"],
          default: "flex-start",
        },
        {
          key: "alignItems",
          label: "align-items",
          type: "select",
          options: ["stretch", "flex-start", "center", "flex-end"],
          default: "stretch",
        },
        {
          key: "flexWrap",
          label: "flex-wrap",
          type: "select",
          options: ["nowrap", "wrap", "wrap-reverse"],
          default: "nowrap",
        },
        { key: "gap", label: "gap", type: "range", min: 0, max: 40, step: 4, default: 12, unit: "px" },
      ],
      itemCount: { min: 2, max: 8, default: 4 },
      buildCss(v) {
        return `.container {
  display: flex;
  flex-direction: ${v.flexDirection};
  justify-content: ${v.justifyContent};
  align-items: ${v.alignItems};
  flex-wrap: ${v.flexWrap};
  gap: ${v.gap}px;
}`;
      },
      buildHtml(n) {
        let items = "";
        for (let i = 1; i <= n; i++) {
          items += `  <div class="item">Item ${i}</div>\n`;
        }
        return `<div class="container">\n${items}</div>`;
      },
      extraCss: `.container {
  background-color: #f1f5f9;
  border-radius: 8px;
  padding: 16px;
  min-height: 220px;
}
.item {
  background-color: #6366f1;
  color: white;
  padding: 14px 18px;
  border-radius: 6px;
  text-align: center;
}`,
    },
  },
  {
    id: "flex-crescimento",
    category: "flexbox",
    title: "Flexbox: grow, shrink, basis e wrap",
    level: "Intermediário",
    description:
      "flex-grow define se um item cresce para preencher espaço extra, flex-shrink se ele encolhe quando falta espaço, e flex-wrap permite que os itens quebrem para a próxima linha.",
    tips: [
      "flex-1 é um atalho para flex-grow:1 shrink:1 basis:0% — item cresce igualmente.",
      "flex-none impede o item de crescer ou encolher.",
      "flex-wrap permite quebra de linha quando não há espaço suficiente.",
      "w-32, w-40 etc. definem uma largura de base (basis) antes do grow/shrink.",
    ],
    code: `<div class="flex gap-2 bg-slate-100 p-4 rounded-lg">
  <div class="flex-1 bg-indigo-400 text-white p-3 rounded text-center">flex-1</div>
  <div class="flex-1 bg-indigo-500 text-white p-3 rounded text-center">flex-1</div>
  <div class="flex-none w-24 bg-slate-400 text-white p-3 rounded text-center">flex-none</div>
</div>`,
    plain: {
      html: `<div class="container-flex">
  <div class="item cresce">flex-grow: 1</div>
  <div class="item cresce">flex-grow: 1</div>
  <div class="item fixo">flex: none</div>
</div>`,
      css: `.container-flex {
  display: flex;
  gap: 0.5rem;
  background-color: #f1f5f9;
  padding: 1rem;
  border-radius: 0.5rem;
}

.item {
  color: white;
  padding: 0.75rem;
  border-radius: 0.25rem;
  text-align: center;
}

.cresce {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0%;
  background-color: #818cf8;
}

.fixo {
  flex: none; /* não cresce nem encolhe */
  width: 6rem;
  background-color: #94a3b8;
}`,
    },
  },
  {
    id: "flex-avancado",
    category: "flexbox",
    title: "Flexbox avançado: order e align-self",
    level: "Avançado",
    description:
      "order permite reordenar visualmente os itens sem mudar o HTML. align-self sobrescreve o items-* do container para um item específico.",
    tips: [
      "order-{n}: itens com valores menores aparecem primeiro (padrão é 0).",
      "align-self-{start|center|end}: sobrepõe o alinhamento do container para 1 item.",
      "Muito útil para reordenar em diferentes breakpoints (ex: order-1 md:order-2).",
    ],
    code: `<div class="flex items-stretch gap-3 bg-slate-100 p-4 rounded-lg h-32">
  <div class="order-3 bg-indigo-500 text-white p-3 rounded self-start">
    order-3 / self-start
  </div>
  <div class="order-1 bg-indigo-500 text-white p-3 rounded self-center">
    order-1 / self-center
  </div>
  <div class="order-2 bg-indigo-500 text-white p-3 rounded self-end">
    order-2 / self-end
  </div>
</div>`,
    plain: {
      html: `<div class="container-flex">
  <div class="item terceiro">order: 3 / self-start</div>
  <div class="item primeiro">order: 1 / self-center</div>
  <div class="item segundo">order: 2 / self-end</div>
</div>`,
      css: `.container-flex {
  display: flex;
  align-items: stretch;
  gap: 0.75rem;
  background-color: #f1f5f9;
  padding: 1rem;
  border-radius: 0.5rem;
  height: 8rem;
}

.item {
  background-color: #6366f1;
  color: white;
  padding: 0.75rem;
  border-radius: 0.25rem;
}

.terceiro { order: 3; align-self: flex-start; }
.primeiro { order: 1; align-self: center; }
.segundo  { order: 2; align-self: flex-end; }`,
    },
  },

  // ===================== GRID =====================
  {
    id: "grid-basico",
    category: "grid",
    title: "Grid: conceitos básicos (colunas e gap)",
    level: "Básico",
    description:
      "CSS Grid organiza itens em linhas e colunas ao mesmo tempo. grid-template-columns define quantas colunas o container terá, e gap controla o espaço entre elas. Use o playground para ver o efeito.",
    tips: [
      "display: grid: ativa o modo grid no container.",
      "grid-template-columns: repeat(n, 1fr): divide em n colunas iguais.",
      "gap: espaço entre linhas e colunas (row-gap e column-gap separadamente).",
    ],
    code: `<div class="grid grid-cols-3 gap-3 p-4">
  <div class="bg-indigo-500 text-white p-6 rounded text-center">1</div>
  <div class="bg-indigo-500 text-white p-6 rounded text-center">2</div>
  <div class="bg-indigo-500 text-white p-6 rounded text-center">3</div>
  <div class="bg-indigo-500 text-white p-6 rounded text-center">4</div>
  <div class="bg-indigo-500 text-white p-6 rounded text-center">5</div>
  <div class="bg-indigo-500 text-white p-6 rounded text-center">6</div>
</div>`,
    plain: {
      html: `<div class="grade">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
  <div class="item">5</div>
  <div class="item">6</div>
</div>`,
      css: `.grade {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  padding: 1rem;
}

.item {
  background-color: #6366f1;
  color: white;
  padding: 1.5rem;
  border-radius: 0.25rem;
  text-align: center;
}`,
    },
    playground: {
      kind: "grid",
      intro:
        "Mude o número de colunas, o espaçamento e ative o span para ver como o CSS Grid reorganiza os itens automaticamente.",
      controls: [
        { key: "columns", label: "número de colunas", type: "range", min: 1, max: 6, step: 1, default: 3 },
        { key: "gap", label: "gap", type: "range", min: 0, max: 32, step: 4, default: 12, unit: "px" },
        {
          key: "firstSpan",
          label: "1º item ocupa 2 colunas",
          type: "checkbox",
          default: false,
        },
      ],
      itemCount: { min: 3, max: 9, default: 6 },
      buildCss(v) {
        return `.grade {
  display: grid;
  grid-template-columns: repeat(${v.columns}, 1fr);
  gap: ${v.gap}px;
}
${v.firstSpan ? "\n.item:first-child {\n  grid-column: span 2;\n}" : ""}`;
      },
      buildHtml(n) {
        let items = "";
        for (let i = 1; i <= n; i++) items += `  <div class="item">${i}</div>\n`;
        return `<div class="grade">\n${items}</div>`;
      },
      extraCss: `.grade { background-color: #f1f5f9; border-radius: 8px; padding: 16px; }
.item {
  background-color: #6366f1;
  color: white;
  padding: 20px;
  border-radius: 6px;
  text-align: center;
}`,
    },
  },
  {
    id: "grid-span",
    category: "grid",
    title: "Grid: colunas, linhas e span",
    level: "Intermediário",
    description:
      "Um item pode ocupar mais de uma coluna ou linha usando col-span-N e row-span-N, criando layouts assimétricos como painéis de dashboard.",
    tips: [
      "grid-column: span n: o item ocupa n colunas.",
      "grid-row: span n: o item ocupa n linhas.",
      "grid-column-start/end: controle preciso de onde o item começa/termina.",
    ],
    code: `<div class="grid grid-cols-4 grid-rows-2 gap-3 p-4 h-64">
  <div class="col-span-2 row-span-2 bg-indigo-500 text-white p-4 rounded flex items-center justify-center">
    col-span-2 row-span-2
  </div>
  <div class="col-span-2 bg-indigo-400 text-white p-4 rounded flex items-center justify-center">
    col-span-2
  </div>
  <div class="bg-indigo-300 text-white p-4 rounded flex items-center justify-center">1</div>
  <div class="bg-indigo-300 text-white p-4 rounded flex items-center justify-center">1</div>
</div>`,
    plain: {
      html: `<div class="grade">
  <div class="item destaque">col-span-2 row-span-2</div>
  <div class="item medio">col-span-2</div>
  <div class="item">1</div>
  <div class="item">1</div>
</div>`,
      css: `.grade {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 0.75rem;
  padding: 1rem;
  height: 16rem;
}

.item {
  background-color: #a5b4fc;
  color: white;
  border-radius: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.destaque {
  grid-column: span 2;
  grid-row: span 2;
  background-color: #6366f1;
}

.medio {
  grid-column: span 2;
  background-color: #818cf8;
}`,
    },
  },
  {
    id: "grid-avancado",
    category: "grid",
    title: "Grid avançado: auto-fit, minmax e áreas nomeadas",
    level: "Avançado",
    description:
      "Grids responsivos de verdade podem ser feitos com grid-template-columns usando repeat(auto-fit, minmax(...)), e layouts de página inteira ficam muito mais legíveis com grid-template-areas nomeadas.",
    tips: [
      "grid-template-columns: repeat(auto-fit, minmax(160px,1fr)) cria colunas que se ajustam sozinhas.",
      "minmax(160px,1fr) diz: nunca menor que 160px, mas cresça para dividir o espaço.",
      "Grid areas nomeadas organizam layouts complexos por nome, não por número.",
    ],
    code: `<div class="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-3 p-4">
  <div class="bg-emerald-500 text-white p-6 rounded text-center">auto-fit</div>
  <div class="bg-emerald-500 text-white p-6 rounded text-center">auto-fit</div>
  <div class="bg-emerald-500 text-white p-6 rounded text-center">auto-fit</div>
</div>

<div class="grid grid-cols-4 grid-rows-3 gap-2 p-4 mt-4 h-56"
     style="grid-template-areas: 'header header header header' 'sidebar main main main' 'sidebar footer footer footer';">
  <div style="grid-area: header" class="bg-slate-700 text-white rounded p-2 text-center">header</div>
  <div style="grid-area: sidebar" class="bg-slate-500 text-white rounded p-2 text-center">sidebar</div>
  <div style="grid-area: main" class="bg-indigo-500 text-white rounded p-2 text-center">main</div>
  <div style="grid-area: footer" class="bg-slate-500 text-white rounded p-2 text-center">footer</div>
</div>`,
    plain: {
      html: `<div class="grade-auto">
  <div class="item">auto-fit</div>
  <div class="item">auto-fit</div>
  <div class="item">auto-fit</div>
</div>

<div class="layout">
  <div class="header">header</div>
  <div class="sidebar">sidebar</div>
  <div class="main">main</div>
  <div class="footer">footer</div>
</div>`,
      css: `.grade-auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 0.75rem;
  padding: 1rem;
}
.grade-auto .item {
  background-color: #10b981;
  color: white;
  padding: 1.5rem;
  border-radius: 0.25rem;
  text-align: center;
}

.layout {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 0.5rem;
  height: 14rem;
  margin-top: 1rem;
  grid-template-areas:
    "header header header header"
    "sidebar main main main"
    "sidebar footer footer footer";
}
.layout > div { border-radius: 0.25rem; padding: 0.5rem; text-align: center; color: white; }
.header  { grid-area: header;  background-color: #334155; }
.sidebar { grid-area: sidebar; background-color: #64748b; }
.main    { grid-area: main;    background-color: #6366f1; }
.footer  { grid-area: footer;  background-color: #64748b; }`,
    },
  },

  // ===================== POSICIONAMENTO =====================
  {
    id: "posicionamento",
    category: "posicionamento",
    title: "Position: static, relative, absolute e sticky",
    level: "Intermediário",
    description:
      "position controla como um elemento se posiciona em relação ao fluxo normal do documento ou a outro elemento. É a base para criar badges, tooltips, headers fixos e menus flutuantes. Use o playground para mover a caixa.",
    tips: [
      "static (padrão): segue o fluxo normal, top/left não têm efeito.",
      "relative: fica no fluxo normal, mas serve de referência para filhos absolute.",
      "absolute: sai do fluxo e se posiciona em relação ao ancestral relative mais próximo.",
      "sticky: comporta-se como relative até um ponto do scroll, depois vira fixed.",
    ],
    code: `<div class="relative bg-slate-100 rounded-lg p-6 h-40">
  <p class="text-slate-600">Container com position: relative</p>

  <span class="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
    novo
  </span>

  <div class="absolute bottom-2 left-2 bg-indigo-500 text-white p-2 rounded">
    absolute bottom-left
  </div>
</div>`,
    plain: {
      html: `<div class="pai">
  <p>Container com position: relative</p>
  <span class="badge">novo</span>
  <div class="caixa-absoluta">absolute bottom-left</div>
</div>`,
      css: `.pai {
  position: relative;
  background-color: #f1f5f9;
  border-radius: 0.5rem;
  padding: 1.5rem;
  height: 10rem;
}

.badge {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background-color: #ef4444;
  color: white;
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
}

.caixa-absoluta {
  position: absolute;
  bottom: 0.5rem;
  left: 0.5rem;
  background-color: #6366f1;
  color: white;
  padding: 0.5rem;
  border-radius: 0.25rem;
}`,
    },
    playground: {
      kind: "position",
      intro:
        "Escolha o tipo de position e arraste os sliders de top/left para ver a caixa azul se mover dentro (ou fora) do fluxo normal do container cinza.",
      controls: [
        {
          key: "position",
          label: "position",
          type: "select",
          options: ["static", "relative", "absolute"],
          default: "relative",
        },
        { key: "top", label: "top", type: "range", min: 0, max: 120, step: 4, default: 20, unit: "px" },
        { key: "left", label: "left", type: "range", min: 0, max: 200, step: 4, default: 20, unit: "px" },
      ],
      buildCss(v) {
        const usaOffsets = v.position !== "static";
        return `.caixa {
  position: ${v.position};${
          usaOffsets
            ? `
  top: ${v.top}px;
  left: ${v.left}px;`
            : "\n  /* top/left não têm efeito em position: static */"
        }
}`;
      },
      buildHtml() {
        return `<div class="pai">
  <p>Container (position: relative)</p>
  <div class="caixa">Mova-me!</div>
</div>`;
      },
      extraCss: `.pai {
  position: relative;
  background-color: #f1f5f9;
  border-radius: 8px;
  padding: 20px;
  height: 220px;
  overflow: hidden;
}
.caixa {
  width: 120px;
  background-color: #6366f1;
  color: white;
  padding: 10px;
  border-radius: 6px;
  text-align: center;
}`,
    },
  },
  {
    id: "z-index",
    category: "posicionamento",
    title: "Z-index e empilhamento de camadas",
    level: "Intermediário",
    description:
      "Quando elementos se sobrepõem (geralmente com position absolute/fixed), z-index decide qual fica por cima. Quanto maior o valor, mais próximo da frente (do 'olho do usuário').",
    tips: [
      "z-index só funciona em elementos posicionados (relative, absolute, fixed, sticky).",
      "Elementos sem z-index seguem a ordem do HTML (o último por cima).",
    ],
    code: `<div class="relative h-40 bg-slate-100 rounded-lg">
  <div class="absolute top-6 left-6 w-32 h-32 bg-indigo-400 rounded-lg z-10 flex items-center justify-center text-white">
    z-10
  </div>
  <div class="absolute top-14 left-20 w-32 h-32 bg-emerald-400 rounded-lg z-20 flex items-center justify-center text-white">
    z-20
  </div>
  <div class="absolute top-22 left-36 w-32 h-32 bg-rose-400 rounded-lg z-0 flex items-center justify-center text-white">
    z-0
  </div>
</div>`,
    plain: {
      html: `<div class="pai">
  <div class="caixa azul">z-index: 10</div>
  <div class="caixa verde">z-index: 20</div>
  <div class="caixa rosa">z-index: 0</div>
</div>`,
      css: `.pai {
  position: relative;
  height: 10rem;
  background-color: #f1f5f9;
  border-radius: 0.5rem;
}

.caixa {
  position: absolute;
  width: 8rem;
  height: 8rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.azul  { top: 1.5rem; left: 1.5rem; background-color: #818cf8; z-index: 10; }
.verde { top: 3.5rem; left: 5rem;   background-color: #34d399; z-index: 20; }
.rosa  { top: 5.5rem; left: 9rem;  background-color: #fb7185; z-index: 0;  }`,
    },
  },

  // ===================== RESPONSIVIDADE =====================
  {
    id: "breakpoints",
    category: "responsivo",
    title: "Mobile-first e breakpoints (sm, md, lg, xl, 2xl)",
    level: "Intermediário",
    description:
      "Tailwind é mobile-first: uma classe sem prefixo vale para todas as telas, e prefixos como md: só se aplicam a partir daquele tamanho de tela. Em CSS puro, isso é feito com @media (min-width: ...).",
    tips: [
      "sm: ≥640px · md: ≥768px · lg: ≥1024px · xl: ≥1280px · 2xl: ≥1536px",
      "Escreva primeiro o estilo mobile, depois sobrescreva para telas maiores com @media min-width.",
      "Redimensione a janela do preview para ver os breakpoints em ação.",
    ],
    code: `<div class="p-4 bg-indigo-500 text-white text-center rounded-lg
            text-sm md:text-xl lg:text-3xl
            p-2 md:p-6 lg:p-10">
  Redimensione o preview: esse texto e o padding
  crescem em telas md e lg.
</div>`,
    plain: {
      html: `<div class="caixa">
  Redimensione o preview: esse texto e o padding
  crescem em telas md e lg.
</div>`,
      css: `.caixa {
  background-color: #6366f1;
  color: white;
  text-align: center;
  border-radius: 0.5rem;
  font-size: 0.875rem; /* mobile primeiro */
  padding: 0.5rem;
}

/* a partir de 768px (equivalente ao md:) */
@media (min-width: 768px) {
  .caixa {
    font-size: 1.25rem;
    padding: 1.5rem;
  }
}

/* a partir de 1024px (equivalente ao lg:) */
@media (min-width: 1024px) {
  .caixa {
    font-size: 1.875rem;
    padding: 2.5rem;
  }
}`,
    },
  },
  {
    id: "grid-responsivo",
    category: "responsivo",
    title: "Grid e Flex responsivos na prática",
    level: "Intermediário",
    description:
      "O padrão mais comum é começar com 1 coluna no celular e aumentar o número de colunas conforme a tela cresce, usando media queries para reescrever grid-template-columns em cada breakpoint.",
    tips: [
      "1 coluna no mobile, 2 no tablet (md), 4 no desktop (lg) é o padrão mais usado.",
      "flex-direction: column no mobile, row a partir do tablet.",
    ],
    code: `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 p-4">
  <div class="bg-indigo-500 text-white p-6 rounded text-center">Card 1</div>
  <div class="bg-indigo-500 text-white p-6 rounded text-center">Card 2</div>
  <div class="bg-indigo-500 text-white p-6 rounded text-center">Card 3</div>
  <div class="bg-indigo-500 text-white p-6 rounded text-center">Card 4</div>
</div>`,
    plain: {
      html: `<div class="grade">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
  <div class="card">Card 4</div>
</div>`,
      css: `.grade {
  display: grid;
  grid-template-columns: 1fr; /* 1 coluna no mobile */
  gap: 0.75rem;
  padding: 1rem;
}

.card {
  background-color: #6366f1;
  color: white;
  padding: 1.5rem;
  border-radius: 0.25rem;
  text-align: center;
}

@media (min-width: 768px) {
  .grade { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .grade { grid-template-columns: repeat(4, 1fr); }
}`,
    },
  },
  {
    id: "ocultar-mostrar",
    category: "responsivo",
    title: "Ocultando e mostrando elementos por tamanho de tela",
    level: "Básico",
    description:
      "É comum mostrar um menu diferente no celular e no desktop. Em CSS puro, isso é feito com display:none e uma media query que reverte para display:block a partir de um breakpoint.",
    tips: [
      "Esconda com display:none e reative com @media (min-width) { display: block }.",
      "O inverso também funciona: mostrar só no mobile e esconder a partir do desktop.",
    ],
    code: `<div class="p-4 bg-slate-100 rounded-lg">
  <div class="hidden md:block bg-indigo-500 text-white p-3 rounded text-center">
    Só visível em telas md ou maiores (ex: menu completo de desktop)
  </div>
  <div class="block md:hidden bg-rose-500 text-white p-3 rounded text-center">
    Só visível em telas menores que md (ex: botão hamburguer)
  </div>
</div>`,
    plain: {
      html: `<div class="pai">
  <div class="menu-desktop">
    Só visível em telas md ou maiores (ex: menu completo de desktop)
  </div>
  <div class="menu-mobile">
    Só visível em telas menores que md (ex: botão hamburguer)
  </div>
</div>`,
      css: `.pai { background-color: #f1f5f9; padding: 1rem; border-radius: 0.5rem; }

.menu-desktop {
  display: none; /* escondido por padrão (mobile) */
  background-color: #6366f1;
  color: white;
  padding: 0.75rem;
  border-radius: 0.25rem;
  text-align: center;
}

.menu-mobile {
  display: block; /* visível por padrão (mobile) */
  background-color: #f43f5e;
  color: white;
  padding: 0.75rem;
  border-radius: 0.25rem;
  text-align: center;
}

@media (min-width: 768px) {
  .menu-desktop { display: block; }
  .menu-mobile  { display: none; }
}`,
    },
  },

  // ===================== COMPONENTES =====================
  {
    id: "botoes",
    category: "componentes",
    title: "Botões e estados (hover, focus, active, disabled)",
    level: "Básico",
    description:
      "Botões precisam de feedback visual em cada estado de interação: hover (mouse em cima), focus (selecionado via teclado), active (sendo clicado) e disabled (desabilitado).",
    tips: [
      ":hover muda a cor ao passar o mouse.",
      ":focus destaque de acessibilidade ao navegar por Tab.",
      ":active efeito de 'afundar' o botão ao clicar.",
      ":disabled estado desabilitado.",
    ],
    code: `<div class="flex flex-wrap gap-3 p-4">
  <button class="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white
                 font-medium px-4 py-2 rounded-lg transition
                 focus:outline-none focus:ring-4 focus:ring-indigo-300">
    Primário
  </button>

  <button disabled class="bg-slate-300 text-slate-500 font-medium px-4 py-2
                          rounded-lg cursor-not-allowed opacity-70">
    Desabilitado
  </button>
</div>`,
    plain: {
      html: `<div class="wrapper">
  <button class="btn-primario">Primário</button>
  <button class="btn-primario" disabled>Desabilitado</button>
</div>`,
      css: `.wrapper { display: flex; gap: 0.75rem; padding: 1rem; }

.btn-primario {
  background-color: #4f46e5;
  color: white;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background-color 0.15s, transform 0.1s;
}

.btn-primario:hover {
  background-color: #4338ca;
}

.btn-primario:focus {
  outline: none;
  box-shadow: 0 0 0 4px #a5b4fc;
}

.btn-primario:active {
  transform: scale(0.95);
}

.btn-primario:disabled {
  background-color: #cbd5e1;
  color: #64748b;
  cursor: not-allowed;
  opacity: 0.7;
}`,
    },
  },
  {
    id: "cards",
    category: "componentes",
    title: "Cards de conteúdo",
    level: "Básico",
    description:
      "Um card combina vários conceitos já vistos: box model, bordas, sombra e organização interna para exibir imagem, título, texto e ação.",
    tips: [
      "overflow: hidden no container garante que a imagem respeite o border-radius.",
      ":hover + transition cria uma elevação suave ao passar o mouse.",
    ],
    code: `<div class="max-w-sm mx-auto bg-white rounded-xl border border-slate-200
            shadow-sm hover:shadow-lg transition overflow-hidden">
  <div class="h-32 bg-gradient-to-r from-indigo-400 to-purple-500"></div>
  <div class="p-5">
    <h3 class="text-lg font-bold text-slate-800">Título do Card</h3>
    <p class="text-slate-500 text-sm mt-1">
      Uma breve descrição explicando do que se trata esse card.
    </p>
  </div>
</div>`,
    plain: {
      html: `<div class="card">
  <div class="card-imagem"></div>
  <div class="card-corpo">
    <h3>Título do Card</h3>
    <p>Uma breve descrição explicando do que se trata esse card.</p>
  </div>
</div>`,
      css: `.card {
  max-width: 24rem;
  margin: 0 auto;
  background-color: white;
  border-radius: 0.75rem;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  overflow: hidden;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

.card-imagem {
  height: 8rem;
  background-image: linear-gradient(to right, #818cf8, #a855f7);
}

.card-corpo { padding: 1.25rem; }
.card-corpo h3 { font-size: 1.125rem; font-weight: 700; color: #1e293b; }
.card-corpo p { color: #64748b; font-size: 0.875rem; margin-top: 0.25rem; }`,
    },
  },
  {
    id: "formularios",
    category: "componentes",
    title: "Formulários: inputs, labels e estados de foco",
    level: "Intermediário",
    description:
      "Um bom formulário associa cada <label> ao seu <input> (via for/id), e dá destaque visual claro ao campo em foco usando outline/box-shadow no :focus.",
    tips: [
      "for={id} no label + id no input: acessibilidade (clicar no label foca o input).",
      ":focus com outline:none + box-shadow customizado: destaque no foco.",
      "::placeholder: estiliza a cor do texto de exemplo dentro do input.",
    ],
    code: `<form class="max-w-sm mx-auto space-y-4 p-4">
  <div>
    <label for="nome" class="block text-sm font-medium text-slate-700 mb-1">
      Nome
    </label>
    <input id="nome" type="text" placeholder="Digite seu nome"
           class="w-full border border-slate-300 rounded-lg px-3 py-2
                  focus:outline-none focus:ring-2 focus:ring-indigo-400" />
  </div>
</form>`,
    plain: {
      html: `<form class="formulario">
  <div class="campo">
    <label for="nome">Nome</label>
    <input id="nome" type="text" placeholder="Digite seu nome" />
  </div>
</form>`,
      css: `.formulario { max-width: 24rem; margin: 0 auto; padding: 1rem; }
.campo { margin-bottom: 1rem; }

.campo label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #334155;
  margin-bottom: 0.25rem;
}

.campo input {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  box-sizing: border-box;
}

.campo input::placeholder { color: #94a3b8; }

.campo input:focus {
  outline: none;
  border-color: #818cf8;
  box-shadow: 0 0 0 2px #a5b4fc;
}`,
    },
  },
  {
    id: "form-validacao",
    category: "componentes",
    title: "Formulários: feedback visual de validação com JS",
    level: "Avançado",
    description:
      "Combinando JS com classes condicionais, é possível mudar a borda do input para vermelho ou verde de acordo com a validade do valor digitado, dando feedback imediato ao usuário.",
    tips: [
      "input.addEventListener('input', ...) roda a cada tecla digitada.",
      "classList.toggle('classe', condição) adiciona/remove a classe conforme um booleano.",
      "checkValidity() é um método nativo do HTML para inputs com type='email', required, etc.",
    ],
    code: `<div class="max-w-sm mx-auto p-4">
  <input id="email2" type="email" required placeholder="voce@email.com"
         class="w-full border-2 border-slate-300 rounded-lg px-3 py-2" />
  <p id="msg" class="text-xs mt-1 text-slate-400">Digite um e-mail válido</p>
</div>

<script>
  const input = document.getElementById('email2');
  const msg = document.getElementById('msg');
  input.addEventListener('input', () => {
    const valido = input.checkValidity() && input.value.length > 0;
    input.classList.toggle('border-emerald-500', valido);
    input.classList.toggle('border-red-500', !valido && input.value.length > 0);
    msg.textContent = valido ? 'E-mail válido!' : 'Digite um e-mail válido';
  });
</script>`,
    plain: {
      html: `<div class="wrapper">
  <input id="email2" type="email" required placeholder="voce@email.com" class="campo-email" />
  <p id="msg" class="mensagem">Digite um e-mail válido</p>
</div>

<script>
  const input = document.getElementById('email2');
  const msg = document.getElementById('msg');
  input.addEventListener('input', () => {
    const valido = input.checkValidity() && input.value.length > 0;
    input.classList.toggle('valido', valido);
    input.classList.toggle('invalido', !valido && input.value.length > 0);
    msg.textContent = valido ? 'E-mail válido!' : 'Digite um e-mail válido';
    msg.classList.toggle('texto-valido', valido);
  });
</script>`,
      css: `.wrapper { max-width: 24rem; margin: 0 auto; padding: 1rem; }

.campo-email {
  width: 100%;
  box-sizing: border-box;
  border: 2px solid #cbd5e1;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
}

.campo-email.valido   { border-color: #10b981; }
.campo-email.invalido { border-color: #ef4444; }

.mensagem { font-size: 0.75rem; color: #94a3b8; margin-top: 0.25rem; }
.mensagem.texto-valido { color: #059669; }`,
    },
  },
  {
    id: "navbar",
    category: "componentes",
    title: "Navbar responsiva com menu mobile",
    level: "Avançado",
    description:
      "Uma navbar típica usa flexbox para alinhar logo e links, esconde os links em telas pequenas e mostra um botão de menu que, ao clicar, alterna a visibilidade do menu mobile via JS.",
    tips: [
      "display:none por padrão + media query mostrando os links completos a partir do desktop.",
      "O botão hamburguer some em telas maiores (display:none via media query).",
      "classList.toggle('aberto') no JS abre/fecha o menu mobile.",
    ],
    code: `<nav class="bg-white border-b border-slate-200 px-4 py-3">
  <div class="flex items-center justify-between">
    <span class="font-bold text-indigo-600 text-lg">MinhaMarca</span>
    <div class="hidden md:flex gap-6 text-slate-600 text-sm font-medium">
      <a href="#">Início</a><a href="#">Sobre</a><a href="#">Contato</a>
    </div>
    <button id="btnMenu" class="md:hidden text-slate-600">☰ Menu</button>
  </div>
  <div id="menuMobile" class="hidden md:hidden mt-3 flex flex-col gap-2 text-sm">
    <a href="#">Início</a><a href="#">Sobre</a><a href="#">Contato</a>
  </div>
</nav>

<script>
  document.getElementById('btnMenu').addEventListener('click', () => {
    document.getElementById('menuMobile').classList.toggle('hidden');
  });
</script>`,
    plain: {
      html: `<nav class="navbar">
  <div class="topo">
    <span class="marca">MinhaMarca</span>
    <div class="links-desktop">
      <a href="#">Início</a><a href="#">Sobre</a><a href="#">Contato</a>
    </div>
    <button id="btnMenu" class="botao-menu">☰ Menu</button>
  </div>
  <div id="menuMobile" class="links-mobile escondido">
    <a href="#">Início</a><a href="#">Sobre</a><a href="#">Contato</a>
  </div>
</nav>

<script>
  document.getElementById('btnMenu').addEventListener('click', () => {
    document.getElementById('menuMobile').classList.toggle('escondido');
  });
</script>`,
      css: `.navbar { background: white; border-bottom: 1px solid #e2e8f0; padding: 0.75rem 1rem; }
.topo { display: flex; align-items: center; justify-content: space-between; }
.marca { font-weight: 700; color: #4f46e5; font-size: 1.125rem; }

.links-desktop { display: none; gap: 1.5rem; font-size: 0.875rem; color: #475569; }
.botao-menu { display: block; background: none; border: none; color: #475569; }

.links-mobile { margin-top: 0.75rem; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.875rem; }
.escondido { display: none; }

@media (min-width: 768px) {
  .links-desktop { display: flex; }
  .botao-menu { display: none; }
  .links-mobile { display: none !important; }
}`,
    },
  },
  {
    id: "modal",
    category: "componentes",
    title: "Modal / caixa de diálogo",
    level: "Avançado",
    description:
      "Um modal é um overlay (fundo escurecido, position:fixed cobrindo a tela) com uma caixa de conteúdo centralizada por cima. JS controla quando ele aparece e desaparece.",
    tips: [
      "position: fixed + inset:0 (top/right/bottom/left:0): cobre a tela inteira.",
      "rgba(0,0,0,.5): fundo preto com 50% de opacidade.",
      "display:flex + align-items/justify-content:center no overlay centraliza a caixa.",
      "z-index alto garante que o modal fique acima de qualquer outro conteúdo.",
    ],
    code: `<button id="abrirModal">Abrir modal</button>

<div id="overlay" class="hidden fixed inset-0 bg-black/50 flex items-center justify-center z-50">
  <div class="bg-white rounded-xl p-6 max-w-sm shadow-xl">
    <h3>Título do Modal</h3>
    <button id="fecharModal">Fechar</button>
  </div>
</div>

<script>
  const overlay = document.getElementById('overlay');
  document.getElementById('abrirModal').addEventListener('click', () => overlay.classList.remove('hidden'));
  document.getElementById('fecharModal').addEventListener('click', () => overlay.classList.add('hidden'));
</script>`,
    plain: {
      html: `<button id="abrirModal" class="botao">Abrir modal</button>

<div id="overlay" class="overlay escondido">
  <div class="modal">
    <h3>Título do Modal</h3>
    <p>Esse é o conteúdo do modal.</p>
    <button id="fecharModal" class="botao">Fechar</button>
  </div>
</div>

<script>
  const overlay = document.getElementById('overlay');
  document.getElementById('abrirModal').addEventListener('click', () => {
    overlay.classList.remove('escondido');
  });
  document.getElementById('fecharModal').addEventListener('click', () => {
    overlay.classList.add('escondido');
  });
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.add('escondido');
  });
</script>`,
      css: `.botao {
  background-color: #4f46e5;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  margin: 1rem;
  cursor: pointer;
}

.overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.overlay.escondido { display: none; }

.modal {
  background-color: white;
  border-radius: 0.75rem;
  padding: 1.5rem;
  max-width: 24rem;
  box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1);
}`,
    },
  },
  {
    id: "tabs",
    category: "componentes",
    title: "Abas (Tabs)",
    level: "Avançado",
    description:
      "Tabs mostram um conteúdo diferente sem sair da página. O JS guarda qual aba está ativa, alterna a classe visual do botão clicado e mostra/esconde o painel correspondente.",
    tips: [
      "data-tab é um atributo customizado usado para identificar qual painel abrir.",
      "querySelectorAll percorre todos os botões/painéis de uma vez.",
      "Sempre remova o estado ativo de todos antes de ativar só o clicado.",
    ],
    code: `<div class="flex border-b">
  <button data-tab="1" class="tab-btn ativo">Aba 1</button>
  <button data-tab="2" class="tab-btn">Aba 2</button>
</div>
<p data-panel="1">Conteúdo da Aba 1.</p>
<p data-panel="2" class="hidden">Conteúdo da Aba 2.</p>

<script>
  const botoes = document.querySelectorAll('.tab-btn');
  botoes.forEach((botao) => {
    botao.addEventListener('click', () => {
      document.querySelectorAll('[data-panel]').forEach(p => p.classList.add('hidden'));
      document.querySelector('[data-panel="' + botao.dataset.tab + '"]').classList.remove('hidden');
    });
  });
</script>`,
    plain: {
      html: `<div class="lista-abas">
  <button data-tab="1" class="botao-aba ativo">Aba 1</button>
  <button data-tab="2" class="botao-aba">Aba 2</button>
  <button data-tab="3" class="botao-aba">Aba 3</button>
</div>

<div class="paineis">
  <p data-panel="1">Conteúdo da Aba 1.</p>
  <p data-panel="2" class="escondido">Conteúdo da Aba 2.</p>
  <p data-panel="3" class="escondido">Conteúdo da Aba 3.</p>
</div>

<script>
  const botoes = document.querySelectorAll('.botao-aba');
  botoes.forEach((botao) => {
    botao.addEventListener('click', () => {
      botoes.forEach((b) => b.classList.remove('ativo'));
      botao.classList.add('ativo');
      document.querySelectorAll('[data-panel]').forEach((p) => p.classList.add('escondido'));
      document.querySelector('[data-panel="' + botao.dataset.tab + '"]').classList.remove('escondido');
    });
  });
</script>`,
      css: `.lista-abas { display: flex; border-bottom: 1px solid #e2e8f0; }

.botao-aba {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  border: none;
  background: none;
  border-bottom: 2px solid transparent;
  color: #64748b;
  cursor: pointer;
}

.botao-aba.ativo {
  border-bottom-color: #4f46e5;
  color: #4f46e5;
}

.paineis { padding: 1rem; color: #475569; }
.escondido { display: none; }`,
    },
  },
  {
    id: "accordion",
    category: "componentes",
    title: "Accordion (sanfona)",
    level: "Avançado",
    description:
      "Um accordion expande/recolhe conteúdo ao clicar no cabeçalho. Aqui usamos classList.toggle para mostrar/esconder o corpo e rotacionar o ícone de seta.",
    tips: [
      "transition + transform:rotate(180deg) no ícone dão a sensação de abrir/fechar suavemente.",
      "toggle('escondido') alterna entre mostrar e esconder o conteúdo.",
    ],
    code: `<div class="item-acc">
  <button class="acc-btn">O que é Flexbox? <span class="acc-icon">▾</span></button>
  <div class="acc-body hidden">Flexbox é um modelo de layout unidimensional...</div>
</div>

<script>
  document.querySelectorAll('.acc-btn').forEach((botao) => {
    botao.addEventListener('click', () => {
      botao.nextElementSibling.classList.toggle('hidden');
      botao.querySelector('.acc-icon').classList.toggle('rotate-180');
    });
  });
</script>`,
    plain: {
      html: `<div class="item-acordeao">
  <button class="cabecalho-acc">
    O que é Flexbox?
    <span class="icone-acc">▾</span>
  </button>
  <div class="corpo-acc escondido">
    Flexbox é um modelo de layout unidimensional para organizar itens em
    linha ou coluna com alinhamento flexível.
  </div>
</div>

<script>
  document.querySelectorAll('.cabecalho-acc').forEach((botao) => {
    botao.addEventListener('click', () => {
      botao.nextElementSibling.classList.toggle('escondido');
      botao.querySelector('.icone-acc').classList.toggle('girado');
    });
  });
</script>`,
      css: `.item-acordeao {
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.cabecalho-acc {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background-color: #f8fafc;
  border: none;
  font-weight: 500;
  color: #334155;
  cursor: pointer;
}

.icone-acc { transition: transform 0.2s; }
.icone-acc.girado { transform: rotate(180deg); }

.corpo-acc {
  padding: 0.75rem;
  font-size: 0.875rem;
  color: #475569;
  border-top: 1px solid #e2e8f0;
}

.escondido { display: none; }`,
    },
  },
  {
    id: "tooltip",
    category: "componentes",
    title: "Tooltip (dica flutuante)",
    level: "Intermediário",
    description:
      "Um tooltip fica escondido (opacity:0) por padrão e aparece (opacity:1) quando o mouse passa por cima do elemento pai — feito só com CSS, usando o seletor :hover no pai para afetar o filho.",
    tips: [
      "position:relative no pai serve de referência para o tooltip position:absolute.",
      ".pai:hover .tooltip é a chave: estiliza o filho quando o PAI está em hover.",
      "transition + opacity criam o efeito de fade suave.",
    ],
    code: `<div class="relative group inline-block">
  <button>Passe o mouse aqui</button>
  <div class="absolute opacity-0 group-hover:opacity-100 transition">
    Eu sou o tooltip!
  </div>
</div>`,
    plain: {
      html: `<div class="wrapper-tooltip">
  <button class="botao">Passe o mouse aqui</button>
  <div class="tooltip">Eu sou o tooltip!</div>
</div>`,
      css: `.wrapper-tooltip {
  position: relative;
  display: inline-block;
}

.botao {
  background-color: #4f46e5;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
}

.tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 0.5rem;
  background-color: #1e293b;
  color: white;
  font-size: 0.75rem;
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s;
}

/* a mágica: quando passa o mouse no PAI, o filho .tooltip aparece */
.wrapper-tooltip:hover .tooltip {
  opacity: 1;
}`,
    },
  },

  // ===================== ANIMAÇÕES =====================
  {
    id: "transicoes",
    category: "animacoes",
    title: "Transições (transition, duration, ease)",
    level: "Intermediário",
    description:
      "transition anima suavemente a mudança de propriedades (cor, tamanho, posição...) quando um estado muda (como hover). Use o playground para sentir a diferença entre durações e curvas de aceleração.",
    tips: [
      "transition-property: all anima qualquer propriedade que mudar.",
      "transition-duration: tempo da animação em milissegundos.",
      "transition-timing-function (ease, linear, ease-in-out...): curva de velocidade.",
    ],
    code: `<div class="w-24 h-24 bg-indigo-500 rounded-lg
            transition-all duration-300 ease-in-out
            hover:w-32 hover:h-32 hover:bg-purple-600 hover:rounded-full">
</div>`,
    plain: {
      html: `<div class="caixa-transicao"></div>`,
      css: `.caixa-transicao {
  width: 6rem;
  height: 6rem;
  background-color: #6366f1;
  border-radius: 0.5rem;
  transition-property: all;
  transition-duration: 300ms;
  transition-timing-function: ease-in-out;
}

.caixa-transicao:hover {
  width: 8rem;
  height: 8rem;
  background-color: #9333ea;
  border-radius: 9999px;
}`,
    },
    playground: {
      kind: "transition",
      intro:
        "Ajuste a duração e a curva de aceleração, depois clique no botão para ver a caixa transformar suavemente do estado A para o estado B.",
      controls: [
        { key: "duration", label: "duration", type: "range", min: 100, max: 2000, step: 100, default: 400, unit: "ms" },
        {
          key: "timing",
          label: "timing-function",
          type: "select",
          options: ["ease", "linear", "ease-in", "ease-out", "ease-in-out"],
          default: "ease",
        },
        {
          key: "property",
          label: "propriedade animada",
          type: "select",
          options: ["transform", "background-color", "border-radius"],
          default: "transform",
        },
      ],
      buildCss(v) {
        return `.caixa {
  transition-property: ${v.property};
  transition-duration: ${v.duration}ms;
  transition-timing-function: ${v.timing};
}

.caixa.ativo {
  ${
    v.property === "transform"
      ? "transform: translateX(160px) rotate(20deg);"
      : v.property === "background-color"
      ? "background-color: #ec4899;"
      : "border-radius: 50%;"
  }
}`;
      },
      buildHtml() {
        return `<button id="btnTrigger" class="botao-trigger">Ativar transição</button>
<div class="caixa"></div>`;
      },
      extraCss: `.botao-trigger {
  display:block;
  margin-bottom: 24px;
  background-color:#1e293b;
  color:white;
  border:none;
  padding:8px 16px;
  border-radius:6px;
  cursor:pointer;
}
.caixa {
  width: 64px;
  height: 64px;
  background-color: #6366f1;
  border-radius: 8px;
}`,
      extraScript: `document.getElementById('btnTrigger').addEventListener('click', () => {
  document.querySelector('.caixa').classList.toggle('ativo');
});`,
    },
  },
  {
    id: "transform",
    category: "animacoes",
    title: "Transform: scale, rotate, translate e skew",
    level: "Intermediário",
    description:
      "transform aplica mudanças geométricas ao elemento sem afetar o layout dos outros elementos ao redor. Use o playground para combinar várias transformações ao mesmo tempo.",
    tips: [
      "scale(n): aumenta/diminui o tamanho (scale(1.1) = 110%).",
      "rotate(deg): gira o elemento.",
      "translate(x, y): move o elemento sem tirá-lo do fluxo do documento.",
      "skew(deg): inclina o elemento.",
      "Todas podem ser combinadas numa única propriedade transform.",
    ],
    code: `<div class="w-20 h-20 bg-indigo-500 rounded-lg transition hover:scale-125">
  scale
</div>`,
    plain: {
      html: `<div class="caixa-transform"></div>`,
      css: `.caixa-transform {
  width: 5rem;
  height: 5rem;
  background-color: #6366f1;
  border-radius: 0.5rem;
  transition: transform 0.2s;
}

.caixa-transform:hover {
  transform: scale(1.25);
}`,
    },
    playground: {
      kind: "transform",
      intro:
        "Combine rotação, escala, translação e inclinação — o CSS gerado mostra exatamente como todas essas funções se juntam em uma única propriedade transform.",
      controls: [
        { key: "rotate", label: "rotate", type: "range", min: -180, max: 180, step: 5, default: 0, unit: "deg" },
        { key: "scale", label: "scale", type: "range", min: 50, max: 200, step: 5, default: 100, unit: "%" },
        { key: "translateX", label: "translateX", type: "range", min: -100, max: 100, step: 5, default: 0, unit: "px" },
        { key: "skew", label: "skewY", type: "range", min: -45, max: 45, step: 5, default: 0, unit: "deg" },
      ],
      buildCss(v) {
        return `.caixa {
  transform:
    rotate(${v.rotate}deg)
    scale(${(v.scale / 100).toFixed(2)})
    translateX(${v.translateX}px)
    skewY(${v.skew}deg);
}`;
      },
      buildHtml() {
        return `<div class="area">
  <div class="caixa">transform</div>
</div>`;
      },
      extraCss: `.area {
  background-color: #f1f5f9;
  border-radius: 8px;
  padding: 60px 20px;
  display:flex;
  justify-content:center;
}
.caixa {
  width: 120px;
  height: 80px;
  background-color: #6366f1;
  color:white;
  display:flex;
  align-items:center;
  justify-content:center;
  border-radius: 8px;
  transition: transform 0.15s ease-out;
}`,
    },
  },
  {
    id: "keyframes",
    category: "animacoes",
    title: "Animações contínuas com @keyframes (spin, bounce, pulse)",
    level: "Avançado",
    description:
      "@keyframes define os estágios de uma animação contínua (0% a 100%), e a propriedade animation aplica esses estágios a um elemento — a base de loaders, notificações e indicadores de status.",
    tips: [
      "@keyframes nome { from {...} to {...} } ou usando 0%, 50%, 100%.",
      "animation: nome duration timing-function iteration-count;",
      "infinite faz a animação repetir para sempre (ótimo para loaders).",
    ],
    code: `<div class="loader"></div>

<style>
@keyframes girar {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
.loader {
  width: 2.5rem; height: 2.5rem;
  border: 4px solid #e0e7ff;
  border-top-color: #4f46e5;
  border-radius: 9999px;
  animation: girar 1s linear infinite;
}
</style>`,
    plain: {
      html: `<div class="loader"></div>
<div class="pulso"></div>`,
      css: `@keyframes girar {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

.loader {
  width: 2.5rem;
  height: 2.5rem;
  border: 4px solid #e0e7ff;
  border-top-color: #4f46e5;
  border-radius: 9999px;
  animation: girar 1s linear infinite;
}

@keyframes pulsar {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.4; }
}

.pulso {
  margin-top: 1rem;
  width: 6rem;
  height: 1rem;
  background-color: #cbd5e1;
  border-radius: 0.25rem;
  animation: pulsar 2s ease-in-out infinite;
}`,
    },
  },

  // ===================== JS & DOM =====================
  {
    id: "seletores",
    category: "js",
    title: "Selecionando elementos: querySelector e getElementById",
    level: "Básico",
    description:
      "Antes de manipular a página com JS, é preciso 'pegar' o elemento desejado. querySelector aceita qualquer seletor CSS (classe, id, tag), enquanto getElementById busca apenas por id.",
    tips: [
      "document.getElementById('x'): busca por id, o mais rápido.",
      "document.querySelector('.classe'): pega o primeiro elemento que casa com o seletor.",
      "document.querySelectorAll('.classe'): pega todos, retorna uma NodeList.",
    ],
    code: `<p id="paragrafo">Texto original</p>
<button id="botaoTrocar">Trocar texto</button>

<script>
  const paragrafo = document.getElementById('paragrafo');
  document.querySelector('#botaoTrocar').addEventListener('click', () => {
    paragrafo.textContent = 'Texto trocado via JavaScript!';
  });
</script>`,
    plain: {
      html: `<p id="paragrafo">Texto original</p>
<button id="botaoTrocar" class="botao">Trocar texto</button>

<script>
  const paragrafo = document.getElementById('paragrafo');
  const botao = document.querySelector('#botaoTrocar');

  botao.addEventListener('click', () => {
    paragrafo.textContent = 'Texto trocado via JavaScript!';
    paragrafo.classList.add('destaque');
  });
</script>`,
      css: `.botao {
  background-color: #4f46e5;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
}

.destaque {
  color: #4f46e5;
  font-weight: 700;
}`,
    },
  },
  {
    id: "eventos",
    category: "js",
    title: "Eventos: addEventListener (click, input, mouseover)",
    level: "Básico",
    description:
      "Eventos são 'ganchos' que executam uma função quando algo acontece: um clique, uma tecla digitada, o mouse passando por cima, etc. addEventListener é a forma moderna de escutá-los.",
    tips: [
      "'click': disparado ao clicar em qualquer elemento.",
      "'input': disparado a cada mudança em um campo de texto.",
      "'mouseover' / 'mouseout': quando o mouse entra/sai de um elemento.",
      "A função recebe um objeto 'event' com detalhes do que aconteceu.",
    ],
    code: `<input id="campo" type="text" placeholder="Digite algo..." />
<p id="saida">Você digitou: (nada ainda)</p>

<script>
  const campo = document.getElementById('campo');
  const saida = document.getElementById('saida');
  campo.addEventListener('input', (event) => {
    saida.textContent = 'Você digitou: ' + event.target.value;
  });
</script>`,
    plain: {
      html: `<input id="campo" type="text" placeholder="Digite algo..." class="input" />
<p id="saida" class="saida">Você digitou: (nada ainda)</p>

<script>
  const campo = document.getElementById('campo');
  const saida = document.getElementById('saida');
  campo.addEventListener('input', (event) => {
    saida.textContent = 'Você digitou: ' + event.target.value;
  });
</script>`,
      css: `.input {
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  width: 100%;
  box-sizing: border-box;
}

.saida {
  margin-top: 0.75rem;
  color: #64748b;
  font-size: 0.875rem;
}`,
    },
  },
  {
    id: "classlist",
    category: "js",
    title: "Manipulando classes: add, remove, toggle e contains",
    level: "Intermediário",
    description:
      "classList é a forma correta de manipular classes CSS via JS — muito mais seguro do que mexer diretamente na string className.",
    tips: [
      "classList.add('x') / .remove('x'): adiciona ou remove uma classe.",
      "classList.toggle('x'): adiciona se não tem, remove se já tem.",
      "classList.contains('x'): retorna true/false — útil para checar estado atual.",
    ],
    code: `<div id="caixa" class="caixa">Clique nos botões abaixo</div>
<button id="btnToggle">toggle "ativo"</button>

<script>
  document.getElementById('btnToggle').addEventListener('click', () => {
    document.getElementById('caixa').classList.toggle('ativo');
  });
</script>`,
    plain: {
      html: `<div id="caixa" class="caixa">Clique no botão abaixo</div>
<button id="btnToggle" class="botao">toggle "ativo"</button>

<script>
  document.getElementById('btnToggle').addEventListener('click', () => {
    document.getElementById('caixa').classList.toggle('ativo');
  });
</script>`,
      css: `.caixa {
  background-color: #e2e8f0;
  padding: 2rem;
  border-radius: 0.5rem;
  text-align: center;
  transition: background-color 0.2s, color 0.2s;
  margin-bottom: 1rem;
}

.caixa.ativo {
  background-color: #10b981;
  color: white;
}

.botao {
  background-color: #4f46e5;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
}`,
    },
  },
  {
    id: "dom-conteudo",
    category: "js",
    title: "Manipulando conteúdo: textContent, innerHTML e createElement",
    level: "Intermediário",
    description:
      "Além de mudar estilos, o JS pode criar e inserir novos elementos na página dinamicamente — a base de qualquer lista de tarefas, feed ou tabela dinâmica.",
    tips: [
      "textContent: define/lê texto puro (mais seguro, sem interpretar HTML).",
      "innerHTML: define/lê HTML — cuidado ao inserir conteúdo de usuários (risco de XSS).",
      "document.createElement('tag') + appendChild(): cria e insere um elemento novo.",
    ],
    code: `<input id="novoItem" type="text" placeholder="Nova tarefa..." />
<button id="btnAdicionar">+</button>
<ul id="lista"></ul>

<script>
  document.getElementById('btnAdicionar').addEventListener('click', () => {
    const input = document.getElementById('novoItem');
    if (!input.value.trim()) return;
    const item = document.createElement('li');
    item.textContent = input.value;
    document.getElementById('lista').appendChild(item);
    input.value = '';
  });
</script>`,
    plain: {
      html: `<div class="linha">
  <input id="novoItem" type="text" placeholder="Nova tarefa..." class="input" />
  <button id="btnAdicionar" class="botao">+</button>
</div>
<ul id="lista" class="lista"></ul>

<script>
  const input = document.getElementById('novoItem');
  const lista = document.getElementById('lista');

  document.getElementById('btnAdicionar').addEventListener('click', () => {
    if (input.value.trim() === '') return;
    const item = document.createElement('li');
    item.textContent = input.value;
    item.className = 'item-lista';
    lista.appendChild(item);
    input.value = '';
  });
</script>`,
      css: `.linha { display: flex; gap: 0.5rem; }
.input { flex: 1; border: 1px solid #cbd5e1; border-radius: 0.5rem; padding: 0.5rem 0.75rem; }
.botao { background-color: #4f46e5; color: white; border: none; padding: 0 1rem; border-radius: 0.5rem; }

.lista { list-style: none; padding: 0; margin-top: 1rem; }
.item-lista {
  background-color: #f1f5f9;
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  color: #334155;
  margin-bottom: 0.5rem;
}`,
    },
  },
  {
    id: "form-js",
    category: "js",
    title: "Capturando dados de formulário com JS",
    level: "Avançado",
    description:
      "Ao escutar o evento 'submit' de um formulário, é possível interceptar o envio padrão (preventDefault), ler os valores digitados e processá-los com JS antes de decidir o que fazer.",
    tips: [
      "event.preventDefault(): impede o recarregamento padrão da página no submit.",
      "Sempre valide os dados antes de usar (nunca confie cegamente no input do usuário).",
    ],
    code: `<form id="formulario">
  <input id="nomeUsuario" type="text" placeholder="Seu nome" required />
  <button type="submit">Enviar</button>
</form>
<p id="resultado"></p>

<script>
  document.getElementById('formulario').addEventListener('submit', (event) => {
    event.preventDefault();
    const nome = document.getElementById('nomeUsuario').value;
    document.getElementById('resultado').textContent = 'Bem-vindo(a), ' + nome + '!';
  });
</script>`,
    plain: {
      html: `<form id="formulario" class="formulario">
  <input id="nomeUsuario" type="text" placeholder="Seu nome" required class="input" />
  <button type="submit" class="botao">Enviar</button>
</form>
<p id="resultado" class="resultado"></p>

<script>
  const form = document.getElementById('formulario');
  const resultado = document.getElementById('resultado');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nome = document.getElementById('nomeUsuario').value;
    resultado.textContent = 'Bem-vindo(a), ' + nome + '! Formulário enviado sem recarregar a página.';
    resultado.classList.add('sucesso');
  });
</script>`,
      css: `.formulario { display: flex; flex-direction: column; gap: 0.75rem; max-width: 20rem; }
.input { border: 1px solid #cbd5e1; border-radius: 0.5rem; padding: 0.5rem 0.75rem; }
.botao { background-color: #4f46e5; color: white; border: none; padding: 0.5rem; border-radius: 0.5rem; cursor: pointer; }

.resultado { font-size: 0.875rem; color: #64748b; margin-top: 0.5rem; }
.resultado.sucesso { color: #059669; font-weight: 500; }`,
    },
  },

  // ===================== AVANÇADO =====================
  {
    id: "dark-mode",
    category: "avancado",
    title: "Dark mode com CSS puro",
    level: "Avançado",
    description:
      "A forma mais simples de implementar dark mode em CSS puro é usar uma classe (ex: .dark) na tag <html>, e sobrescrever as regras de cor sempre que o ancestral tiver essa classe.",
    tips: [
      "html.dark .card sobrescreve .card só quando a página está em modo escuro.",
      "document.documentElement.classList.toggle('dark'): alterna o tema inteiro via JS.",
      "Salvar a preferência no localStorage mantém a escolha do usuário entre visitas.",
    ],
    code: `<div class="card">
  <h3>Card com Dark Mode</h3>
  <button id="btnTema">Alternar tema</button>
</div>

<script>
  document.getElementById('btnTema').addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });
</script>`,
    plain: {
      html: `<div class="card">
  <h3>Card com Dark Mode</h3>
  <button id="btnTema" class="botao">Alternar tema</button>
  <p>Clique no botão para alternar entre claro e escuro.</p>
</div>

<script>
  document.getElementById('btnTema').addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });
</script>`,
      css: `.card {
  background-color: white;
  color: #1e293b;
  padding: 1.5rem;
  border-radius: 0.5rem;
  transition: background-color 0.2s, color 0.2s;
}

.botao {
  background-color: #e2e8f0;
  color: #334155;
  border: none;
  padding: 0.375rem 0.75rem;
  border-radius: 0.5rem;
  cursor: pointer;
}

/* estas regras só se aplicam quando <html> tem a classe "dark" */
html.dark .card {
  background-color: #0f172a;
  color: white;
}

html.dark .botao {
  background-color: #334155;
  color: white;
}`,
    },
  },
  {
    id: "css-vars",
    category: "avancado",
    title: "Variáveis CSS customizadas (custom properties)",
    level: "Avançado",
    description:
      "Variáveis CSS (--nome-da-variavel) guardam valores reutilizáveis (cores, espaçamentos) que podem ser lidos com var(--nome) e até alterados dinamicamente via JS, algo que valores fixos não fazem.",
    tips: [
      "Defina variáveis com --cor-primaria: #6366f1; dentro de :root (escopo global) ou de um elemento.",
      "Use var(--cor-primaria) em qualquer propriedade CSS.",
      "element.style.setProperty('--cor-primaria', novaCor) muda o valor via JS em tempo real.",
    ],
    code: `<div id="caixaVar" style="--cor-primaria: #6366f1;">
  Essa cor de fundo vem de uma variável CSS
</div>
<button data-cor="#059669">Verde</button>

<script>
  document.querySelectorAll('[data-cor]').forEach((botao) => {
    botao.addEventListener('click', () => {
      document.getElementById('caixaVar').style.setProperty('--cor-primaria', botao.dataset.cor);
    });
  });
</script>`,
    plain: {
      html: `<div id="caixaVar" class="caixa-var">
  Essa cor de fundo vem de uma variável CSS (--cor-primaria)
</div>

<div class="opcoes">
  <button data-cor="#6366f1" class="bolinha" style="background:#6366f1"></button>
  <button data-cor="#059669" class="bolinha" style="background:#059669"></button>
  <button data-cor="#e11d48" class="bolinha" style="background:#e11d48"></button>
</div>

<script>
  const caixa = document.getElementById('caixaVar');
  document.querySelectorAll('.bolinha').forEach((botao) => {
    botao.addEventListener('click', () => {
      caixa.style.setProperty('--cor-primaria', botao.dataset.cor);
    });
  });
</script>`,
      css: `:root {
  --cor-primaria: #6366f1;
}

.caixa-var {
  background-color: var(--cor-primaria);
  color: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  transition: background-color 0.2s;
}

.opcoes { display: flex; gap: 0.5rem; margin-top: 1rem; }

.bolinha {
  width: 2rem;
  height: 2rem;
  border-radius: 9999px;
  border: none;
  cursor: pointer;
}`,
    },
  },
  {
    id: "dashboard-completo",
    category: "avancado",
    title: "Projeto guiado: dashboard responsivo completo",
    level: "Avançado",
    description:
      "Um exemplo juntando quase tudo: grid responsivo para os cards de estatística, flexbox para o cabeçalho, sombras, transições no hover e responsividade mobile-first — tudo em CSS puro ao lado do Tailwind.",
    tips: [
      "Repare como cada card reutiliza a mesma 'receita' de estilos (background, radius, shadow, padding).",
      "grid-template-columns: 1fr, depois repeat(2,1fr) e repeat(4,1fr) via media queries é o padrão mais comum de dashboards.",
      "Esse é o momento de juntar box model + flex + grid + cores + estados, tudo junto.",
    ],
    code: `<div class="p-4 bg-slate-50">
  <div class="flex justify-between items-center mb-6">
    <h2 class="text-xl font-bold">Dashboard de Vendas</h2>
    <button class="bg-indigo-600 text-white px-4 py-2 rounded-lg">+ Novo relatório</button>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <p class="text-slate-400 text-xs">Vendas hoje</p>
      <p class="text-2xl font-bold">R$ 4.230</p>
    </div>
  </div>
</div>`,
    plain: {
      html: `<div class="dashboard">
  <div class="cabecalho">
    <h2>Dashboard de Vendas</h2>
    <button class="botao-novo">+ Novo relatório</button>
  </div>

  <div class="grade-stats">
    <div class="stat-card">
      <p class="stat-label">Vendas hoje</p>
      <p class="stat-valor">R$ 4.230</p>
    </div>
    <div class="stat-card">
      <p class="stat-label">Novos clientes</p>
      <p class="stat-valor">128</p>
    </div>
    <div class="stat-card">
      <p class="stat-label">Taxa de conversão</p>
      <p class="stat-valor sucesso">3.4%</p>
    </div>
    <div class="stat-card">
      <p class="stat-label">Cancelamentos</p>
      <p class="stat-valor erro">2</p>
    </div>
  </div>
</div>`,
      css: `.dashboard { background-color: #f8fafc; padding: 1rem; }

.cabecalho {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.cabecalho h2 { font-size: 1.25rem; font-weight: 700; color: #1e293b; }

.botao-novo {
  background-color: #4f46e5;
  color: white;
  border: none;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
}

.grade-stats {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .grade-stats { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .grade-stats { grid-template-columns: repeat(4, 1fr); }
}

.stat-card {
  background-color: white;
  padding: 1rem;
  border-radius: 0.75rem;
  border: 1px solid #f1f5f9;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  transition: box-shadow 0.2s;
}
.stat-card:hover {
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
}

.stat-label {
  color: #94a3b8;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-valor { font-size: 1.5rem; font-weight: 700; color: #1e293b; margin-top: 0.25rem; }
.stat-valor.sucesso { color: #059669; }
.stat-valor.erro { color: #e11d48; }`,
    },
  },
];
