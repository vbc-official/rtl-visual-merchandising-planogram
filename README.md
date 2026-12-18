# Trưng bày hàng hóa (Visual Merchandising) và sơ đồ kệ hàng Planogram

> **Nhóm chuyên môn:** Bán lẻ, POS, Kho vận & Chuỗi cung ứng | **Kho độc lập:** `vbc-official/rtl-visual-merchandising-planogram` | **Giấy phép:** MIT

Thiết kế sơ đồ trưng bày kệ hàng (Planogram) và nguyên tắc Visual Merchandising (VM) dựa trên luồng di chuyển khách hàng, mức độ ngang tầm mắt và doanh thu trên mỗi mét kệ để tối đa hóa tỷ lệ chuyển đổi tại điểm bán.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Trưng bày hàng hóa (Visual Merchandising) và sơ đồ kệ hàng Planogram** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Mở cửa hàng bán lẻ mới hoặc cải tạo mặt bằng cần bố trí lại quầy kệ để tăng thời gian khách lưu lại và giá trị đơn hàng.
- Cửa hàng có nhiều sản phẩm nhưng khách hàng khó tìm, các góc khuất (Dead Zone) không bán được hàng.
- Cần chuẩn hóa hình ảnh trưng bày đồng bộ trên toàn chuỗi nhiều chi nhánh và kiểm soát tuân thủ với nhãn hàng thuê kệ.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `rtl-visual-merchandising-planogram` để thực hiện: Trưng bày hàng hóa (Visual Merchandising) và sơ đồ kệ hàng Planogram."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Trưng bày hàng hóa (Visual Merchandising) và sơ đồ kệ hàng Planogram."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Trưng bày hàng hóa (Visual Merchandising) và sơ đồ kệ hàng Planogram."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nguyên tắc Tâm lý học hành vi mua sắm tại điểm bán (Shopper Psychology) và thiết kế không gian bán lẻ (Retail Space Planning).
- Quy định về niêm yết giá công khai, rõ ràng bằng đồng Việt Nam theo Luật Giá 16/2023/QH15 (Điều 29).
- Thỏa thuận thuê vị trí trưng bày, đầu kệ (End-cap) và tiêu chuẩn Planogram của các nhà cung cấp/nhãn hàng.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Bản vẽ mặt bằng cửa hàng** | Kích thước sàn, vị trí cửa vào, quầy thu ngân, cột nhà, hệ thống tủ kệ và thông số chiều dài/cao/sâu của từng kệ. |
| **Danh mục SKU trưng bày** | Danh sách sản phẩm theo nhóm ngành, kích thước bao bì, nhóm hàng chủ lực (Hero SKU), hàng biên lãi cao và hàng mua ngẫu hứng. |
| **Dữ liệu bán hàng theo vị trí** | Doanh số/lợi nhuận gộp theo nhóm hàng và phản hồi về các khu vực khách ít ghé thăm. |
| **Bộ nhận diện thương hiệu** | Màu sắc chủ đạo, bộ POSM (Wobbler, Hanger, Bảng giá, Standee) và quy chuẩn ánh sáng. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Bản vẽ mặt bằng cửa hàng": "<Kích thước sàn, vị trí cửa vào, quầy thu ngân, c>",
  "Danh mục SKU trưng bày": "<Danh sách sản phẩm theo nhóm ngành, kích thước b>",
  "Dữ liệu bán hàng theo vị trí": "<Doanh số/lợi nhuận gộp theo nhóm hàng và phản hồ>",
  "Bộ nhận diện thương hiệu": "<Màu sắc chủ đạo, bộ POSM (Wobbler, Hanger, Bảng >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Phân vùng cửa hàng và định tuyến luồng di chuyển (Traffic Flow)
  - Xác định khu vực Giảm tốc (Decompression Zone - 1.5-3m ngay sau cửa vào), Tường quyền lực (Power Wall - bên phải hướng khách bước vào) và các Điểm nóng (Hot Zones).
  - Thiết kế lối đi chính dẫn dắt khách hàng đi vòng qua toàn bộ cửa hàng (thường ngược chiều kim đồng hồ) trước khi tới quầy thu ngân.

### Bước 2: Phân tầng kệ theo quy tắc Tầm mắt (Eye-Level Strategy)
  - Tầng ngang tầm mắt (1.2m - 1.6m): Bố trí các sản phẩm chủ lực, biên lợi nhuận cao hoặc sản phẩm mới cần đẩy mạnh.
  - Tầng trên cùng (> 1.6m): Hàng dự trữ hoặc hàng nhẹ ít mua; Tầng ngang tầm tay trẻ em (0.6m - 1.1m): Đồ chơi/bánh kẹo (nếu phù hợp); Tầng đáy (< 0.6m): Hàng nặng, kích thước lớn, hàng thiết yếu giá rẻ.

### Bước 3: Thiết kế sơ đồ kệ chi tiết (Planogram) và phân bổ Mặt trưng bày (Facing)
  - Vẽ sơ đồ phân bổ từng SKU vào từng tầng kệ, quy định số lượng mặt trưng bày (Facings) tỷ lệ thuận với tốc độ bán và doanh thu của SKU đó.
  - Nhóm các sản phẩm liên quan hoặc bổ trợ cạnh nhau (Cross-merchandising) và áp dụng trưng bày theo khối màu/thương hiệu (Color/Brand Blocking).

### Bước 4: Chuẩn hóa bảng giá, POSM và kỹ thuật trưng bày tại quầy thu ngân
  - Đảm bảo 100% sản phẩm trên kệ đều có thẻ giá (Price Tag) đặt đúng bên dưới/trước mặt hàng, thông tin khớp với giá trên máy POS.
  - Bố trí khu vực thanh toán (Checkout Zone) các sản phẩm nhỏ, giá trị thấp dễ mua ngẫu hứng (Impulse Buy) và quà tặng kèm.

### Bước 5: Triển khai thực tế và đo lường hiệu quả kệ hàng
  - Chụp ảnh mẫu chuẩn (Planogram Reference Photo) gửi toàn bộ các cửa hàng làm theo và kiểm tra định kỳ hàng tuần.
  - Đo lường Doanh thu/Lợi nhuận trên mỗi mét dài kệ (Sales per Linear Meter) hàng tháng để điều chỉnh lại số lượng Facing.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Nguyên tắc 'Eye level is Buy level': Hàng đặt ở tầm mắt (1.2m - 1.6m) có khả năng được chọn mua cao hơn 35-50% so với tầng đáy hoặc tầng trên cùng.
- Doanh số trên mét vuông sàn (Sales per Square Meter) = Tổng doanh thu thuần cửa hàng / Tổng diện tích sàn bán hàng (m2).
- Quy tắc phân bổ Facing: Tối thiểu 2 Facings cho sản phẩm bán chạy để tạo ấn tượng thị giác và tránh bị trống kệ giữa ngày.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Trưng bày hàng quá chật, che khuất lối đi hoặc nhồi nhét quá nhiều mẫu mã khiến khách hàng bị ngợp và không thấy sản phẩm trọng tâm.
- [!] Thiếu hoặc gắn nhầm bảng giá dưới chân sản phẩm (giá trưng bày thấp hơn giá quét POS) gây tranh cãi với khách và vi phạm quy định niêm yết giá.
- [!] Thiết kế Planogram đẹp trên giấy nhưng không chừa đủ chiều sâu kệ cho lượng hàng bán giữa các lần châm hàng (Replenishment), dẫn đến kệ trống trơn vào cuối tuần.

### Checklist đầu ra bắt buộc
- [ ] Bản đồ phân vùng cửa hàng (Store Zoning Map) và luồng di chuyển khách hàng.
- [ ] Bộ sơ đồ kệ hàng Planogram chi tiết kèm số lượng Facings cho từng nhóm ngành hàng.
- [ ] Bộ quy chuẩn Visual Merchandising (ánh sáng, khoảng cách, bảng giá, POSM, quầy thu ngân).
- [ ] Checklist kiểm tra hình ảnh trưng bày hàng ngày (Opening VM Check) và báo cáo hiệu suất kệ.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/rtl-visual-merchandising-planogram.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\rtl-visual-merchandising-planogram` (Windows) hoặc `~/.gemini/config/plugins/rtl-visual-merchandising-planogram` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/rtl-visual-merchandising-planogram/` vào `.agents/skills/rtl-visual-merchandising-planogram` hoặc `.claude/skills/rtl-visual-merchandising-planogram`.

### Cấu trúc tệp trong Repository
```text
rtl-visual-merchandising-planogram/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/rtl-visual-merchandising-planogram/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
