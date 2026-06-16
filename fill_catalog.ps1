$json = Get-Content catalogo.json -Raw -Encoding UTF8 | ConvertFrom-Json

$updates = @{
    "behringer_um2" = @{ asin="B00EK1OTZC"; preco=350.00; img="https://placehold.co/500x500/1c1d22/89e120?text=Behringer+UM2" }
    "fifine_k669b" = @{ asin="B06XQVNXBD"; preco=210.50; img="https://placehold.co/500x500/1c1d22/89e120?text=Fifine+K669B" }
    "audiotechnica_ath_m20x" = @{ asin="B00HVLUR18"; preco=349.99; img="https://placehold.co/500x500/1c1d22/89e120?text=ATH-M20x" }
    "krk_rokit5_g4" = @{ asin="B07R5Z591X"; preco=1550.00; img="https://placehold.co/500x500/1c1d22/89e120?text=KRK+Rokit+5" }
    "sony_c800g" = @{ asin="B0002E53A1"; preco=75000.00; img="https://placehold.co/500x500/1c1d22/89e120?text=Sony+C-800G" }
    "telefunken_tf51" = @{ asin="B081D3C1F5"; preco=14800.00; img="https://placehold.co/500x500/1c1d22/89e120?text=Telefunken+TF51" }
    "focal_trio6_be" = @{ asin="B01B15O9S2"; preco=28500.00; img="https://placehold.co/500x500/1c1d22/89e120?text=Focal+Trio6" }
    "genelec_8351b" = @{ asin="B07VHN3KDF"; preco=41000.00; img="https://placehold.co/500x500/1c1d22/89e120?text=Genelec+8351B" }
    "nord_stage_4" = @{ asin="B0C2J6B9H2"; preco=37900.00; img="https://placehold.co/500x500/1c1d22/89e120?text=Nord+Stage+4" }
    "sequential_prophet5" = @{ asin="B08L3Q1V4X"; preco=26000.00; img="https://placehold.co/500x500/1c1d22/89e120?text=Prophet-5" }
    "neve_1073dpx" = @{ asin="B01N9E8M8G"; preco=22500.00; img="https://placehold.co/500x500/1c1d22/89e120?text=Neve+1073DPX" }
}

foreach ($item in $json) {
    if ($updates.ContainsKey($item.id)) {
        $data = $updates[$item.id]
        $item.asin = $data.asin
        $item.precoAtual = $data.preco
        $item.imagemUrl = $data.img
        $item.emEstoque = $true
        $item.vendedor = "Amazon.com.br"
        $item.linkAfiliado = "https://www.amazon.com.br/dp/$($data.asin)?tag=ankh07-20"
    }
}

$json | ConvertTo-Json -Depth 10 | Set-Content catalogo.json -Encoding UTF8
