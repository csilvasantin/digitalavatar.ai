// Fondo transparente opt-in (13-dic-2026): ?transparent=1 deja solo el avatar, sin caja ni degradado; sin el parametro nada cambia.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const leer = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

for (const p of ['nube.html', 'vectorial.html']) {
  test(p + ': transparent=1 es opt-in y deja html/body sin fondo', () => {
    const h = leer(p);
    assert.match(h, /transparent=\(1\|true\)/, 'lee el parametro');
    assert.match(h, /classList\.add\("transp"\)/);
    assert.match(h, /html\.transp, html\.transp body\{background:transparent !important/);
    assert.match(h, /html\.transp #stage::before/);
    // todo lo transparente cuelga de html.transp: sin clase no se aplica nada
    const css = h.slice(h.indexOf('Fondo transparente opt-in'));
    for (const linea of css.split('\n').filter((l) => /^\s*html\./.test(l))) assert.match(linea, /^\s*html\.transp/);
  });
}
