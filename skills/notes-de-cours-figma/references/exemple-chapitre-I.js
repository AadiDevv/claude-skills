const STYLE = __S__, OX = __OX__;
const NAMES = {1:'Style 1 · Étiquettes', 2:'Style 2 · Deux colonnes', 3:'Style 3 · Phrase-clé'};
const src = await figma.getNodeByIdAsync('34:2'); await src.loadAsync();
const page = await figma.getNodeByIdAsync('54:2'); await figma.setCurrentPageAsync(page);
for (const st of ['Regular','Medium','Semi Bold','Bold','Extra Bold']) await figma.loadFontAsync({family:'Inter',style:st});
const hex = h => ({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255});
const K = { ink:hex('#1D2030'), soft:hex('#5B6070'), navy:hex('#1F2A6B'), m:hex('#1F2A6B'), a:hex('#7A3E9D'), w:hex('#2E7D6B'),
  ob:hex('#C0612B'), pf:hex('#A47A12'), ok:hex('#2F7D32'), no:hex('#C62828'), d:hex('#4A5578'), line:hex('#9AA0AE'), paper:hex('#F7F4EE'), border:hex('#E7E1D6') };
const TINT = { m:hex('#E9ECF7'), a:hex('#F3EAF8'), w:hex('#E3F1EC'), no:hex('#FBE8E8'), ok:hex('#E6F3E7'), pf:hex('#F8F0DA'), ob:hex('#F9E9DF'), d:hex('#EEEBE3') };
const SH = [{type:'DROP_SHADOW', color:{r:0.12,g:0.16,b:0.42,a:0.07}, offset:{x:0,y:6}, radius:20, spread:0, visible:true, blendMode:'NORMAL'},
            {type:'DROP_SHADOW', color:{r:0.12,g:0.16,b:0.42,a:0.05}, offset:{x:0,y:1}, radius:3, spread:0, visible:true, blendMode:'NORMAL'}];
const F = figma.createFrame(); F.name = 'Chapitre I · ' + NAMES[STYLE]; F.fills = [{type:'SOLID',color:K.paper}]; F.cornerRadius = 24; F.clipsContent = false;
F.resize(2200, 1000); F.x = OX; F.y = 0;
const tag = figma.createText(); tag.fontName = {family:'Inter',style:'Extra Bold'}; tag.fontSize = 48; tag.characters = NAMES[STYLE]; tag.fills = [{type:'SOLID',color:K.ink}]; tag.x = OX; tag.y = -110;
function slide(name, x, y, w) {
  let n = src.children.find(c => c.name === name);
  if (!n) n = src.findOne(c => c.name === name);
  if (!n) throw new Error('slide nf ' + name);
  const c = n.clone(); F.appendChild(c);
  const r = c.width / c.height; if (w) c.resize(w, w / r);
  c.x = x; c.y = y; c.cornerRadius = 10; c.effects = SH; c.strokes = [{type:'SOLID', color:K.border}]; c.strokeWeight = 1; c.strokeAlign = 'OUTSIDE';
  return c;
}
function rich(src, size, style, color, lh) {
  const t = figma.createText();
  const runs = []; let plain = ''; const re = /\*\*(.+?)\*\*|\{(m|a|w|ob|pf|ok|no):(.+?)\}/g; let last = 0, m;
  while ((m = re.exec(src))) { plain += src.slice(last, m.index); const s = plain.length; const txt = m[1] || m[3]; plain += txt; runs.push([s, plain.length, m[1] ? 'b' : m[2]]); last = re.lastIndex; }
  plain += src.slice(last);
  t.fontName = {family:'Inter', style}; t.fontSize = size; t.characters = plain; t.fills = [{type:'SOLID', color}];
  t.lineHeight = {unit:'PERCENT', value: lh || 145};
  for (const [s,e,k] of runs) { if (style === 'Regular' || style === 'Medium') t.setRangeFontName(s, e, {family:'Inter', style:'Bold'}); if (k !== 'b') t.setRangeFills(s, e, [{type:'SOLID', color:K[k]}]); }
  return t;
}
const fill = (parent, n) => { parent.appendChild(n); n.layoutSizingHorizontal = 'FILL'; if (n.type === 'TEXT') n.textAutoResize = 'HEIGHT'; return n; };
function al(dir, props) { const f = figma.createAutoLayout(dir, props || {}); f.fills = []; return f; }
function chip(label, k) {
  const p = al('HORIZONTAL'); p.paddingLeft = p.paddingRight = 8; p.paddingTop = p.paddingBottom = 3; p.cornerRadius = 6; p.fills = [{type:'SOLID', color:TINT[k]}];
  const t = figma.createText(); t.fontName = {family:'Inter',style:'Bold'}; t.fontSize = 11; t.letterSpacing = {unit:'PERCENT', value:6}; t.characters = label.toUpperCase(); t.fills = [{type:'SOLID', color:K[k]}]; p.appendChild(t);
  return p;
}
const toneOf = b => b.k || ({'Madhab':'m','Autres savants':'a','Pourquoi ?':'w','Comment ?':'w','Interdit':'no'}[b.l] || 'd');
// ---- rendu d'une note selon le style ----
function note(def, x, y, w = 400) {
  const c = al('VERTICAL', {name:'Note · ' + (def.title || def.kicker), itemSpacing: STYLE === 2 ? 0 : 14});
  c.paddingTop = c.paddingBottom = 20; c.paddingLeft = c.paddingRight = 22; c.cornerRadius = 14;
  c.fills = [{type:'SOLID', color:hex('#FFFFFF')}]; c.strokes = [{type:'SOLID', color:K.border}]; c.strokeWeight = 1; c.effects = SH;
  F.appendChild(c); c.resize(w, 10); c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'FIXED';
  const head = al('VERTICAL', {itemSpacing:4}); fill(c, head);
  if (def.kicker) { const k = rich(def.kicker, 11, 'Semi Bold', K.soft); k.letterSpacing = {unit:'PERCENT', value:6}; k.characters = k.characters.toUpperCase(); fill(head, k); }
  if (def.title) fill(head, rich(def.title, STYLE === 3 ? 22 : 20, 'Extra Bold', K.ink, 125));
  if (!def.kicker && !def.title) head.remove();
  else if (STYLE === 2) head.paddingBottom = 12;
  def.blocks.forEach((b, i) => {
    const tone = toneOf(b);
    if (STYLE === 1) {
      const bl = al('VERTICAL', {itemSpacing:6}); fill(c, bl);
      if (b.l) bl.appendChild(chip(b.l, tone));
      fill(bl, rich(b.lead, 17, 'Bold', K.ink, 130));
      if (b.t) fill(bl, rich(b.t, 14, 'Regular', K.soft));
    } else if (STYLE === 2) {
      if (i > 0 || def.title || def.kicker) { const r = figma.createRectangle(); r.resize(10, 1); r.fills = [{type:'SOLID', color:K.border}]; fill(c, r); }
      const row = al('HORIZONTAL', {itemSpacing:14}); row.paddingTop = row.paddingBottom = 12; fill(c, row);
      const lc = al('VERTICAL'); lc.resize(92, 10); row.appendChild(lc); lc.layoutSizingHorizontal = 'FIXED'; lc.primaryAxisSizingMode = 'AUTO';
      if (b.l) { const lt = figma.createText(); lt.fontName = {family:'Inter',style:'Bold'}; lt.fontSize = 12; lt.letterSpacing = {unit:'PERCENT', value:4}; lt.lineHeight = {unit:'PERCENT', value:140}; lt.characters = b.l.toUpperCase(); lt.fills = [{type:'SOLID', color:K[tone]}]; fill(lc, lt); }
      const rc = al('VERTICAL', {itemSpacing:4}); row.appendChild(rc); rc.layoutSizingHorizontal = 'FILL';
      fill(rc, rich(b.lead, 16, 'Bold', K.ink, 135));
      if (b.t) fill(rc, rich(b.t, 14, 'Regular', K.soft));
    } else {
      const row = al('HORIZONTAL', {itemSpacing:12}); fill(c, row);
      const bar = figma.createRectangle(); bar.resize(3, 10); bar.cornerRadius = 2; bar.fills = [{type:'SOLID', color:K[tone]}]; row.appendChild(bar); bar.layoutAlign = 'STRETCH';
      const col = al('VERTICAL', {itemSpacing:3}); row.appendChild(col); col.layoutSizingHorizontal = 'FILL';
      if (b.l) { const lt = figma.createText(); lt.fontName = {family:'Inter',style:'Semi Bold'}; lt.fontSize = 13; lt.characters = b.l; lt.fills = [{type:'SOLID', color:K[tone]}]; fill(col, lt); }
      fill(col, rich(b.lead, 19, 'Bold', K.ink, 125));
      if (b.t) fill(col, rich(b.t, 14, 'Regular', K.soft));
    }
  });
  c.x = x; c.y = y; return c;
}
async function arrow(pts) {
  const minX = Math.min(...pts.map(p=>p[0])), minY = Math.min(...pts.map(p=>p[1]));
  const v = figma.createVector(); F.appendChild(v); v.name = 'Flèche';
  await v.setVectorNetworkAsync({ vertices: pts.map((p,i) => ({x:p[0]-minX, y:p[1]-minY, strokeCap: i === pts.length-1 ? 'ARROW_LINES' : 'NONE', cornerRadius: 10})),
    segments: pts.slice(1).map((_,i) => ({start:i, end:i+1})) });
  v.strokes = [{type:'SOLID', color:K.line}]; v.strokeWeight = 1.75; v.strokeJoin = 'ROUND'; v.x = minX; v.y = minY; return v;
}
const elbowH = (x1,y1,x2,y2) => Math.abs(y1 - y2) < 1 ? [[x1,y1],[x2,y2]] : [[x1,y1],[x1+(x2-x1)/2,y1],[x1+(x2-x1)/2,y2],[x2,y2]];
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
const N = {
  n13: {kicker:'Al amr yadoullou ala al woujoub', title:'Mais les savants nuancent : {ob:obligatoire} si…', blocks:[
    {l:'Homme', lead:'Capacité + peur de la fornication'},
    {l:'Femme', lead:'Peur de la fornication'},
    {l:'Capacité', k:'w', lead:'La dot + les besoins primaires', t:'Subvenir aux besoins primaires de la femme.'}]},
  n13b: {kicker:'Fa-idah', blocks:[{lead:'Ne pas même s’approcher de la fornication', t:'Allah interdit de s’en approcher, pas seulement de la commettre.'}]},
  n14a: {title:'{pf:Conseillé}, notamment pour', blocks:[
    {l:'La femme', lead:'Sans désir ni tentations'},
    {l:'Parmi eux', lead:'Peur du péché, mais pas la capacité', t:'Celui qui a peur de tomber dans le péché mais n’a pas la capacité.'}]},
  n14b: {title:'{ok:Autorisé}', blocks:[{lead:'Pas de désir = pas de capacité', t:'Libido insuffisante.'}]},
  n15: {title:'Les savants conseillent', blocks:[
    {l:'1', lead:'Le physique', t:'D’abord savoir si elle te plaît physiquement.'},
    {l:'2', lead:'La religion', t:'Seulement ensuite, te renseigner sur sa religion.'},
    {l:'Pourquoi ?', lead:'La religion tranche', t:'Pour que la religion soit le critère qui tranche.'}]},
  n16a: {title:'Que peut-on voir ?', blocks:[
    {l:'Mœurs', lead:'Le visage, ou plus selon le pays', t:'Dans certains pays, le visage suffit ; ailleurs, les mœurs peuvent demander de voir plus.'},
    {l:'Décision', lead:'Si le visage suffit pour qu’il prenne sa décision…'},
    {l:'La sœur', lead:'Pas une obligation pour elle'},
    {l:'Comment ?', lead:'En l’observant en secret, de loin'}]},
  n16b: {title:'La khalwa', blocks:[
    {l:'Madhab', lead:'Seul un mahram la fait disparaître', t:'Sans son mahram et sans l’accord du tuteur, la rencontre {no:n’est pas autorisée}.'},
    {l:'Autres savants', lead:'Une tierce personne de confiance suffit'}]},
  n16c: {title:'Situation 1 : déjà fiancée', blocks:[
    {l:'Réponse inconnue', k:'ok', lead:'{ok:Autorisé}', t:'Untel a demandé sa main, mais tu ne connais pas la réponse de sa famille.'},
    {l:'Interdit', lead:'Promise + famille d’accord', t:'Quand tu sais qu’elle est promise au prétendant et que la famille a accepté.'}]},
  n16d: {title:'Situation 2 : période de viduité', blocks:[
    {l:'Pourquoi ?', lead:'Éviter un problème de filiation', t:'Si la femme s’avère être enceinte.'},
    {l:'Viduité', lead:'Décès du mari **ou** divorce irrévocable', t:'Il ne peut la récupérer qu’en refaisant un contrat de mariage.'}]},
};
let y = 90;
const ch = figma.createText(); F.appendChild(ch); ch.fontName = {family:'Inter',style:'Extra Bold'}; ch.fontSize = 64; ch.characters = 'I. Le jugement du mariage'; ch.fills = [{type:'SOLID',color:K.navy}]; ch.x = 140; ch.y = y;
const sub = figma.createText(); F.appendChild(sub); sub.fontName = {family:'Inter',style:'Medium'}; sub.fontSize = 22; sub.characters = 'Module 2'; sub.fills = [{type:'SOLID',color:K.soft}]; sub.x = 144; sub.y = y + 86;
y += 170;
const cover = slide('image 1', 140, y, 560), notions = slide('image 3', 760, y, 560);
y = Math.max(bottom(cover), bottom(notions)) + 110;
y = header('I.1', 'L’importance du mariage', y); const s11 = slide('image 2', 760, y); y = bottom(s11) + 110;
y = header('I.2', 'Les règles de la famille', y); const s12 = slide('image 4', 760, y); y = bottom(s12) + 110;
y = header('I.3', 'L’obligation du mariage', y);
const s13 = slide('image 5', 760, y);
const n13 = note(N.n13, 280, y, 420);
await arrow(elbowH(760, y + 140, 702, Math.min(y + 140, bottom(n13) - 30)));
const s13b = slide('image 6', 1400, y, 520);
const n13b = note(N.n13b, 1400, bottom(s13b) + 50, 420);
await arrow([[1560, bottom(s13b) + 6], [1560, n13b.y - 4]]);
y = Math.max(bottom(s13), bottom(n13), bottom(n13b)) + 110;
y = header('I.4', 'Le jugement du mariage', y);
const s14 = slide('image 7', 760, y);
const rowY = f => s14.y + f * s14.height, tabR = s14.x + 0.916 * s14.width;
const n14a = note(N.n14a, 1520, y - 10, 420);
const n14b = note(N.n14b, 1520, Math.max(rowY(0.6) - 20, bottom(n14a) + 24), 420);
await arrow(elbowH(tabR, rowY(0.475), 1518, n14a.y + 44));
await arrow(elbowH(tabR, rowY(0.59), 1518, n14b.y + 44));
const yv = Math.max(bottom(s14) + 70, bottom(n14b) + 40);
const s14c = slide('image 8', 760, yv), s14d = slide('image 9', 1240, yv);
await arrow([[s14.x + 0.1 * s14.width, bottom(s14) + 4], [s14.x + 0.1 * s14.width, yv - 4]]);
const lab = rich('si l’on a peur d’être injuste → {no:interdit}', 13, 'Regular', K.soft); F.appendChild(lab); lab.x = s14.x + 0.1 * s14.width + 14; lab.y = bottom(s14) + 22;
y = Math.max(bottom(s14c), bottom(s14d)) + 110;
y = header('I.5', 'Le choix du conjoint', y);
const s15 = slide('image 10', 760, y);
const n15 = note(N.n15, 1320, y, 420);
await arrow(elbowH(760 + s15.width, y + 120, 1318, y + 60));
y = Math.max(bottom(s15), bottom(n15)) + 110;
y = header('I.6', 'La demande en mariage', y);
const s16 = slide('image 11', 760, y);
const sy = f => s16.y + f * s16.height, sL = s16.x + 0.03 * s16.width, sR = s16.x + 0.99 * s16.width;
const h16 = slide('image 12', 280, y, 420);
const n16a = note(N.n16a, 280, bottom(h16) + 30, 420);
const n16b = note(N.n16b, 280, bottom(n16a) + 24, 420);
await arrow(elbowH(sL, sy(0.3), 702, h16.y + h16.height / 2));
await arrow(elbowH(sL, sy(0.575), 702, n16a.y + 44));
await arrow(elbowH(sL, sy(0.89), 702, n16b.y + 44));
const n16c = note(N.n16c, 1540, y + 20, 420);
const n16d = note(N.n16d, 1540, bottom(n16c) + 24, 420);
const s16b = slide('image 15', 1540, bottom(n16d) + 24, 420);
await arrow(elbowH(sR, sy(0.59), 1538, n16c.y + 44));
await arrow(elbowH(sR, sy(0.755), 1538, n16d.y + 44));
await arrow(elbowH(sR, sy(0.92), 1538, s16b.y + 30));
y = Math.max(bottom(s16), bottom(n16b), bottom(s16b)) + 110;
y = header('I.7', 'Exercices', y);
const s17 = slide('image 16', 760, y); y = bottom(s17) + 140;
F.resize(2200, y);
return {frame: F.id, h: Math.round(y)};
