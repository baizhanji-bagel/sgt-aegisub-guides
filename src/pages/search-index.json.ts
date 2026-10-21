import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { entryHref } from '../site';

/**
 * 构建时生成全站搜索索引：/search-index.json
 *
 * 内容是 Markdown 的纯文本化结果——保留代码块里的文字（方便搜 `\fscx` 这类标签），
 * 去掉围栏、链接地址、标题井号等标记。
 */
const toPlainText = (markdown: string): string =>
  markdown
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/^\[\^[^\]]+\]:.*$/gm, ' ')
    .replace(/\[\^[^\]]+\]/g, '')
    .replace(/\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/g, ' ')
    .replace(/^```[^\n]*$/gm, ' ')
    .replace(/`([^`\n]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, ' ')
    .replace(/[*_~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs', ({ data }) => !data.draft);

  const items = docs.map((entry) => ({
    id: entry.id,
    title: entry.data.title,
    group: entry.data.group,
    description: entry.data.description ?? '',
    href: entryHref(entry.id),
    text: toPlainText(entry.body ?? ''),
  }));

  return new Response(JSON.stringify(items), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
};
