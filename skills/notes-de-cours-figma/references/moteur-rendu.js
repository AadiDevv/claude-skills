// Moteur de rendu des chapitres de notes de cours (style 2 « Deux colonnes », validé le 2026-12-10).
// À coller en tête d'un script use_figma, puis écrire les données (N) et la mise en page du chapitre.
// Remplacer SRC_PAGE_ID (page où sont les captures de slides) et DEST_PAGE_ID, OX/OY (position du cadre).
const SRC_PAGE_ID = '__SRC__', DEST_PAGE_ID = '__DEST__', OX = 0, OY = 0, CHAPTER = '__TITRE__';
const src = await figma.getNodeByIdAsync(SRC_PAGE_ID); await src.loadAsync();
const page = await figma.getNodeByIdAsync(DEST_PAGE_ID); await figma.setCurrentPageAsync(page);
for (const st of ['Regular','Medium','Semi Bold','Bold','Extra Bold']) await figma.loadFontAsync({family:'Inter',style:st});
const hex = h => ({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255});
// Couleurs : m madhab · a autres savants · w pourquoi/comment/explication · ob obligatoire · pf préférable/conseillé · ok autorisé/valable · no interdit/invalide · d étiquette neutre
const K = { ink:hex('#1D2030'), soft:hex('#5B6070'), navy:hex('#1F2A6B'), m:hex('#1F2A6B'), a:hex('#7A3E9D'), w:hex('#2E7D6B'),
  ob:hex('#C0612B'), pf:hex('#A47A12'), ok:hex('#2F7D32'), no:hex('#C62828'), d:hex('#4A5578'), line:hex('#9AA0AE'), paper:hex('#F7F4EE'), border:hex('#E7E1D6') };
const SH = [{type:'DROP_SHADOW', color:{r:0.12,g:0.16,b:0.42,a:0.07}, offset:{x:0,y:6}, radius:20, spread:0, visible:true, blendMode:'NORMAL'},
            {type:'DROP_SHADOW', color:{r:0.12,g:0.16,b:0.42,a:0.05}, offset:{x:0,y:1}, radius:3, spread:0, visible:true, blendMode:'NORMAL'}];
const F = figma.createFrame(); F.name = CHAPTER; F.fills = [{type:'SOLID',color:K.paper}]; F.cornerRadius = 24; F.clipsContent = false;
F.resize(2200, 1000); F.x = OX; F.y = OY;

/** Clone une capture de slide (par nom de calque) dans le cadre, avec coins, bordure et ombre douce. */
function slide(name, x, y, w) {
  const n = src.children.find(c => c.name === name) || src.findOne(c => c.name === name);
  if (!n) throw new Error('slide nf ' + name);
  const c = n.clone(); F.appendChild(c);
  const r = c.width / c.height; if (w) c.resize(w, w / r);
  c.x = x; c.y = y; c.cornerRadius = 10; c.effects = SH; c.strokes = [{type:'SOLID', color:K.border}]; c.strokeWeight = 1; c.strokeAlign = 'OUTSIDE';
  return c;
}
/** Texte enrichi : **gras**, {m:…} {a:…} {w:…} {ob:…} {pf:…} {ok:…} {no:…} = gras coloré. */
function rich(s, size, style, color, lh) {
  const t = figma.createText();
  const runs = []; let plain = ''; const re = /\*\*(.+?)\*\*|\{(m|a|w|ob|pf|ok|no):(.+?)\}/g; let last = 0, m;
  while ((m = re.exec(s))) { plain += s.slice(last, m.index); const a = plain.length; plain += m[1] || m[3]; runs.push([a, plain.length, m[1] ? 'b' : m[2]]); last = re.lastIndex; }
  plain += s.slice(last);
  t.fontName = {family:'Inter', style}; t.fontSize = size; t.characters = plain; t.fills = [{type:'SOLID', color}];
  t.lineHeight = {unit:'PERCENT', value: lh || 145};
  for (const [a,b,k] of runs) { if (style === 'Regular' || style === 'Medium') t.setRangeFontName(a, b, {family:'Inter', style:'Bold'}); if (k !== 'b') t.setRangeFills(a, b, [{type:'SOLID', color:K[k]}]); }
  return t;
}
const fill = (parent, n) => { parent.appendChild(n); n.layoutSizingHorizontal = 'FILL'; if (n.type === 'TEXT') n.textAutoResize = 'HEIGHT'; return n; };
function al(dir, props) { const f = figma.createAutoLayout(dir, props || {}); f.fills = []; return f; }
const toneOf = b => b.k || ({'Madhab':'m','Autres savants':'a','Pourquoi ?':'w','Comment ?':'w','Interdit':'no'}[b.l] || 'd');

/**
 * Note style 2 : titre (H2) puis lignes « ÉTIQUETTE | phrase-clé en gras + détail gris ».
 * def = { kicker?, title?, blocks:[{ l?:étiquette, k?:ton, lead:phrase-clé, t?:détail }] }
 */
function note(def, x, y, w = 420) {
  const c = al('VERTICAL', {name:'Note · ' + (def.title || def.kicker), itemSpacing:0});
  c.paddingTop = c.paddingBottom = 20; c.paddingLeft = c.paddingRight = 22; c.cornerRadius = 14;
  c.fills = [{type:'SOLID', color:hex('#FFFFFF')}]; c.strokes = [{type:'SOLID', color:K.border}]; c.strokeWeight = 1; c.effects = SH;
  F.appendChild(c); c.resize(w, 10); c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'FIXED';
  if (def.kicker || def.title) {
    const head = al('VERTICAL', {itemSpacing:4}); fill(c, head); head.paddingBottom = 12;
    if (def.kicker) { const k = rich(def.kicker.toUpperCase(), 11, 'Semi Bold', K.soft); k.letterSpacing = {unit:'PERCENT', value:6}; fill(head, k); }
    if (def.title) fill(head, rich(def.title, 20, 'Extra Bold', K.ink, 125));
  }
  def.blocks.forEach((b, i) => {
    if (i > 0 || def.title || def.kicker) { const r = figma.createRectangle(); r.resize(10, 1); r.fills = [{type:'SOLID', color:K.border}]; fill(c, r); }
    const row = al('HORIZONTAL', {itemSpacing:14}); row.paddingTop = row.paddingBottom = 12; fill(c, row);
    const lc = al('VERTICAL'); lc.resize(92, 10); row.appendChild(lc); lc.layoutSizingHorizontal = 'FIXED'; lc.primaryAxisSizingMode = 'AUTO';
    if (b.l) { const lt = figma.createText(); lt.fontName = {family:'Inter',style:'Bold'}; lt.fontSize = 12; lt.letterSpacing = {unit:'PERCENT', value:4}; lt.lineHeight = {unit:'PERCENT', value:140}; lt.characters = b.l.toUpperCase(); lt.fills = [{type:'SOLID', color:K[toneOf(b)]}]; fill(lc, lt); }
    const rc = al('VERTICAL', {itemSpacing:4}); row.appendChild(rc); rc.layoutSizingHorizontal = 'FILL';
    fill(rc, rich(b.lead, 16, 'Bold', K.ink, 135));
    if (b.t) fill(rc, rich(b.t, 14, 'Regular', K.soft));
  });
  c.x = x; c.y = y; return c;
}
/** Flèche à angles arrondis passant par les points donnés (coords du cadre), pointe au dernier point. */
async function arrow(pts) {
  const minX = Math.min(...pts.map(p=>p[0])), minY = Math.min(...pts.map(p=>p[1]));
  const v = figma.createVector(); F.appendChild(v); v.name = 'Flèche';
  await v.setVectorNetworkAsync({ vertices: pts.map((p,i) => ({x:p[0]-minX, y:p[1]-minY, strokeCap: i === pts.length-1 ? 'ARROW_LINES' : 'NONE', cornerRadius: 10})),
    segments: pts.slice(1).map((_,i) => ({start:i, end:i+1})) });
  v.strokes = [{type:'SOLID', color:K.line}]; v.strokeWeight = 1.75; v.strokeJoin = 'ROUND'; v.x = minX; v.y = minY; return v;
}
/** Tracé coudé horizontal (sortie latérale d'une slide vers une note). */
const elbowH = (x1,y1,x2,y2) => Math.abs(y1 - y2) < 1 ? [[x1,y1],[x2,y2]] : [[x1,y1],[x1+(x2-x1)/2,y1],[x1+(x2-x1)/2,y2],[x2,y2]];
/** En-tête de section (H1 local) : pastille numérotée + titre + filet ; renvoie le y suivant. */
function header(num, title, y) {
  const g = al('HORIZONTAL', {name:'Section ' + num, itemSpacing:16, counterAxisAlignItems:'CENTER'}); F.appendChild(g);
  const p = al('HORIZONTAL'); p.paddingLeft = p.paddingRight = 12; p.paddingTop = p.paddingBottom = 5; p.cornerRadius = 8; p.fills = [{type:'SOLID', color:K.navy}];
  const pt = figma.createText(); pt.fontName = {family:'Inter',style:'Bold'}; pt.fontSize = 18; pt.characters = num; pt.fills = [{type:'SOLID', color:hex('#FFFFFF')}]; p.appendChild(pt); g.appendChild(p);
  const t = figma.createText(); t.fontName = {family:'Inter',style:'Bold'}; t.fontSize = 30; t.characters = title; t.fills = [{type:'SOLID', color:K.navy}]; g.appendChild(t);
  g.x = 140; g.y = y;
  const r = figma.createRectangle(); F.appendChild(r); r.resize(1920, 1); r.x = 140; r.y = y + g.height + 14; r.fills = [{type:'SOLID', color:K.border}];
  return y + g.height + 50;
}
const bottom = n => n.y + n.height;
/** Titre de chapitre (H0) + sous-titre (module). Renvoie le y suivant. */
function chapterTitle(title, subtitle) {
  const ch = figma.createText(); F.appendChild(ch); ch.fontName = {family:'Inter',style:'Extra Bold'}; ch.fontSize = 64; ch.characters = title; ch.fills = [{type:'SOLID',color:K.navy}]; ch.x = 140; ch.y = 90;
  if (subtitle) { const s = figma.createText(); F.appendChild(s); s.fontName = {family:'Inter',style:'Medium'}; s.fontSize = 22; s.characters = subtitle; s.fills = [{type:'SOLID',color:K.soft}]; s.x = 144; s.y = 176; }
  return 260;
}
// ---- ensuite : const N = {...}; let y = chapterTitle(...); y = header(...); slides, notes, flèches ; F.resize(2200, y) ----
