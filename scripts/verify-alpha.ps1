Add-Type -AssemblyName System.Drawing
$src = "C:\Users\Angel\.cursor\projects\c-Myprojects-TimeMachine\assets\dino-player-transparent.png"
$out = "C:\Myprojects\TimeMachine\public\images\dino-run\dino-player.png"
$b1 = [System.Drawing.Bitmap]::FromFile($src)
$b2 = [System.Drawing.Bitmap]::FromFile($out)
$p1 = $b1.GetPixel(0,0)
$p2 = $b2.GetPixel(0,0)
Write-Host "Source corner: A=$($p1.A) R=$($p1.R) G=$($p1.G) B=$($p1.B)"
Write-Host "Output corner: A=$($p2.A) R=$($p2.R) G=$($p2.G) B=$($p2.B)"
$b1.Dispose(); $b2.Dispose()
