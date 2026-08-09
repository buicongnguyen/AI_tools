import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const checkOnly = process.argv.includes("--check");

const editions = [
  {
    source: "PROFESSIONAL_PRACTICE_GUIDE.md",
    output: "professional-practice-guide-en.html",
    lang: "en",
    locale: "en_US",
    description: "An evidence-based professional practice guide for AI-assisted software engineering with Claude Code and Codex.",
    browserTitle: "Professional AI Engineering with Claude Code + Codex",
    sourceLabel: "English Markdown",
    otherLabel: "Tiếng Việt",
    otherHref: "professional-practice-guide-vi.html",
    guideLabel: "Interactive guide",
    onThisPage: "On this page",
    diagramCaption: "Risk-controlled engineering loop",
    edgeLabel: "Decision paths",
    sourceCodeLabel: "Show Mermaid source",
    tableSuffix: "reference table"
  },
  {
    source: "PROFESSIONAL_PRACTICE_GUIDE_VI.md",
    output: "professional-practice-guide-vi.html",
    lang: "vi",
    locale: "vi_VN",
    description: "Hướng dẫn thực hành chuyên nghiệp dựa trên bằng chứng cho kỹ thuật phần mềm với Claude Code và Codex.",
    browserTitle: "Kỹ thuật phần mềm chuyên nghiệp với Claude Code và Codex",
    sourceLabel: "Markdown tiếng Việt",
    otherLabel: "English",
    otherHref: "professional-practice-guide-en.html",
    guideLabel: "Hướng dẫn tương tác",
    onThisPage: "Nội dung trang",
    diagramCaption: "Vòng lặp kỹ thuật có kiểm soát rủi ro",
    edgeLabel: "Các nhánh quyết định",
    sourceCodeLabel: "Xem mã Mermaid",
    tableSuffix: "bảng tham khảo"
  }
];

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

function renderInline(value) {
  const tokens = [];
  const token = (html) => {
    const key = `@@TOKEN${tokens.length}@@`;
    tokens.push(html);
    return key;
  };
  let text = String(value);
  text = text.replace(/`([^`]+)`/g, (_, code) => token(`<code>${escapeHtml(code)}</code>`));
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const safeLabel = escapeHtml(label).replace(/@@TOKEN(\d+)@@/g, (match, index) => tokens[Number(index)] ?? match);
    return token(`<a href="${escapeHtml(href)}">${safeLabel}</a>`);
  });
  text = escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return text.replace(/@@TOKEN(\d+)@@/g, (match, index) => tokens[Number(index)] ?? match);
}

function slugify(value, used) {
  let base = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/`/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "section";
  if (/^[0-9]/.test(base)) base = `section-${base}`;
  let slug = base;
  let suffix = 2;
  while (used.has(slug)) slug = `${base}-${suffix++}`;
  used.add(slug);
  return slug;
}

function tableCells(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function renderDiagram(code, edition, sequence) {
  const nodes = new Map();
  const edges = [];
  const parseNode = (text) => {
    const match = text.match(/^\s*([A-Z])(?:\["([^"]+)"\]|\{"([^"]+)"\})?/);
    if (!match) return null;
    const explicitLabel = match[2] || match[3];
    const node = { id: match[1], label: explicitLabel || nodes.get(match[1]) || match[1] };
    if (explicitLabel || !nodes.has(node.id)) nodes.set(node.id, node.label);
    return node;
  };
  for (const line of code.split(/\r?\n/)) {
    const from = parseNode(line);
    const arrow = line.indexOf("-->");
    if (!from || arrow < 0) continue;
    const to = parseNode(line.slice(arrow + 3));
    if (!to) continue;
    const branch = line.match(/--\s*"([^"]+)"\s*-->/)?.[1] || "";
    edges.push({ from: from.id, to: to.id, branch });
  }
  const diagramId = `diagram-${sequence}`;
  const edgeMarkup = edges.map(({ from, to, branch }) => `
    <div class="diagram-edge">
      <span class="diagram-node">${escapeHtml(nodes.get(from) || from)}</span>
      <span class="diagram-arrow">${branch ? `${escapeHtml(branch)} ` : ""}<span aria-hidden="true">→</span></span>
      <span class="diagram-node">${escapeHtml(nodes.get(to) || to)}</span>
    </div>`).join("");
  return `<figure class="diagram-card" aria-labelledby="${diagramId}-caption">
    <figcaption id="${diagramId}-caption">${edition.diagramCaption}</figcaption>
    <p class="diagram-label">${edition.edgeLabel}</p>
    <div class="diagram-edges">${edgeMarkup}</div>
    <details><summary>${edition.sourceCodeLabel}</summary><pre tabindex="0"><code>${escapeHtml(code)}</code></pre></details>
  </figure>`;
}

function renderMarkdown(markdown, edition) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const usedIds = new Set();
  const toc = [];
  const output = [];
  const titleLine = lines.find((line) => line.startsWith("# ")) || "# Professional practice guide";
  const title = titleLine.slice(2).trim();
  let currentSection = title;
  let diagramCount = 0;
  let index = lines.indexOf(titleLine) + 1;

  const isBlockStart = (line, next = "") => {
    const trimmed = line.trim();
    return !trimmed || /^#{2,6}\s/.test(trimmed) || /^```/.test(trimmed) || /^>/.test(trimmed) || /^[-*]\s/.test(trimmed) || /^\d+\.\s/.test(trimmed) || (trimmed.startsWith("|") && /^\|?\s*:?-+/.test(next.trim()));
  };

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();
    if (!trimmed) { index += 1; continue; }

    const heading = trimmed.match(/^(#{2,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = slugify(text, usedIds);
      if (level <= 3) toc.push({ level, text, id });
      if (level === 2) currentSection = text;
      output.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
      index += 1;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const language = trimmed.slice(3).trim();
      const code = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) code.push(lines[index++]);
      index += 1;
      if (language === "mermaid") output.push(renderDiagram(code.join("\n"), edition, ++diagramCount));
      else output.push(`<pre tabindex="0"><code class="language-${escapeHtml(language || "text")}">${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    if (trimmed.startsWith("|") && index + 1 < lines.length && /^\|?\s*:?-+/.test(lines[index + 1].trim())) {
      const headers = tableCells(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) rows.push(tableCells(lines[index++]));
      output.push(`<div class="table-wrap"><table><caption>${renderInline(currentSection)} — ${edition.tableSuffix}</caption><thead><tr>${headers.map((cell) => `<th scope="col">${renderInline(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index].trim())) quote.push(lines[index++].trim().replace(/^>\s?/, ""));
      output.push(`<blockquote><p>${renderInline(quote.join(" "))}</p></blockquote>`);
      continue;
    }

    if (/^[-*]\s/.test(trimmed) || /^\d+\.\s/.test(trimmed)) {
      const ordered = /^\d+\.\s/.test(trimmed);
      const pattern = ordered ? /^\d+\.\s+(.+)$/ : /^[-*]\s+(.+)$/;
      const items = [];
      while (index < lines.length) {
        const match = lines[index].trim().match(pattern);
        if (!match) break;
        let value = match[1];
        const checkbox = value.match(/^\[([ xX])\]\s*(.*)$/);
        if (checkbox) value = `<span class="check" aria-hidden="true">${checkbox[1].toLowerCase() === "x" ? "☑" : "☐"}</span> ${renderInline(checkbox[2])}`;
        else value = renderInline(value);
        items.push(`<li>${value}</li>`);
        index += 1;
      }
      output.push(`<${ordered ? "ol" : "ul"}>${items.join("")}</${ordered ? "ol" : "ul"}>`);
      continue;
    }

    const paragraph = [trimmed];
    index += 1;
    while (index < lines.length && !isBlockStart(lines[index], lines[index + 1] || "")) paragraph.push(lines[index++].trim());
    output.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
  }

  return { title, body: output.join("\n"), toc };
}

function pageTemplate(edition, rendered) {
  const canonical = `https://buicongnguyen.github.io/AI_tools/${edition.output}`;
  const toc = rendered.toc.map(({ level, text, id }) => `<a class="toc-level-${level}" href="#${id}">${renderInline(text)}</a>`).join("\n");
  return `<!doctype html>
<html lang="${edition.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(edition.description)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${escapeHtml(rendered.title)}">
  <meta property="og:description" content="${escapeHtml(edition.description)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${edition.locale}">
  <title>${escapeHtml(edition.browserTitle)}</title>
  <link rel="stylesheet" href="assets/accessibility.css">
  <link rel="stylesheet" href="assets/professional-guide.css">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="guide-hero">
    <div class="guide-wrap">
      <nav class="guide-actions" aria-label="Language and guide links">
        <a class="pill active" href="${edition.output}" aria-current="page">${edition.sourceLabel}</a>
        <a class="pill" href="${edition.otherHref}">${edition.otherLabel}</a>
        <a class="pill" href="professional-ai-engineering.html">${edition.guideLabel}</a>
        <button class="pill theme-toggle" id="theme-toggle" type="button" aria-pressed="false">◐ Theme</button>
      </nav>
      <p class="eyebrow">Verified 2026-08-09 · Evidence-first practice</p>
      <h1>${escapeHtml(rendered.title)}</h1>
      <p>${escapeHtml(edition.description)}</p>
    </div>
  </header>
  <div class="guide-layout guide-wrap">
    <aside class="toc" aria-label="${edition.onThisPage}">
      <strong>${edition.onThisPage}</strong>
      ${toc}
    </aside>
    <main id="main-content" class="guide-content">
      ${rendered.body}
    </main>
  </div>
  <footer><div class="guide-wrap"><a href="${edition.source}">${edition.sourceLabel}</a> · <a href="index.html">AI Engineering Launchpad</a></div></footer>
  <script>
    const button = document.getElementById("theme-toggle");
    button.addEventListener("click", () => {
      const dark = document.documentElement.dataset.theme !== "dark";
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      button.setAttribute("aria-pressed", String(dark));
    });
  </script>
</body>
</html>
`;
}

const mismatches = [];
for (const edition of editions) {
  const markdown = fs.readFileSync(path.join(root, edition.source), "utf8");
  const expected = pageTemplate(edition, renderMarkdown(markdown, edition));
  const outputPath = path.join(root, edition.output);
  if (checkOnly) {
    if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, "utf8") !== expected) mismatches.push(edition.output);
  } else {
    fs.writeFileSync(outputPath, expected, "utf8");
    console.log(`✓ Built ${edition.output} from ${edition.source}`);
  }
}

if (mismatches.length) {
  console.error(`Generated guide pages are stale: ${mismatches.join(", ")}. Run npm run build:guides.`);
  process.exit(1);
}
if (checkOnly) console.log("✓ Generated professional guide pages match their Markdown sources.");
