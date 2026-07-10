// Lógica de navegação, renderização de código, preview ao vivo e playgrounds interativos.

const state = {
  currentId: null,
  search: "",
  viewMode: "tailwind", // "tailwind" | "css"
  playgroundValues: {}, // valores atuais dos controles do playground da lição ativa
};

const sidebarEl = document.getElementById("sidebar-nav");
const searchInput = document.getElementById("search-input");
const lessonTitleEl = document.getElementById("lesson-title");
const lessonLevelEl = document.getElementById("lesson-level");
const lessonDescEl = document.getElementById("lesson-description");
const lessonTipsEl = document.getElementById("lesson-tips");
const codeOutputEl = document.getElementById("code-output");
const previewFrame = document.getElementById("preview-frame");
const copyBtn = document.getElementById("copy-btn");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const sidebarAside = document.getElementById("sidebar");
const progressEl = document.getElementById("progress-count");
const modeTailwindBtn = document.getElementById("mode-tailwind-btn");
const modeCssBtn = document.getElementById("mode-css-btn");
const playgroundSection = document.getElementById("playground-section");
const playgroundControls = document.getElementById("playground-controls");
const playgroundIntro = document.getElementById("playground-intro");
const playgroundCode = document.getElementById("playground-code");
const playgroundFrame = document.getElementById("playground-frame");

const LEVEL_STYLES = {
  Básico: "bg-emerald-100 text-emerald-700",
  Intermediário: "bg-amber-100 text-amber-700",
  Avançado: "bg-rose-100 text-rose-700",
};

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Highlighter simples baseado em regex, sem dependências externas.
function highlight(code) {
  let out = escapeHtml(code);

  out = out.replace(/(&lt;!--[\s\S]*?--&gt;|\/\*[\s\S]*?\*\/)/g, '<span class="tok-comment">$1</span>');
  out = out.replace(/(&lt;\/?)([a-zA-Z0-9-]+)/g, '$1<span class="tok-tag">$2</span>');
  out = out.replace(/([a-zA-Z-]+)(=)(&quot;|")/g, '<span class="tok-attr">$1</span>$2$3');
  out = out.replace(/(&quot;[^&]*?&quot;|"[^"]*")/g, '<span class="tok-string">$1</span>');
  out = out.replace(
    /\b(const|let|var|function|return|if|else|new|document|addEventListener|querySelector|querySelectorAll|classList|forEach|true|false)\b/g,
    '<span class="tok-keyword">$1</span>'
  );
  // Propriedades CSS (palavra seguida de dois-pontos)
  out = out.replace(/^(\s*)([a-zA-Z-]+)(:)/gm, '$1<span class="tok-attr">$2</span>$3');
  // Seletores CSS simples (linha terminando em { )
  out = out.replace(/^([.#]?[a-zA-Z0-9_-]+(?:,\s*[.#]?[a-zA-Z0-9_-]+)*)(\s*\{)/gm, '<span class="tok-tag">$1</span>$2');

  return out;
}

function buildPreviewDoc({ html, css, useTailwind }) {
  const head = useTailwind
    ? `<script src="https://cdn.tailwindcss.com"><\/script>
<script>tailwind.config = { darkMode: 'class' };<\/script>`
    : `<style>${css}</style>`;

  return `<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8" />
${head}
<style>
  body { font-family: ui-sans-serif, system-ui, sans-serif; margin: 0; }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
</style>
</head>
<body class="bg-white text-slate-800">
${html}
</body>
</html>`;
}

function renderSidebar() {
  const term = state.search.trim().toLowerCase();
  sidebarEl.innerHTML = "";
  let visibleCount = 0;

  CATEGORIES.forEach((cat) => {
    const lessonsInCat = LESSONS.filter((l) => l.category === cat.id).filter(
      (l) => !term || l.title.toLowerCase().includes(term) || l.description.toLowerCase().includes(term)
    );
    if (lessonsInCat.length === 0) return;
    visibleCount += lessonsInCat.length;

    const group = document.createElement("div");
    group.className = "mb-2";

    const heading = document.createElement("p");
    heading.className = "px-3 pt-4 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400";
    heading.textContent = cat.label;
    group.appendChild(heading);

    lessonsInCat.forEach((lesson) => {
      const btn = document.createElement("button");
      const isActive = lesson.id === state.currentId;
      btn.className =
        "w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition " +
        (isActive ? "bg-indigo-600 text-white font-medium" : "text-slate-600 hover:bg-slate-100");
      const playgroundBadge = lesson.playground
        ? '<span class="text-[10px] shrink-0" title="tem playground interativo">🎛️</span>'
        : "";
      btn.innerHTML = `<span class="truncate">${escapeHtml(lesson.title)}</span>${playgroundBadge}`;
      btn.addEventListener("click", () => selectLesson(lesson.id));
      group.appendChild(btn);
    });

    sidebarEl.appendChild(group);
  });

  if (visibleCount === 0) {
    sidebarEl.innerHTML = `<p class="text-sm text-slate-400 p-4">Nenhuma lição encontrada.</p>`;
  }
  progressEl.textContent = `${LESSONS.length} lições`;
}

function updateModeButtons() {
  const isTailwind = state.viewMode === "tailwind";
  modeTailwindBtn.className =
    "text-xs px-3 py-1.5 rounded-md transition font-medium " +
    (isTailwind ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700");
  modeCssBtn.className =
    "text-xs px-3 py-1.5 rounded-md transition font-medium " +
    (!isTailwind ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700");
}

function renderCodeAndPreview() {
  const lesson = LESSONS.find((l) => l.id === state.currentId);
  if (!lesson) return;

  updateModeButtons();

  if (state.viewMode === "tailwind") {
    codeOutputEl.innerHTML = highlight(lesson.code);
    previewFrame.srcdoc = buildPreviewDoc({ html: lesson.code, css: "", useTailwind: true });
  } else {
    const plain = lesson.plain || { html: "<!-- CSS puro ainda não disponível para esta lição -->", css: "" };
    const combined = `${plain.html}\n\n<style>\n${plain.css}\n</style>`;
    codeOutputEl.innerHTML = highlight(combined);
    previewFrame.srcdoc = buildPreviewDoc({ html: plain.html, css: plain.css, useTailwind: false });
  }
}

// ===================== PLAYGROUND =====================

function getPlaygroundValues(lesson) {
  if (!state.playgroundValues[lesson.id]) {
    const values = {};
    (lesson.playground.controls || []).forEach((c) => (values[c.key] = c.default));
    if (lesson.playground.itemCount) values.itemCount = lesson.playground.itemCount.default;
    state.playgroundValues[lesson.id] = values;
  }
  return state.playgroundValues[lesson.id];
}

function renderPlayground(lesson) {
  if (!lesson.playground) {
    playgroundSection.classList.add("hidden");
    return;
  }
  playgroundSection.classList.remove("hidden");
  playgroundIntro.textContent = lesson.playground.intro || "";

  const values = getPlaygroundValues(lesson);

  playgroundControls.innerHTML = "";
  (lesson.playground.controls || []).forEach((control) => {
    const wrap = document.createElement("label");
    wrap.className = "block text-xs text-slate-300 space-y-1";

    if (control.type === "select") {
      wrap.innerHTML = `<span class="font-medium text-slate-200">${escapeHtml(control.label)}</span>`;
      const select = document.createElement("select");
      select.className = "w-full bg-slate-800 border border-slate-700 rounded-md px-2 py-1.5 text-slate-100 text-sm";
      control.options.forEach((opt) => {
        const optionEl = document.createElement("option");
        optionEl.value = opt;
        optionEl.textContent = opt;
        if (opt === values[control.key]) optionEl.selected = true;
        select.appendChild(optionEl);
      });
      select.addEventListener("change", () => {
        values[control.key] = select.value;
        updatePlaygroundOutput(lesson);
      });
      wrap.appendChild(select);
    } else if (control.type === "range") {
      const valueLabel = document.createElement("span");
      valueLabel.className = "font-medium text-slate-200";
      valueLabel.textContent = `${control.label}: ${values[control.key]}${control.unit || ""}`;
      wrap.appendChild(valueLabel);

      const range = document.createElement("input");
      range.type = "range";
      range.min = control.min;
      range.max = control.max;
      range.step = control.step;
      range.value = values[control.key];
      range.className = "w-full accent-indigo-500";
      range.addEventListener("input", () => {
        values[control.key] = Number(range.value);
        valueLabel.textContent = `${control.label}: ${values[control.key]}${control.unit || ""}`;
        updatePlaygroundOutput(lesson);
      });
      wrap.appendChild(range);
    } else if (control.type === "checkbox") {
      wrap.className = "flex items-center gap-2 text-xs text-slate-300";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = !!values[control.key];
      checkbox.className = "accent-indigo-500";
      checkbox.addEventListener("change", () => {
        values[control.key] = checkbox.checked;
        updatePlaygroundOutput(lesson);
      });
      wrap.innerHTML = "";
      const span = document.createElement("span");
      span.className = "font-medium text-slate-200";
      span.textContent = control.label;
      wrap.appendChild(checkbox);
      wrap.appendChild(span);
    }

    playgroundControls.appendChild(wrap);
  });

  if (lesson.playground.itemCount) {
    const ic = lesson.playground.itemCount;
    const wrap = document.createElement("label");
    wrap.className = "block text-xs text-slate-300 space-y-1";
    const valueLabel = document.createElement("span");
    valueLabel.className = "font-medium text-slate-200";
    valueLabel.textContent = `número de itens: ${values.itemCount}`;
    wrap.appendChild(valueLabel);

    const range = document.createElement("input");
    range.type = "range";
    range.min = ic.min;
    range.max = ic.max;
    range.step = 1;
    range.value = values.itemCount;
    range.className = "w-full accent-indigo-500";
    range.addEventListener("input", () => {
      values.itemCount = Number(range.value);
      valueLabel.textContent = `número de itens: ${values.itemCount}`;
      updatePlaygroundOutput(lesson);
    });
    wrap.appendChild(range);
    playgroundControls.appendChild(wrap);
  }

  updatePlaygroundOutput(lesson);
}

function updatePlaygroundOutput(lesson) {
  const values = getPlaygroundValues(lesson);
  const pg = lesson.playground;

  const css = pg.buildCss(values);
  const html = pg.buildHtml ? pg.buildHtml(values.itemCount) : "";

  playgroundCode.innerHTML = highlight(css);

  const fullCss = (pg.extraCss || "") + "\n" + css;
  const script = pg.extraScript ? `<script>${pg.extraScript}<\/script>` : "";
  playgroundFrame.srcdoc = `<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: ui-sans-serif, system-ui, sans-serif; margin: 0; padding: 16px; background:white; }
  ${fullCss}
</style>
</head>
<body>
${html}
${script}
</body>
</html>`;
}

// ===================== SELEÇÃO DE LIÇÃO =====================

function selectLesson(id) {
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson) return;

  state.currentId = id;
  state.viewMode = "tailwind";

  lessonTitleEl.textContent = lesson.title;
  lessonLevelEl.textContent = lesson.level;
  lessonLevelEl.className =
    "text-xs font-semibold px-2 py-1 rounded-full " + (LEVEL_STYLES[lesson.level] || "bg-slate-100 text-slate-600");
  lessonDescEl.textContent = lesson.description;

  lessonTipsEl.innerHTML = "";
  (lesson.tips || []).forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    lessonTipsEl.appendChild(li);
  });

  renderCodeAndPreview();
  renderPlayground(lesson);
  renderSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (window.innerWidth < 1024) {
    sidebarAside.classList.add("-translate-x-full");
  }

  history.replaceState(null, "", "#" + id);
}

modeTailwindBtn.addEventListener("click", () => {
  state.viewMode = "tailwind";
  renderCodeAndPreview();
});
modeCssBtn.addEventListener("click", () => {
  state.viewMode = "css";
  renderCodeAndPreview();
});

copyBtn.addEventListener("click", async () => {
  const text = codeOutputEl.textContent;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copiado!";
    setTimeout(() => (copyBtn.textContent = original), 1500);
  } catch (e) {
    alert("Não foi possível copiar automaticamente. Selecione o código manualmente.");
  }
});

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderSidebar();
});

mobileMenuBtn.addEventListener("click", () => {
  sidebarAside.classList.toggle("-translate-x-full");
});

// Inicialização
const initialId = window.location.hash.replace("#", "");
renderSidebar();
selectLesson(LESSONS.some((l) => l.id === initialId) ? initialId : LESSONS[0].id);
