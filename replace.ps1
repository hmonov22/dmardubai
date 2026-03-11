$replacements = @(
  @{ pattern = 'https://images\.unsplash\.com/photo-1522708323590-d24dbb6b0267\S*'; replacement = 'room_master.png' },
  @{ pattern = 'https://images\.unsplash\.com/photo-1555939594-58d7cb561ad1\S*'; replacement = 'food_street.png' },
  @{ pattern = 'https://images\.unsplash\.com/photo-1502672260266-1c1de2d9d00c\S*'; replacement = 'room_partition.png' },
  @{ pattern = 'https://images\.unsplash\.com/photo-1594993877167-a08f52a0c4f1\S*'; replacement = 'nan_gyi_thoke.png' },
  @{ pattern = 'https://images\.unsplash\.com/photo-1512621776951-a57141f2eefd\S*'; replacement = 'tea_leaf_salad.png' }
)

Get-ChildItem -Filter *.html | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    foreach ($r in $replacements) {
        $content = [regex]::Replace($content, $r.pattern, $r.replacement)
    }
    Set-Content $_.FullName -Value $content
}
