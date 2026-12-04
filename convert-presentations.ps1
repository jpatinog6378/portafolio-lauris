$ErrorActionPreference = 'Stop'
$source = (Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot 'src/assets') -Directory | Where-Object { $_.Name -like 'campa*' } | Select-Object -First 1).FullName
$target = Join-Path $PSScriptRoot 'public/campanas'
New-Item -ItemType Directory -Path $target -Force | Out-Null
$powerPoint = New-Object -ComObject PowerPoint.Application
try {
    foreach ($file in Get-ChildItem -LiteralPath $source -Filter '*.pptx') {
        $presentation = $powerPoint.Presentations.Open($file.FullName, $true, $false, $false)
        try {
            $output = Join-Path $target ($file.BaseName + '.pdf')
            $presentation.SaveAs($output, 32)
            Write-Output $output
            $slideTarget = Join-Path $target $file.BaseName
            New-Item -ItemType Directory -Path $slideTarget -Force | Out-Null
            foreach ($slide in $presentation.Slides) {
                $slidePath = Join-Path $slideTarget ('slide-' + $slide.SlideIndex + '.png')
                $slide.Export($slidePath, 'PNG', 1600, 900)
                Write-Output $slidePath
            }
        } finally {
            $presentation.Close()
        }
    }
} finally {
    $powerPoint.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($powerPoint) | Out-Null
}
