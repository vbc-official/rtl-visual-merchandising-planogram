<#
.SYNOPSIS
PowerShell runner for standalone skill repository rtl-visual-merchandising-planogram.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/rtl-visual-merchandising-planogram'
)

$ErrorActionPreference = 'Stop'
$SkillId = '212'
$SkillSlug = 'rtl-visual-merchandising-planogram'
$RepoUrl = 'https://github.com/vbc-official/rtl-visual-merchandising-planogram.git'

$RequiredInputs = @(
    @{ Field = 'Bản vẽ mặt bằng cửa hàng'; Detail = 'Kích thước sàn, vị trí cửa vào, quầy thu ngân, cột nhà, hệ thống tủ kệ và thông số chiều dài/cao/sâu của từng kệ.' },
    @{ Field = 'Danh mục SKU trưng bày'; Detail = 'Danh sách sản phẩm theo nhóm ngành, kích thước bao bì, nhóm hàng chủ lực (Hero SKU), hàng biên lãi cao và hàng mua ngẫu hứng.' },
    @{ Field = 'Dữ liệu bán hàng theo vị trí'; Detail = 'Doanh số/lợi nhuận gộp theo nhóm hàng và phản hồi về các khu vực khách ít ghé thăm.' },
    @{ Field = 'Bộ nhận diện thương hiệu'; Detail = 'Màu sắc chủ đạo, bộ POSM (Wobbler, Hanger, Bảng giá, Standee) và quy chuẩn ánh sáng.' }
)
$Checklist = @(
    'Bản đồ phân vùng cửa hàng (Store Zoning Map) và luồng di chuyển khách hàng.',
    'Bộ sơ đồ kệ hàng Planogram chi tiết kèm số lượng Facings cho từng nhóm ngành hàng.',
    'Bộ quy chuẩn Visual Merchandising (ánh sáng, khoảng cách, bảng giá, POSM, quầy thu ngân).',
    'Checklist kiểm tra hình ảnh trưng bày hàng ngày (Opening VM Check) và báo cáo hiệu suất kệ.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Trưng bày hàng hóa (Visual Merchandising) và sơ đồ kệ hàng Planogram'
            Category = 'Bán lẻ, POS, Kho vận & Chuỗi cung ứng'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
