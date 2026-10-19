/**
 * 注音（ruby）语法：`{汉字|reading}` → `<ruby>汉字<rt>reading</rt></ruby>`
 *
 * 作为 Sätteri 的 hast 插件运行，也就是在 Markdown 转成 HTML 之后处理文本节点，
 * 所以正文里写 `{分支|fork}` 就会渲染成带上标注音的样子。
 *
 * 刻意跳过代码块和行内代码（`<pre>` / `<code>`）里的内容，避免把 ASS 标签之类的东西误伤。
 */

const PATTERN = /\{([^{}|\r\n]+)\|([^{}|\r\n]+)\}/g;

const SKIP_TAGS = new Set(['code', 'pre', 'script', 'style']);

/** @type {any} */
export const ruby = {
  name: 'ruby-annotation',
  text(node, ctx) {
    const value = node.value;
    if (typeof value !== 'string' || !value.includes('|')) return;

    const parent = ctx.parent?.(node);
    if (parent && parent.type === 'element' && SKIP_TAGS.has(parent.tagName)) return;

    PATTERN.lastIndex = 0;
    const out = [];
    let cursor = 0;
    let match;

    while ((match = PATTERN.exec(value))) {
      if (match.index > cursor) {
        out.push({ type: 'text', value: value.slice(cursor, match.index) });
      }
      out.push({
        type: 'element',
        tagName: 'ruby',
        properties: {},
        children: [
          { type: 'text', value: match[1] },
          {
            type: 'element',
            tagName: 'rt',
            properties: {},
            children: [{ type: 'text', value: match[2] }],
          },
        ],
      });
      cursor = match.index + match[0].length;
    }

    if (out.length === 0) return;
    if (cursor < value.length) out.push({ type: 'text', value: value.slice(cursor) });
    ctx.replaceNode(node, out);
  },
};
