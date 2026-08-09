Add-Type @"
using System;
using System.Drawing;
using System.Drawing.Imaging;

public static class BgRemover
{
    private static bool IsBg(int r, int g, int b)
    {
        int sum = r + g + b;
        if (sum <= 60) return true;
        if (r >= 200 && g >= 200 && b >= 200) return true;
        int grayDiff = Math.Max(Math.Abs(r - g), Math.Max(Math.Abs(g - b), Math.Abs(r - b)));
        if (grayDiff <= 15 && sum >= 170 && sum <= 560) return true;
        return false;
    }

    public static void RemoveBackground(string inputPath, string outputPath)
    {
        using (var src = new Bitmap(inputPath))
        {
            int w = src.Width, h = src.Height;
            var dst = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++)
            {
                for (int x = 0; x < w; x++)
                {
                    var c = src.GetPixel(x, y);
                    if (IsBg(c.R, c.G, c.B))
                        dst.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    else
                        dst.SetPixel(x, y, Color.FromArgb(255, c.R, c.G, c.B));
                }
            }

            dst.Save(outputPath, ImageFormat.Png);
            dst.Dispose();
        }
    }
}
"@ -ReferencedAssemblies System.Drawing

$assetsDir = "C:\Users\Angel\.cursor\projects\c-Myprojects-TimeMachine\assets"
$outDir = "C:\Myprojects\TimeMachine\public\images\dino-run"

$mapping = @{
    "dino-player-transparent.png"         = "dino-player.png"
    "obstacle-rock-transparent.png"       = "obstacle-rock.png"
    "obstacle-river-transparent.png"      = "obstacle-river.png"
    "obstacle-log-transparent.png"        = "obstacle-log.png"
    "obstacle-eggs-transparent.png"       = "obstacle-eggs.png"
    "obstacle-bush-transparent.png"       = "obstacle-bush.png"
    "obstacle-big-dino-transparent.png"   = "obstacle-big-dino.png"
    "dino-run-ground-transparent.png"     = "dino-run-ground.png"
    "dino-run-trees-back-transparent.png" = "dino-run-trees-back.png"
}

foreach ($entry in $mapping.GetEnumerator()) {
    $src = Join-Path $assetsDir $entry.Key
    $dst = Join-Path $outDir $entry.Value
    if (Test-Path $src) {
        [BgRemover]::RemoveBackground($src, $dst)
        Write-Host "OK: $($entry.Value)"
    }
}

Copy-Item (Join-Path $assetsDir "dino-run-bg.png") (Join-Path $outDir "dino-run-bg.png") -Force
Write-Host "Done."
