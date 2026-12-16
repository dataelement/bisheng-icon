import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { themeFileIcon } from './scripts/colored-theme';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  esbuildPlugins: [{
    name: 'colored-file-theme',
    setup(build) {
      build.onLoad({ filter: /[\\/]colored[\\/]File\w+\.tsx$/ }, async ({ path }) => ({
        contents: themeFileIcon(basename(path, '.tsx'), await readFile(path, 'utf8')),
        loader: 'tsx',
      }));
    },
  }],
  treeshake: true,
  external: ['react', 'react-dom'],
  outExtension({ format }) {
    return { js: format === 'esm' ? '.mjs' : '.cjs' };
  },
});
