// Run after npm run build with node --test scripts/colored-theme.test.mjs
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { Colored } from '../dist/index.mjs';

for (const [format, icons] of Object.entries({
  esm: Colored,
  cjs: createRequire(import.meta.url)('../dist/index.cjs').Colored,
})) {
  test(`${format}: only the nine file icons get themed layers`, () => {
    for (const name of ['FileAudio', 'FileCsv', 'FileDoc', 'FileHtml', 'FileMd',
      'FilePptx', 'FileTxt', 'FileVideo', 'FileXls']) {
      const svg = icons[name].render({}, null);
      const paths = svg.props.children.map(child => child.props);
      assert.equal(paths[0].opacity, 'var(--bs-icon-file-paper-opacity, 0.09)', name);
      assert.equal(paths.filter(p => p.fill.includes('-badge,')).length, 1, name);
      assert.ok(paths.some(p => p.fill === 'var(--bs-icon-file-label, white)'), name);
      assert.ok(paths.every(p => p.fill.startsWith('var(--bs-icon-file-')), name);
    }
    assert.doesNotMatch(JSON.stringify(icons.Folder.render({}, null)), /--bs-icon-file-/);
  });
}
