// Génère un compte rendu HTML à partir d'une spec JSON.
// Usage : node generer-compte-rendu.js <spec.json> <sortie.html>
// Les extraits de code sont relus dans les vrais fichiers : jamais recopiés dans la spec.
const fs = require('fs');
const path = require('path');

const [specPath, outPath] = process.argv.slice(2);
if (!specPath || !outPath) {
  console.error('Usage : node generer-compte-rendu.js <spec.json> <sortie.html>');
  process.exit(1);
}
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8').replace(/^\uFEFF/, ''));
// Racine des sources : absolue, ou relative au dossier de la spec.
const racine = path.resolve(path.dirname(path.resolve(specPath)), spec.racine || '.');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function lire(fichier) {
  const octets = fs.readFileSync(path.resolve(racine, fichier));
  let texte = octets.toString('utf8');
  if (texte.includes('\uFFFD')) texte = new TextDecoder('windows-1252').decode(octets);
  return texte.replace(/^\uFEFF/, '').split(/\r?\n/);
}

// Repère de début : il doit être unique, sinon l'extrait peut partir d'une autre méthode.
function debut(lignes, repere, fichier) {
  const trouves = lignes.flatMap((l, i) => (l.includes(repere) ? [i] : []));
  if (trouves.length !== 1) {
    throw new Error(`${fichier} : repère « ${repere} » trouvé ${trouves.length} fois (lignes ${trouves.map(i => i + 1).join(', ') || 'aucune'}), il en faut exactement 1`);
  }
  return trouves[0];
}

const retrait = l => l.match(/^[ \t]*/)[0].length;
const nbExtraits = { extraits: 0, reperes: 0, ajouts: 0, ajoutsCles: 0, suppr: 0 };

const rangee = (classe, signe, l) =>
  `<tr${classe ? ` class="${classe}"` : ''}><td class="m">${signe}</td><td><code>${esc(l) || ' '}</code></td></tr>`;

// Ligne visée par un ajout ou une suppression : unique dans l'extrait.
const ancre = (lignes, repere, nom) => debut(lignes, repere, `${nom} (extrait)`);

function lignesCode(lignes, c, nom) {
  const cles = c.cles || [];
  const suppr = new Set((c.suppr || []).map(r => ancre(lignes, r, nom)));
  const avant = {};
  const apres = {};
  for (const a of c.ajouts || []) {
    if (!a.avant === !a.apres) throw new Error(`${nom} : un ajout demande « avant » ou « apres », pas les deux`);
    const n = ancre(lignes, a.avant || a.apres, nom);
    // Les lignes ajoutées prennent le retrait de la ligne visée.
    const marge = lignes[n].slice(0, retrait(lignes[n]));
    const cible = a.avant ? avant : apres;
    const nouvelles = [].concat(a.lignes);
    // Lignes importantes de l'ajout : repères uniques parmi les lignes ajoutées.
    const importantes = new Set((a.cles || []).map(r => debut(nouvelles, r, `${nom} (ajout)`)));
    (cible[n] ??= []).push(...nouvelles.map((l, i) => ({ texte: l ? marge + l : l, cle: importantes.has(i) })));
  }
  const ajouter = tab => (tab || []).map(({ texte, cle }) => {
    nbExtraits.ajouts++;
    if (cle) nbExtraits.ajoutsCles++;
    return cle ? rangee('add addcle', '+►', texte) : rangee('add', '+', texte);
  });

  const vues = new Set();
  const html = lignes.map((l, n) => {
    const trouvees = cles.filter(c => l.includes(c));
    trouvees.forEach(c => vues.add(c));
    let ligne;
    if (suppr.has(n)) {
      nbExtraits.suppr++;
      ligne = rangee('del', '−', l);
    } else if (trouvees.length) {
      nbExtraits.reperes++;
      ligne = rangee('cle', '►', l);
    } else {
      ligne = rangee('', '', l);
    }
    return [...ajouter(avant[n]), ligne, ...ajouter(apres[n])].join('\n');
  }).join('\n');
  const absentes = cles.filter(c => !vues.has(c));
  if (absentes.length) throw new Error(`${nom} : ligne importante absente de l'extrait : ${absentes.join(' | ')}`);
  return `<table class="code"><tbody>\n${html}\n</tbody></table>`;
}

function rendreCode(c) {
  nbExtraits.extraits++;
  // Texte libre (requête, message d'erreur) : pas de fichier source.
  if (c.texte) return lignesCode([].concat(c.texte), c, 'texte');

  const lignes = lire(c.fichier);
  const a = debut(lignes, c.de, c.fichier);
  const b = lignes.findIndex((l, i) => i >= a && l.includes(c.a));
  if (b < 0) throw new Error(`${c.fichier} : repère de fin « ${c.a} » introuvable après la ligne ${a + 1}`);
  const extrait = lignes.slice(a, b + 1);
  const marge = Math.min(...extrait.filter(l => l.trim()).map(retrait));
  // `affiche` remplace le chemin et le numéro de ligne (WinDev : fenêtre, champ, événement).
  const source = c.affiche || `<code>${esc(c.fichier)}</code>, ligne ${a + 1}`;
  return `<p class="ou">${source}</p>\n${lignesCode(extrait.map(l => l.slice(marge)), c, c.fichier)}`;
}

const rendreTableau = t => `<table class="cols"><thead><tr>${t.entetes.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>
${t.lignes.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n')}
</tbody></table>`;

const rendreEtape = (e, i) => `<section>
<h2><span class="num">${i + 1}</span><span>${e.titre}</span></h2>
${e.texte ? `<p>${e.texte}</p>` : ''}
${e.liste ? `<ul>${e.liste.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
${e.code ? [].concat(e.code).map(rendreCode).join('\n') : ''}
${e.tableau ? rendreTableau(e.tableau) : ''}
${e.alerte ? `<p class="warn">${e.alerte}</p>` : ''}
</section>`;

for (const champ of ['titre', 'resume', 'etapes']) {
  if (!spec[champ]) throw new Error(`Champ « ${champ} » manquant dans la spec`);
}
const corps = spec.etapes.map(rendreEtape).join('\n');
// La légende ne montre que les couleurs présentes dans la fiche.
const legende = [
  nbExtraits.reperes && '<span class="l-cle">► ligne importante à lire</span>',
  nbExtraits.ajouts && '<span class="l-add">+ ligne à ajouter</span>',
  nbExtraits.ajoutsCles && '<span class="l-add"><b class="l-cle">+►</b> ligne importante de l\'ajout</span>',
  nbExtraits.suppr && '<span class="l-del">− ligne à supprimer</span>',
].filter(Boolean).join('');

const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(spec.titreOnglet || spec.titre)}</title>
<style>
:root{--bg:#fbfbfa;--fg:#1d1d1b;--mute:#6b6b66;--line:#e4e3df;--code:#f3f2ef;--cle:#fff2c7;--clem:#8a6100;--add:#dff3e1;--addm:#1f7a33;--del:#fbe1df;--delm:#a12a1f}
@media (prefers-color-scheme:dark){:root{--bg:#171716;--fg:#ececea;--mute:#9a9a94;--line:#2e2e2b;--code:#1f1f1d;--cle:#3a3112;--clem:#e8c25a;--add:#173a20;--addm:#6fd38a;--del:#3d1714;--delm:#f08a80}}
body{background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,Segoe UI,sans-serif;margin:0}
main{max-width:1100px;margin:0 auto;padding:24px 16px 80px}
h1{font-size:22px;margin:0 0 4px}
h2{font-size:18px;margin:40px 0 4px;display:flex;align-items:center;gap:10px}
.num{flex:none;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--fg);color:var(--bg);font-size:14px}
.ou{color:var(--mute);margin:12px 0 8px;overflow-wrap:anywhere}
p,li{max-width:75ch}
.legend{display:flex;gap:16px;flex-wrap:wrap;margin:12px 0}
.legend span{padding:2px 8px;border-radius:4px}
.l-cle{background:var(--cle)}.legend b{padding:0 4px;border-radius:3px;color:var(--clem)}.l-add{background:var(--add)}.l-del{background:var(--del)}
table{border-collapse:collapse}
.cols{margin:12px 0}
.cols td,.cols th{border-bottom:1px solid var(--line);padding:6px 12px 6px 0;text-align:left;vertical-align:top;overflow-wrap:anywhere}
.code{width:100%;margin:8px 0;background:var(--code);border:1px solid var(--line);border-radius:6px;display:block;overflow-x:auto}
.code td{padding:0 10px;vertical-align:top}
.code code{font:13px/1.55 Consolas,ui-monospace,monospace;white-space:pre;tab-size:4}
.code .m{width:24px;white-space:nowrap;text-align:center;font-weight:700;user-select:none;color:var(--clem)}
tr.cle{background:var(--cle)}
tr.add{background:var(--add)}tr.add .m{color:var(--addm)}
tr.addcle .m{background:var(--cle);color:var(--clem)}tr.addcle code{font-weight:700}
tr.del{background:var(--del)}tr.del .m{color:var(--delm)}tr.del code{text-decoration:line-through}
.warn{border-left:3px solid var(--clem);padding:4px 12px;margin:12px 0}
</style></head><body><main>
<h1>${spec.titre}</h1>
${spec.contexte ? `<p class="ou">${spec.contexte}</p>` : ''}
<p><b>En résumé :</b> ${spec.resume}</p>
${legende ? `<p class="legend">${legende}</p>` : ''}
${corps}
</main></body></html>
`;

fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
fs.writeFileSync(outPath, html, 'utf8');
console.log(`ok ${outPath} : ${spec.etapes.length} étapes, ${nbExtraits.extraits} extraits, ${nbExtraits.reperes} lignes importantes, ${nbExtraits.ajouts} ajouts, ${nbExtraits.suppr} suppressions`);
