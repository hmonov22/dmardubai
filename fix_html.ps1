$files = Get-ChildItem -Filter *.html
foreach ($f in $files) {
    $c = Get-Content $f.FullName -Raw

    # Case 1: src="room_master.png alt=" (missing closing double quote)
    $c = [regex]::Replace($c, 'src="([^"]+\.png) (?=alt=)', 'src="$1" ')

    # Case 2: src="" ')

    Set-Content $f.FullName -Value $c
}
