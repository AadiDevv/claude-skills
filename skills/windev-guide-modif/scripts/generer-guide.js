// Génère un guide HTML de modification WinDev à partir d'une spec JSON.
// Usage : node generer-guide.js <spec.json> <sortie.html>
// Le code d'origine est relu dans le fichier source converti en texte (spec.source),
// les lignes ajoutées / complétées / supprimées sont surlignées.
const fs = require('fs');
const path = require('path');

const [specPath, outPath] = process.argv.slice(2);
if (!specPath || !outPath) {
  console.error('Usage : node generer-guide.js <spec.json> <sortie.html>');
  process.exit(1);
}
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
// Une étape peut avoir sa propre `source` (ex. relecture d'un code collé par l'utilisateur).
const cache = {};
const lire = src => (cache[src] ??= fs.readFileSync(src, 'utf8').split(/\r?\n/));
const indentYaml = spec.indentYaml ?? 9; // indentation YAML devant le code dans le .wdw converti
const lecteur = b => {
  const lignes = lire(b.source || spec.source);
  const indent = b.indentYaml ?? indentYaml;
  return n => {
    if (n < 1 || n > lignes.length) throw new Error(`Ligne ${n} hors du fichier source`);
    return lignes[n - 1].replace(new RegExp(`^ {0,${indent}}`), '');
  };
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function rendreBloc(b) {
  const L = lecteur(b);
  const appends = b.appends || {};
  const after = b.after || {};
  const before = b.before || {};
  const suppr = new Set((b.suppr || []).map(Number));
  const rows = [];
  const final = [];
  let nb = 0;
  const ajout = a => {
    rows.push(`<tr class="add"><td class="m">+</td><td><code>${esc(a) || ' '}</code></td></tr>`);
    final.push(a);
  };
  for (let n = b.from; n <= b.to; n++) {
    if (before[n]) { nb++; before[n].forEach(ajout); }
    const src = L(n);
    if (suppr.has(n)) {
      nb++;
      rows.push(`<tr class="del"><td class="m">−</td><td><code>${esc(src) || ' '}</code></td></tr>`);
    } else if (appends[n] !== undefined) {
      nb++;
      const base = src.replace(/\s+$/, '');
      rows.push(`<tr class="mod"><td class="m">~</td><td><code>${esc(base)}<mark>${esc(appends[n])}</mark></code></td></tr>`);
      final.push(base + appends[n]);
    } else {
      rows.push(`<tr><td class="m"></td><td><code>${esc(src) || ' '}</code></td></tr>`);
      final.push(src);
    }
    if (after[n]) { nb++; after[n].forEach(ajout); }
  }
  return { html: rows.join('\n'), final: final.join('\r\n'), nb };
}

let num = 0;
const titreEtape = (t, ou) => `
  <h2><span class="num">${++num}</span>${t}</h2>
  ${ou && ou.length ? `<p class="ou">${ou.join(' &rsaquo; ')}</p>` : ''}`;

let corps = '';
let codes = '';
for (const e of spec.etapes) {
  if (e.from) {
    const r = rendreBloc(e);
    const id = `bloc${num + 1}`;
    codes += `codes[${JSON.stringify(id)}] = ${JSON.stringify(r.final)};\n`;
    corps += `<section>${titreEtape(e.titre, e.ou)}
  ${e.notes ? `<ul>${e.notes.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
  ${e.alerte ? `<p class="warn">${e.alerte}</p>` : ''}
  <div class="bar">${e.extrait
    ? `<span><b>${r.nb}</b> endroit(s) modifié(s). Extrait de l'événement : corriger à la main, ne pas remplacer tout l'événement.</span>`
    : `<span><b>${r.nb}</b> endroit(s) modifié(s). ${e.consigne || "Le plus rapide : Ctrl+A dans l'événement, puis coller le code complet."}</span>
    <button data-copy="${id}">Copier le code complet</button>`}
  </div>
  <table class="code"><tbody>
${r.html}
  </tbody></table>
</section>`;
  } else {
    // Étape libre : tableau de champs/colonnes, liste, ou HTML.
    corps += `<section>${titreEtape(e.titre, e.ou)}
  ${e.alerte ? `<p class="warn">${e.alerte}</p>` : ''}
  ${e.tableau ? `<table class="cols"><thead><tr>${e.tableau.entetes.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>
  ${e.tableau.lignes.map(l => `<tr>${l.map((c, i) => `<td>${i === 0 ? `<code>${c}</code>` : c}</td>`).join('')}</tr>`).join('\n  ')}
  </tbody></table>` : ''}
  ${e.liste ? `<ul>${e.liste.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
  ${e.html || ''}
</section>`;
  }
}

const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(spec.titreOnglet || spec.titre)}</title>
<style>
:root{--bg:#fbfbfa;--fg:#1d1d1b;--mute:#6b6b66;--line:#e4e3df;--code:#f3f2ef;--add:#dff3e1;--addm:#1f7a33;--mod:#fff2c7;--modm:#8a6100;--del:#fbe1df;--delm:#a12a1f;--mark:#ffd95a;--btn:#1d1d1b;--btnfg:#fff}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#171716;--fg:#ececea;--mute:#9a9a94;--line:#2e2e2b;--code:#1f1f1d;--add:#173a20;--addm:#6fd38a;--mod:#3a3112;--modm:#e8c25a;--del:#3d1714;--delm:#f08a80;--mark:#7a5f00;--btn:#ececea;--btnfg:#171716}}
body{background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,Segoe UI,sans-serif;margin:0}
main{max-width:1100px;margin:0 auto;padding:24px 16px 80px}
h1{font-size:22px;margin:0 0 4px}h2{font-size:18px;margin:40px 0 4px;display:flex;align-items:center;gap:10px}
.num{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--fg);color:var(--bg);font-size:14px}
.ou{color:var(--mute);margin:0 0 8px}
p,li{max-width:75ch}
.legend{display:flex;gap:16px;flex-wrap:wrap;margin:12px 0}
.legend span{padding:2px 8px;border-radius:4px}
.l-add{background:var(--add)}.l-mod{background:var(--mod)}.l-del{background:var(--del)}
table{border-collapse:collapse}
table.cols td,table.cols th{border-bottom:1px solid var(--line);padding:6px 12px 6px 0;text-align:left}
.bar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:12px 0 6px;color:var(--mute)}
button{background:var(--btn);color:var(--btnfg);border:0;border-radius:6px;padding:8px 14px;font:inherit;cursor:pointer}
.code{width:100%;background:var(--code);border:1px solid var(--line);border-radius:6px;display:block;overflow-x:auto}
.code td{padding:0 10px;vertical-align:top}
.code code{font:13px/1.55 Consolas,ui-monospace,monospace;white-space:pre;tab-size:4}
.code .m{width:14px;text-align:center;font-weight:700;user-select:none;color:var(--mute)}
tr.add{background:var(--add)}tr.add .m{color:var(--addm)}
tr.mod{background:var(--mod)}tr.mod .m{color:var(--modm)}
tr.del{background:var(--del)}tr.del .m{color:var(--delm)}tr.del code{text-decoration:line-through}
mark{background:var(--mark);color:inherit;border-radius:2px}
.warn{border-left:3px solid var(--modm);padding:4px 12px;margin:12px 0}
</style></head><body><main>
<h1>${spec.titre}</h1>
<p class="ou">${spec.sousTitre || ''}${spec.sousTitre ? ' · ' : ''}source : ${esc(spec.source)}</p>
<div class="legend"><span class="l-add">+ ligne à ajouter</span><span class="l-mod">~ ligne à compléter (partie <mark>surlignée</mark>)</span><span class="l-del">− ligne à supprimer</span><span>sans fond : ne pas toucher</span></div>
${corps}
</main>
<script>
const codes = {};
${codes}
document.querySelectorAll('button[data-copy]').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(codes[b.dataset.copy]); b.textContent = 'Copié'; }
  catch (e) { b.textContent = 'Copie impossible : sélectionner à la main'; }
  setTimeout(() => b.textContent = 'Copier le code complet', 2000);
}));
</script>
</body></html>`;

fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
fs.writeFileSync(outPath, html, 'utf8');
console.log(`ok ${outPath}`);
