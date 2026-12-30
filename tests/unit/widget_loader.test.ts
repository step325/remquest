// Nessun test esistente esegue public/index.html: qui se ne prova lo script.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const root = new URL('../../', import.meta.url);
const html = readFileSync(new URL('public/index.html', root), 'utf8');
const source = /<script[^>]*>([\s\S]*?)<\/script>/.exec(html)?.[1] ?? '';

/** Esegue la pagina con quella query e restituisce gli script che caricherebbe. */
function loadedScripts(search: string): string[] {
  const loaded: string[] = [];
  const body = {
    innerHTML: '',
    textContent: '',
    appendChild: (script: { src: string }) => loaded.push(script.src),
  };
  const document = { body, createElement: () => ({ type: '', src: '' }) };
  vm.runInNewContext(source, { window: { location: { search } }, document, URLSearchParams, Object });
  return loaded;
}

test('the page loads every widget of the plugin', () => {
  const widgets = readdirSync(new URL('src/widgets/', root)).filter((f) => f.endsWith('.tsx'));
  assert.ok(widgets.length > 0);
  for (const file of widgets) {
    const name = file.replace(/\.tsx$/, '');
    assert.deepEqual(loadedScripts(`?widgetName=${name}`), [`./${name}-sandbox.js`]);
  }
});

test('the page loads nothing when the widget name is missing or is not a plain name', () => {
  const bad = ['https://evil.test/x.js?', '//evil.test/x', 'data:text/javascript,1//', '../x', 'a/b', ''];
  assert.deepEqual(loadedScripts(''), []);
  for (const name of bad) {
    assert.deepEqual(loadedScripts(`?widgetName=${encodeURIComponent(name)}`), [], name);
  }
});
