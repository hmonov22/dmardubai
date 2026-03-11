$replacements = @(
  @{ pattern = 'src="room_master\.png(?!["])'; replacement = 'src="room_master.png"' },
  @{ pattern = 'src="food_street\.png(?!["])'; replacement = 'src="food_street.png"' },
  @{ pattern = 'src="room_partition\.png(?!["])'; replacement = 'src="room_partition.png"' },
  @{ pattern = 'src="nan_gyi_thoke\.png(?!["])'; replacement = 'src="nan_gyi_thoke.png"' },
  @{ pattern = 'src="tea_leaf_salad\.png(?!["])'; replacement = 'src="tea_leaf_salad.png"' }
)

Get-ChildItem -Filter *.html | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    foreach ($r in $replacements) {
        $content = [regex]::Replace($content, $r.pattern, $r.replacement)
    }
    Set-Content $_.FullName -Value $content
}
