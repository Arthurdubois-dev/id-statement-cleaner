function splitCsv(line) {
  const out = []; let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') { if (q && line[i + 1] === '"') { cur += '"'; i++; } else { q = !q; } }
    else if (c === "," && !q) { out.push(cur.trim()); cur = ""; }
    else { cur += c; }
  }
  out.push(cur.trim());
  return out;
}

function parseIdNum(s) {
  const m = String(s).match(/([0-9][0-9.,]*)/);
  if (!m) return NaN;
  let t = m[1];
  if (t.includes(",") && t.includes(".")) t = t.lastIndexOf(",") > t.lastIndexOf(".") ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, "");
  else if (t.includes(",")) t = /,\d{2}$/.test(t) ? t.replace(",", ".") : t.replace(/,/g, "");
  else if ((t.match(/\./g) || []).length > 1 || /\.\d{3}$/.test(t)) t = t.replace(/\./g, "");
  return parseFloat(t);
}

function cleanStatement(raw) {
  const rows = [];
  for (const line of String(raw).trim().split(/\r?\n/)) {
    if (!line.trim()) continue;
    const p = splitCsv(line);
    if (p.length < 3 || !/\d/.test(p[0])) continue;
    let val = NaN;
    if (p.length >= 4 && !/(CR|DB)\s*$/i.test(p[2])) {
      const db = parseIdNum(p[2]), cr = parseIdNum(p[3]);
      if (!Number.isNaN(cr) && cr !== 0) val = cr;
      else if (!Number.isNaN(db) && db !== 0) val = -Math.abs(db);
    } else {
      const amt = p.slice(2).join(" ");
      const num = parseIdNum(amt);
      if (!Number.isNaN(num)) val = /DB\s*$/i.test(amt) ? -Math.abs(num) : num;
    }
    if (!Number.isNaN(val)) rows.push({ date: p[0], description: p[1], amount_idr: Number(val.toFixed(2)) });
  }
  return rows;
}

module.exports = { cleanStatement, parseIdNum };