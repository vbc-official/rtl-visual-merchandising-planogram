#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
