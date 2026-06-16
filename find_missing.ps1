$json = Get-Content catalogo.json -Raw -Encoding UTF8 | ConvertFrom-Json
$missing = $json | Where-Object { $_.asin -eq '' -or $_.precoAtual -eq $null }
$missing | Select-Object id, nome | Format-Table -AutoSize
