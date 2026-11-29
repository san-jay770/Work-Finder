Add-Type -AssemblyName System.Drawing

$sourcePath = "C:\Users\ASUS\.gemini\antigravity\brain\22c4d55d-f4bd-4cef-a70e-a21f882c9ad4\work_finder_app_icon_final_1795942143635.jpg"
$src = [System.Drawing.Image]::FromFile($sourcePath)

function Resize-Image($image, $targetWidth, $targetHeight, $destPath) {
    $parent = Split-Path -Parent $destPath
    if (-not (Test-Path $parent)) {
        New-Item -ItemType Directory -Path $parent -Force | Out-Null
    }
    $bmp = New-Object System.Drawing.Bitmap($targetWidth, $targetHeight)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.DrawImage($image, 0, 0, $targetWidth, $targetHeight)
    $g.Dispose()
    
    # Save as PNG
    if (Test-Path $destPath) { Remove-Item $destPath -Force }
    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Output "Generated: $destPath ($($targetWidth)x$($targetHeight))"
}

# 1. Public web assets
Resize-Image $src 512 512 "c:\Users\ASUS\Downloads\work app\apps\public-web\public\work-finder-logo.png"
Resize-Image $src 512 512 "c:\Users\ASUS\Downloads\work app\apps\public-web\public\icon.png"
Resize-Image $src 64 64 "c:\Users\ASUS\Downloads\work app\apps\public-web\public\favicon.png"

# 2. Android mipmap icons
$resBase = "c:\Users\ASUS\Downloads\work app\apps\public-web\android\app\src\main\res"

$sizes = @(
    @{ dir = "mipmap-mdpi"; size = 48; fg = 108 },
    @{ dir = "mipmap-hdpi"; size = 72; fg = 162 },
    @{ dir = "mipmap-xhdpi"; size = 96; fg = 216 },
    @{ dir = "mipmap-xxhdpi"; size = 144; fg = 324 },
    @{ dir = "mipmap-xxxhdpi"; size = 192; fg = 432 }
)

foreach ($item in $sizes) {
    $targetDir = Join-Path $resBase $item.dir
    Resize-Image $src $item.size $item.size (Join-Path $targetDir "ic_launcher.png")
    Resize-Image $src $item.size $item.size (Join-Path $targetDir "ic_launcher_round.png")
    Resize-Image $src $item.fg $item.fg (Join-Path $targetDir "ic_launcher_foreground.png")
}

$src.Dispose()
Write-Output "ALL ICONS GENERATED SUCCESSFULLY!"
