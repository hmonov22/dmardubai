const fs = require('fs');
const replacements = [
  { pattern: /https:\/\/images\.unsplash\.com\/photo-1522708323590-d24dbb6b0267[^"'\s]*/g, replace: 'room_master.png' },
  { pattern: /https:\/\/images\.unsplash\.com\/photo-1555939594-58d7cb561ad1[^"'\s]*/g, replace: 'food_street.png' },
  { pattern: /https:\/\/images\.unsplash\.com\/photo-1502672260266-1c1de2d9d00c[^"'\s]*/g, replace: 'room_partition.png' },
  { pattern: /https:\/\/images\.unsplash\.com\/photo-1594993877167-a08f52a0c4f1[^"'\s]*/g, replace: 'nan_gyi_thoke.png' },
  { pattern: /https:\/\/images\.unsplash\.com\/photo-1512621776951-a57141f2eefd[^"'\s]*/g, replace: 'tea_leaf_salad.png' }
];
const files = fs.readdirSync('.').filter(f => f.endsWith('.html') || f.endsWith('.js'));
for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    for (const r of replacements) {
        content = content.replace(r.pattern, r.replace);
    }
    fs.writeFileSync(file, content);
}
