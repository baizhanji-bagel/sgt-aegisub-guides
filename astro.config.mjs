// @ts-check
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { ass, srt } from './src/syntaxes.mjs';
import { ruby } from './src/ruby.mjs';

/**
 * 本地装到的 `yaml` 只有 CommonJS 构建（`dist/index.js` 里是 `require`），
 * 而 Astro 的内容集合在 Vite 的模块运行器里按 ESM 求值它，会报
 * `require is not defined`。这里把 `yaml` 指到同包里的 ESM 构建（`browser/index.js`）。
 *
 * pnpm 把依赖放在 node_modules/.pnpm/<包名>@<版本>/node_modules/<包名>/ 下，
 * 所以按目录名找，找不到就退回默认解析。
 */
function resolveYamlEsm() {
  try {
    const pnpmRoot = new URL('./node_modules/.pnpm/', import.meta.url);
    const dir = readdirSync(pnpmRoot).find((name) => name.startsWith('yaml@'));
    if (!dir) return undefined;
    return fileURLToPath(new URL(`./${dir}/node_modules/yaml/browser/index.js`, pnpmRoot));
  } catch {
    return undefined;
  }
}

const yamlEsm = resolveYamlEsm();

// https://astro.build/config
export default defineConfig({
  site: 'https://baizhanji-bagel.github.io',
  base: '/sgt-aegisub-guides',
  output: 'static',
  markdown: {
    // Sätteri 是 Astro 7 默认的 Markdown 处理器，这里只改脚注的文案。
    processor: satteri({
      features: {
        gfm: {
          footnotes: {
            label: '脚注',
            backLabel: '返回正文 {reference}',
          },
        },
      },
      // {汉字|reading} → <ruby>，见 src/ruby.mjs
      hastPlugins: [ruby],
    }),
    shikiConfig: {
      // 明暗各一套高对比配色：token 会带上 --shiki-light / --shiki-dark 两组颜色，
      // 由 global.css 按当前主题取用（见 `.prose pre .astro-code span`）。
      themes: {
        light: 'github-light-high-contrast',
        dark: 'github-dark-high-contrast',
      },
      defaultColor: false,
      wrap: true,
      // Shiki 没有内置 ASS / SRT，这两个是 src/syntaxes.mjs 里手写的。
      langs: [ass, srt],
    },
  },
  vite: {
    resolve: {
      alias: {
        ...(yamlEsm ? { yaml: yamlEsm } : {}),
        // picomatch 4.x 同样是纯 CJS，见 src/picomatch-esm.mjs
        picomatch: fileURLToPath(new URL('./src/picomatch-esm.mjs', import.meta.url)),
      },
    },
  },
});
