import { getCollection, type CollectionEntry } from 'astro:content';

/* =========================================================
   站点常量
   ========================================================= */

/** 站点级常量：改这里就能改全站文案。 */
export const SITE = {
  title: 'Aegisub 时轴指南',
  shortTitle: 'Aegisub 指南',
  description: '面向字幕组时轴的 Aegisub 与 ASS 字幕教程。',
  tagline: '看完就能过字幕组的时轴测试',
  author: '绿茶字幕组',
  repo: 'https://github.com/baizhanji-bagel/sgt-aegisub-guides',
  accent: '#00A381',
} as const;

export const GROUP_ORDER = ['开始', '基础', '规范', 'ASS 标签'] as const;

/* =========================================================
   部署路径（astro.config.mjs 的 base）
   ========================================================= */

/**
 * 构建时注入的 base，形如 `/sgt-aegisub-guides/`，根目录部署时是 `/`。
 * 这里去掉尾斜杠，方便直接拼接：`/sgt-aegisub-guides` 或 `''`。
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** 给站内绝对路径补上 base 前缀；外链、锚点、相对路径原样返回。 */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${BASE}${path}`;
}

/** 去掉 pathname 里的 base 前缀，用来做站内导航高亮比较。 */
export function stripBase(pathname: string): string {
  if (!BASE) return pathname;
  return pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
}

/* =========================================================
   文档与导航
   ========================================================= */

export type DocEntry = CollectionEntry<'docs'>;

export interface NavLink {
  title: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  name: string;
  items: NavLink[];
}

/** `aegisub-basic/index` → `aegisub-basic`；`index` → `''`。 */
export function entrySlug(id: string): string {
  if (id === 'index') return '';
  return id.endsWith('/index') ? id.slice(0, -'/index'.length) : id;
}

/** content collection 的 id → 站点路径。 */
export function entryHref(id: string): string {
  const slug = entrySlug(id);
  return withBase(slug ? `/docs/${slug}/` : '/docs/');
}

function groupRank(name: string): number {
  const index = GROUP_ORDER.indexOf(name as (typeof GROUP_ORDER)[number]);
  return index === -1 ? GROUP_ORDER.length : index;
}

/** 取全部已发布教程，按「分组 → 组内顺序 → 标题」排好。 */
export async function getSortedDocs(): Promise<DocEntry[]> {
  const entries = await getCollection('docs', ({ data }) => !data.draft);
  return entries.sort((a, b) => {
    const rank = groupRank(a.data.group) - groupRank(b.data.group);
    if (rank !== 0) return rank;
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    return a.data.title.localeCompare(b.data.title, 'zh-CN');
  });
}

/** 侧边栏数据：按分组把文档收进导航。 */
export async function getNav(): Promise<NavGroup[]> {
  const groups: NavGroup[] = [];
  for (const entry of await getSortedDocs()) {
    const name = entry.data.group;
    let group = groups.find((item) => item.name === name);
    if (!group) {
      group = { name, items: [] };
      groups.push(group);
    }
    group.items.push({
      title: entry.data.title,
      href: entryHref(entry.id),
      description: entry.data.description,
    });
  }
  return groups;
}

/** 按侧边栏顺序摊平，用于「上一篇 / 下一篇」。 */
export async function getFlatNav(): Promise<NavLink[]> {
  const groups = await getNav();
  return groups.flatMap((group) => group.items);
}

/** 找到当前页面的上一篇 / 下一篇。 */
export function getNeighbours(links: NavLink[], currentHref: string) {
  const index = links.findIndex((link) => link.href === currentHref);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: index > 0 ? links[index - 1] : undefined,
    next: index < links.length - 1 ? links[index + 1] : undefined,
  };
}
