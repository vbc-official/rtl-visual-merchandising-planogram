import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
