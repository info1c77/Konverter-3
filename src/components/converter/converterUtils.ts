import { marked } from "marked";

marked.use({ breaks: true, gfm: true });

const VOID_ELEMENTS = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input",
  "link", "meta", "param", "source", "track", "wbr",
]);

// Добавляет Bootstrap-классы к сгенерированным элементам для привлекательного вида.
export function enhanceHtmlBootstrap(html: string): string {
  const doc = new DOMParser().parseFromString(
    `<div id="__root">${html}</div>`,
    "text/html"
  );
  const root = doc.getElementById("__root");
  if (!root) return html;

  root.querySelectorAll("table").forEach((t) => {
    t.classList.add(
      "table",
      "table-striped",
      "table-hover",
      "table-bordered",
      "table-sm",
      "align-middle",
      "my-3"
    );
  });

  root.querySelectorAll("thead").forEach((th) => th.classList.add("table-dark"));

  root.querySelectorAll("img").forEach((i) =>
    i.classList.add("img-fluid", "rounded", "shadow-sm", "my-3")
  );

  root.querySelectorAll("blockquote").forEach((b) => {
    b.classList.add("blockquote", "border-start", "border-primary", "border-4", "ps-3", "my-3");
  });

  root.querySelectorAll("pre").forEach((p) => {
    p.classList.add("bg-dark", "text-light", "p-3", "rounded", "my-3", "overflow-auto");
  });

  root.querySelectorAll("pre > code").forEach((c) => {
    c.classList.remove("bg-dark", "text-light");
    c.classList.add("d-block");
  });

  root.querySelectorAll("code:not(pre code)").forEach((c) => {
    c.classList.add("bg-light", "text-danger", "px-1", "py-0", "rounded", "border");
  });

  root.querySelectorAll("h1").forEach((h) => h.classList.add("border-bottom", "pb-2", "mb-3", "mt-4"));
  root.querySelectorAll("h2").forEach((h) => h.classList.add("border-bottom", "pb-2", "mb-3", "mt-4"));
  root.querySelectorAll("h3, h4, h5, h6").forEach((h) => h.classList.add("mt-4", "mb-2"));

  root.querySelectorAll("a").forEach((a) => a.classList.add("text-decoration-underline"));

  root.querySelectorAll("ul, ol").forEach((l) => l.classList.add("my-2"));

  return root.innerHTML;
}

// Красивое форматирование HTML с отступами, с сохранением блоков <pre>.
export function formatHtml(html: string): string {
  const preBlocks: string[] = [];
  let work = html.replace(/<pre[^>]*>[\s\S]*?<\/pre>/gi, (m) => {
    preBlocks.push(m);
    return `\n__PRE_${preBlocks.length - 1}__\n`;
  });

  work = work.replace(/>\s+</g, "><").replace(/></g, ">\n<");
  const tokens = work.split("\n");
  let indent = 0;
  const lines: string[] = [];

  for (const raw of tokens) {
    const token = raw.trim();
    if (!token) continue;

    if (token.startsWith("</")) indent = Math.max(0, indent - 1);

    const pad = "  ".repeat(indent);

    const preMatch = token.match(/^__PRE_(\d+)__$/);
    if (preMatch) {
      const block = preBlocks[Number(preMatch[1])];
      const blockLines = block.split("\n").map((l, i) =>
        i === 0 ? pad + l : pad + "  " + l
      );
      lines.push(...blockLines);
      continue;
    }

    lines.push(pad + token);

    if (
      token.startsWith("<") &&
      !token.startsWith("</") &&
      !token.startsWith("<!") &&
      !token.endsWith("/>")
    ) {
      const m = token.match(/^<([a-zA-Z0-9]+)/);
      const tag = m?.[1]?.toLowerCase();
      if (tag && !VOID_ELEMENTS.has(tag) && !token.includes(`</${tag}>`)) indent++;
    }
  }

  return lines.join("\n");
}

export function buildFullHtmlDocument(bodyHtml: string, title = "Документ"): string {
  const indentedBody = bodyHtml
    .split("\n")
    .map((l) => (l ? "      " + l : l))
    .join("\n");

  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">
</head>
<body>
  <div class="container my-5">
    <article class="markdown-content">
${indentedBody}
    </article>
  </div>
</body>
</html>`;
}

export function convertMarkdown(
  md: string,
  title = "Документ"
): { enhanced: string; fullDocument: string } {
  const raw = marked.parse(md, { async: false }) as string;
  const enhanced = enhanceHtmlBootstrap(raw);
  const formatted = formatHtml(enhanced);
  const fullDocument = buildFullHtmlDocument(formatted, title);
  return { enhanced, fullDocument };
}
