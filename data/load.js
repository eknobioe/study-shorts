// Node から台本を読む：const { shorts, packs } = require('./data/load.js')。直接動かすと JSON を出す
const fs = require('fs'), path = require('path'); global.window = {};
for (const f of ['en', 'ma', 'sc', 'so']) { const p = path.join(__dirname, f + '.js'); if (fs.existsSync(p)) require(p); }
const packs = global.window.PACKS ?? [], shorts = packs.flatMap((p) => p.shorts.map((s) => ({ ...s, subject: p.subject })));
module.exports = { packs, shorts };
if (require.main === module) process.stdout.write(JSON.stringify(shorts));
