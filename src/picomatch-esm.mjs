/**
 * picomatch 4.x 只有 CommonJS 构建（`index.js` 里是 `require`）。
 * Vite 8 的模块运行器把 inline 的依赖当 ESM 执行，于是 `astro sync` / `build`
 * 会报 `require is not defined`。
 *
 * 这里提供一个 ESM 外壳：外表是 ESM（有 default export），内部用 Node 的
 * `createRequire` 去加载真正的 CJS 实现，绕开模块运行器。
 * 做法与 astro.config.mjs 里给 `yaml` 的处理一致。
 */
import { createRequire } from 'node:module';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const pnpmRoot = fileURLToPath(new URL('../node_modules/.pnpm/', import.meta.url));

const dir = readdirSync(pnpmRoot)
  .filter((name) => name.startsWith('picomatch@4.'))
  .sort()
  .pop();

if (!dir) {
  throw new Error('找不到 picomatch 4.x，node_modules 可能不完整');
}

const picomatch = require(join(pnpmRoot, dir, 'node_modules/picomatch/index.js'));

export default picomatch;
