#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="212"
SKILL_SLUG="rtl-visual-merchandising-planogram"
REPO_URL="https://github.com/vbc-official/rtl-visual-merchandising-planogram.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Bản vẽ mặt bằng cửa hàng" "Kích thước sàn, vị trí cửa vào, quầy thu ngân, cột nhà, hệ thống tủ kệ và thông số chiều dài/cao/sâu của từng kệ."
  printf '  - %s: %s\n' "Danh mục SKU trưng bày" "Danh sách sản phẩm theo nhóm ngành, kích thước bao bì, nhóm hàng chủ lực (Hero SKU), hàng biên lãi cao và hàng mua ngẫu hứng."
  printf '  - %s: %s\n' "Dữ liệu bán hàng theo vị trí" "Doanh số/lợi nhuận gộp theo nhóm hàng và phản hồi về các khu vực khách ít ghé thăm."
  printf '  - %s: %s\n' "Bộ nhận diện thương hiệu" "Màu sắc chủ đạo, bộ POSM (Wobbler, Hanger, Bảng giá, Standee) và quy chuẩn ánh sáng."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bản đồ phân vùng cửa hàng (Store Zoning Map) và luồng di chuyển khách hàng."
  printf '%s\n' "2. [ ] Bộ sơ đồ kệ hàng Planogram chi tiết kèm số lượng Facings cho từng nhóm ngành hàng."
  printf '%s\n' "3. [ ] Bộ quy chuẩn Visual Merchandising (ánh sáng, khoảng cách, bảng giá, POSM, quầy thu ngân)."
  printf '%s\n' "4. [ ] Checklist kiểm tra hình ảnh trưng bày hàng ngày (Opening VM Check) và báo cáo hiệu suất kệ."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
