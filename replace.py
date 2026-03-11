import os, re
replacements = [
  (r'https://images\.unsplash\.com/photo-1522708323590-d24dbb6b0267[^\"\'\s]*', 'room_master.png'),
  (r'https://images\.unsplash\.com/photo-1555939594-58d7cb561ad1[^\"\'\s]*', 'food_street.png'),
  (r'https://images\.unsplash\.com/photo-1502672260266-1c1de2d9d00c[^\"\'\s]*', 'room_partition.png'),
  (r'https://images\.unsplash\.com/photo-1594993877167-a08f52a0c4f1[^\"\'\s]*', 'nan_gyi_thoke.png'),
  (r'https://images\.unsplash\.com/photo-1512621776951-a57141f2eefd[^\"\'\s]*', 'tea_leaf_salad.png')
]
for p in os.listdir('.'):
  if p.endswith('.html') or p.endswith('.js'):
    with open(p, 'r', encoding='utf-8') as f:
      content = f.read()
    for pat, rep in replacements:
      content = re.sub(pat, rep, content)
    with open(p, 'w', encoding='utf-8') as f:
      f.write(content)
