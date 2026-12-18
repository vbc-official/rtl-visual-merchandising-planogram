#!/usr/bin/env python3
"""Python runner and input validator for rtl-visual-merchandising-planogram."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "212",
  "slug": "rtl-visual-merchandising-planogram",
  "title": "Trưng bày hàng hóa (Visual Merchandising) và sơ đồ kệ hàng Planogram",
  "description": "Thiết kế sơ đồ trưng bày kệ hàng (Planogram) và nguyên tắc Visual Merchandising (VM) dựa trên luồng di chuyển khách hàng, mức độ ngang tầm mắt và doanh thu trên mỗi mét kệ để tối đa hóa tỷ lệ chuyển đổi tại điểm bán.",
  "category": "Bán lẻ, POS, Kho vận & Chuỗi cung ứng",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Bản vẽ mặt bằng cửa hàng",
      "detail": "Kích thước sàn, vị trí cửa vào, quầy thu ngân, cột nhà, hệ thống tủ kệ và thông số chiều dài/cao/sâu của từng kệ."
    },
    {
      "field": "Danh mục SKU trưng bày",
      "detail": "Danh sách sản phẩm theo nhóm ngành, kích thước bao bì, nhóm hàng chủ lực (Hero SKU), hàng biên lãi cao và hàng mua ngẫu hứng."
    },
    {
      "field": "Dữ liệu bán hàng theo vị trí",
      "detail": "Doanh số/lợi nhuận gộp theo nhóm hàng và phản hồi về các khu vực khách ít ghé thăm."
    },
    {
      "field": "Bộ nhận diện thương hiệu",
      "detail": "Màu sắc chủ đạo, bộ POSM (Wobbler, Hanger, Bảng giá, Standee) và quy chuẩn ánh sáng."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân vùng cửa hàng và định tuyến luồng di chuyển (Traffic Flow)",
      "actions": [
        "Xác định khu vực Giảm tốc (Decompression Zone - 1.5-3m ngay sau cửa vào), Tường quyền lực (Power Wall - bên phải hướng khách bước vào) và các Điểm nóng (Hot Zones).",
        "Thiết kế lối đi chính dẫn dắt khách hàng đi vòng qua toàn bộ cửa hàng (thường ngược chiều kim đồng hồ) trước khi tới quầy thu ngân."
      ]
    },
    {
      "stepTitle": "Phân tầng kệ theo quy tắc Tầm mắt (Eye-Level Strategy)",
      "actions": [
        "Tầng ngang tầm mắt (1.2m - 1.6m): Bố trí các sản phẩm chủ lực, biên lợi nhuận cao hoặc sản phẩm mới cần đẩy mạnh.",
        "Tầng trên cùng (> 1.6m): Hàng dự trữ hoặc hàng nhẹ ít mua; Tầng ngang tầm tay trẻ em (0.6m - 1.1m): Đồ chơi/bánh kẹo (nếu phù hợp); Tầng đáy (< 0.6m): Hàng nặng, kích thước lớn, hàng thiết yếu giá rẻ."
      ]
    },
    {
      "stepTitle": "Thiết kế sơ đồ kệ chi tiết (Planogram) và phân bổ Mặt trưng bày (Facing)",
      "actions": [
        "Vẽ sơ đồ phân bổ từng SKU vào từng tầng kệ, quy định số lượng mặt trưng bày (Facings) tỷ lệ thuận với tốc độ bán và doanh thu của SKU đó.",
        "Nhóm các sản phẩm liên quan hoặc bổ trợ cạnh nhau (Cross-merchandising) và áp dụng trưng bày theo khối màu/thương hiệu (Color/Brand Blocking)."
      ]
    },
    {
      "stepTitle": "Chuẩn hóa bảng giá, POSM và kỹ thuật trưng bày tại quầy thu ngân",
      "actions": [
        "Đảm bảo 100% sản phẩm trên kệ đều có thẻ giá (Price Tag) đặt đúng bên dưới/trước mặt hàng, thông tin khớp với giá trên máy POS.",
        "Bố trí khu vực thanh toán (Checkout Zone) các sản phẩm nhỏ, giá trị thấp dễ mua ngẫu hứng (Impulse Buy) và quà tặng kèm."
      ]
    },
    {
      "stepTitle": "Triển khai thực tế và đo lường hiệu quả kệ hàng",
      "actions": [
        "Chụp ảnh mẫu chuẩn (Planogram Reference Photo) gửi toàn bộ các cửa hàng làm theo và kiểm tra định kỳ hàng tuần.",
        "Đo lường Doanh thu/Lợi nhuận trên mỗi mét dài kệ (Sales per Linear Meter) hàng tháng để điều chỉnh lại số lượng Facing."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc 'Eye level is Buy level': Hàng đặt ở tầm mắt (1.2m - 1.6m) có khả năng được chọn mua cao hơn 35-50% so với tầng đáy hoặc tầng trên cùng.",
    "Doanh số trên mét vuông sàn (Sales per Square Meter) = Tổng doanh thu thuần cửa hàng / Tổng diện tích sàn bán hàng (m2).",
    "Quy tắc phân bổ Facing: Tối thiểu 2 Facings cho sản phẩm bán chạy để tạo ấn tượng thị giác và tránh bị trống kệ giữa ngày."
  ],
  "pitfalls": [
    "Trưng bày hàng quá chật, che khuất lối đi hoặc nhồi nhét quá nhiều mẫu mã khiến khách hàng bị ngợp và không thấy sản phẩm trọng tâm.",
    "Thiếu hoặc gắn nhầm bảng giá dưới chân sản phẩm (giá trưng bày thấp hơn giá quét POS) gây tranh cãi với khách và vi phạm quy định niêm yết giá.",
    "Thiết kế Planogram đẹp trên giấy nhưng không chừa đủ chiều sâu kệ cho lượng hàng bán giữa các lần châm hàng (Replenishment), dẫn đến kệ trống trơn vào cuối tuần."
  ],
  "checklist": [
    "Bản đồ phân vùng cửa hàng (Store Zoning Map) và luồng di chuyển khách hàng.",
    "Bộ sơ đồ kệ hàng Planogram chi tiết kèm số lượng Facings cho từng nhóm ngành hàng.",
    "Bộ quy chuẩn Visual Merchandising (ánh sáng, khoảng cách, bảng giá, POSM, quầy thu ngân).",
    "Checklist kiểm tra hình ảnh trưng bày hàng ngày (Opening VM Check) và báo cáo hiệu suất kệ."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
