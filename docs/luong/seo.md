# Sổ luồng SEO & số liệu

## Trạng thái hiện tại
- Số đo nền GSC 23/10/2026: 13 từ khóa top 10 / 155 (`reports/gsc-tu-khoa-2026-10-23.csv`).
- Kiểm tra index theo nhóm: `npm run seo:gsc -- --index-prefix=shop-hoa-tuoi-`.

## Quyết định đã chốt
- Đọc vị trí theo từng trang, không nhìn vị trí trung bình toàn site.

## Việc cần làm tiếp
- [Shop] Yêu cầu lập chỉ mục 25 URL khu vực còn chờ (mục 8 tab kế hoạch).
- Ngày 17/1/2027: đo lại GSC, so với `reports/gsc-tu-khoa-2026-10-23.csv`.
- Đo lại GSC cho hai mốc 4/11 và 7/11 (đã đủ 3–4 tuần): Florist schema, CB018, "gần đây".
- [từ van-hanh] Lịch IndexNow trên GitHub chạy trễ nhiều giờ (lần #27 lúc 17:37, #28 lúc 22:55 UTC, lịch hẹn 01:30). `--recent` chỉ lấy 26 giờ gần nhất: trễ quá 03:00 UTC hôm sau là sót bài. Cân nhắc nới lên 50 giờ, gửi trùng không sao.
- [từ van-hanh] Chạy `npm run seo:indexnow -- /slug/` bằng PowerShell, không dùng Git Bash (đường dẫn bị đổi; script nay từ chối thay vì gửi cả sitemap).

## Nhật ký
- 2026-12-14 — 1.02 gỡ tranh hạng SP vs danh mục: SP tên "Nhóm - Mẫu - Mã" (vd. 125 SP "Hoa Khai Trương - … - KTxxx", 103 SP chia buồn) có Title đưa mẫu + mã lên đầu ("Biển Xanh KT120 – Mẫu Hoa Khai Trương 1.850K"), trang SP thêm link "đặt <danh mục>" về danh mục mua hàng. Mốc: GSC 14/12 "đặt hoa khai trương" 395 hiển thị, vị trí 14,7 do KT120 nhận — (commit này)
- 2026-12-14 — Rà soát kế hoạch: Title + mô tả riêng cho /gio-hoa-khai-truong/ ("để bàn") và /ke-hoa-khai-truong/ ("hiện đại") theo truy vấn GSC 14/12 (trước 34–35 ký tự, mô tả lấy nhầm đoạn đầu bài); Title /dien-hoa-online/ 73 → 59 ký tự. Mốc đo: `reports/gsc-truy-van-2026-12-14.csv`, đo lại sau 3–4 tuần — (commit này)
- 2026-12-02 — [từ van-hanh] `?page` vượt số trang thật (vd. /hoa-bo/?page=99999) nay trả 404; trước đó trả 200, tự canonical, Google index được. Đề xuất `site-health.yml` dời sang sổ Vận hành — (commit này)
- 2026-11-07 — Lộ trình dòng 20–21: tiêu đề /hoa-khai-truong/ thêm "Đặt", tiêu đề và mô tả /shop-hoa-tuoi-gan-day/ theo truy vấn "gần đây"; mô tả sản phẩm bỏ đoạn "ƯU ĐÃI ĐẶC BIỆT" lặp ở khoảng 500 trang (tự viết theo tên, loại, giá). Thêm `seo:gsc -- --dump-queries`. Mốc đo: GSC 07/11 (CB018 vị trí 4, 0 nhấp; gần đây vị trí 9), đo lại sau 3–4 tuần — (commit này)
- 2026-11-06 — `npm run seo:watch` (scripts/site-watch.ts): báo bài lên web, index Google, web/CSDL lỗi, SSL, lỗ hổng npm; tác vụ hẹn giờ "hoathanhnha-theo-doi-web" trong app Claude chạy mỗi giờ và đẩy thông báo. Tách đăng nhập Google sang scripts/gsc-auth.ts — (commit này)
- 2026-11-06 — `reports/don-vi-hanh-chinh-va-nhu-cau-2026-11-06.xlsx` (chỉ ở máy, reports/ bị gitignore): 3.321 xã/phường (34 tỉnh) và nhu cầu theo khu vực từ tab 4-K-ADS. Tên xã/phường mới gần như không có lượt tìm (cao nhất 17), nhu cầu vẫn theo tên cũ — (commit này)
- 2026-11-06 — Florist schema cho mọi cửa hàng shop đã xác nhận; bài cửa hàng chỉ hiện ở đúng trang khu vực nó trỏ tới. Mốc đo: GSC 4/11 (`reports/gsc-tu-khoa-2026-11-04.csv`), đo lại sau 3–4 tuần — (commit này)
- 2026-11-04 — Sửa nhóm nhanh sau audit: bổ sung sitemap, mô tả 12 trang, 9 tiêu đề dài, ẩn 15 danh mục trống khỏi menu — (commit này)
- 2026-11-04 — Chuyển hướng 301 ảnh /wp-content/uploads/ về /uploads/ (401 URL từng có hiển thị đang 404) — (commit này)
- 2026-11-04 — Sitemap lastmod theo lúc bài lên web; GitHub Actions gửi IndexNow URL mới 08:30 mỗi ngày — (commit này)
- 2026-10-30 — Tạo sổ luồng từ CLAUDE.md và lịch sử commit — (commit này)
